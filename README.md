# Real-time Chat App

A real-time chat application built with NestJS, React, Socket.io, and Prisma ORM.

## Features

- Real-time messaging using Socket.io
- Multiple instances support with Redis adapter
- Deployed with PM2 in cluster mode
- Dockerized application
- User authentication (basic)
- Room-based chat

## Tech Stack

- **Backend**: NestJS, Socket.io, Prisma, PostgreSQL
- **Frontend**: React, Socket.io-client
- **Deployment**: Docker, Docker Compose, PM2, Redis

## Prerequisites

- Docker
- Docker Compose

## Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-time-chat-app
   ```

2. **Build and run the application**
   ```bash
   docker-compose up --build
   ```

3. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:3000
   - Database: localhost:5432
   - Redis: localhost:6379

## Usage

1. Open the frontend in your browser.
2. Enter a username to join the chat.
3. Start sending messages in real-time.

## API Endpoints

- WebSocket events:
  - `joinRoom`: Join a chat room
  - `sendMessage`: Send a message
  - `getMessages`: Retrieve messages
  - `message`: Receive messages

## Screenshots

### Chat Interface
![Chat Interface](screenshots/chat-interface.png)

### Docker Containers
![Docker Containers](screenshots/docker-containers.png)

## Project Structure

```
.
├── backend/
│   ├── src/
│   │   ├── chat/
│   │   ├── prisma/
│   │   └── main.ts
│   ├── Dockerfile
│   └── ecosystem.config.js
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   └── index.html
├── docker-compose.yml
└── README.md
```

## Deployment

The application is configured to run with PM2 in cluster mode for production deployment, ensuring high availability and load balancing across multiple instances.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## License

MIT License