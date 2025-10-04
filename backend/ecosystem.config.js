module.exports = {
  apps: [{
    name: 'chat-backend',
    script: 'dist/main.js',
    instances: 'max',
    exec_mode: 'cluster',
    env: {
      NODE_ENV: 'production',
      DATABASE_URL: 'postgresql://user:password@db:5432/chatdb'
    }
  }]
}