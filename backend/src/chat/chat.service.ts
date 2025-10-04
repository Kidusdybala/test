import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ChatService {
  constructor(private prisma: PrismaService) {}

  async createUser(username: string, email: string) {
    return this.prisma.user.create({ data: { username, email } });
  }

  async saveMessage(content: string, userId: number, room: string = 'general') {
    return this.prisma.message.create({ data: { content, userId, room } });
  }

  async getMessages(room: string = 'general') {
    return this.prisma.message.findMany({
      where: { room },
      include: { user: true },
      orderBy: { createdAt: 'asc' }
    });
  }
}
