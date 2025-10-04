import { WebSocketServer, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import { OnModuleInit } from '@nestjs/common';
import { Server, Socket } from 'socket.io';
import { RedisAdapter } from '@socket.io/redis-adapter';
import { createClient } from 'redis';
import { ChatService } from './chat.service';

@WebSocketGateway()
export class ChatGateway implements OnModuleInit {
  @WebSocketServer()
  server: Server;

  constructor(private chatService: ChatService) {}

  async onModuleInit() {
    this.server.on('connection', (socket: Socket) => {
      console.log('Client connected:', socket.id);

      socket.on('joinRoom', (room: string) => {
        socket.join(room);
        console.log(`Client ${socket.id} joined room ${room}`);
      });

      socket.on('disconnect', () => {
        console.log('Client disconnected:', socket.id);
      });
    });

    const pubClient = createClient({ host: 'redis', port: 6379 });
    const subClient = pubClient.duplicate();
    await Promise.all([pubClient.connect(), subClient.connect()]);
    this.server.adapter(new RedisAdapter(pubClient, subClient));
  }

  @SubscribeMessage('sendMessage')
  async handleSendMessage(client: Socket, payload: { content: string; userId: number; room?: string }) {
    const { content, userId, room = 'general' } = payload;
    const message = await this.chatService.saveMessage(content, userId, room);
    const messages = await this.chatService.getMessages(room);
    this.server.to(room).emit('message', messages);
  }

  @SubscribeMessage('getMessages')
  async handleGetMessages(client: Socket, room: string = 'general') {
    const messages = await this.chatService.getMessages(room);
    client.emit('messages', messages);
  }
}
