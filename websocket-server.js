import { WebSocketServer } from 'ws';
import fs from 'fs';

// Debug mode - always show logs in console
const DEBUG = true;
const logStream = fs.createWriteStream('websocket.log', { flags: 'a' });

const wss = new WebSocketServer({ port: 8080 });

function log(message) {
  const timestamp = new Date().toISOString();
  const logMessage = `[${timestamp}] ${message}`;
  
  if (DEBUG) {
    console.log(logMessage); // Force console output
  }
  logStream.write(logMessage + '\n');
}

log('Server started');

wss.on('connection', (ws) => {
  log('New client connected');
  
  ws.on('message', (data) => {
    const msg = data.toString();
    log(`Received: ${msg}`);
    
    // Broadcast
    wss.clients.forEach((client) => {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(msg);
        log(`Sent to client: ${msg}`);
      }
    });
  });

  ws.on('close', () => {
    log('Client disconnected');
  });
});

console.log('WebSocket server running on ws://localhost:8080');

process.on('uncaughtException', (err) => {
  console.error('CRASH:', err);
  fs.writeFileSync('crash.log', err.stack);
});

process.on('unhandledRejection', (err) => {
  console.error('UNHANDLED:', err);
});
