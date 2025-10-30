# Chat WebSocket Server

This is a real-time chat server implementation using Ratchet WebSocket library.

## Installation

1. Install PHP dependencies:
```bash
composer require cboden/ratchet ratchet/pawl
```

2. If you get SSL/TLS errors during install:
   - Download cacert.pem from https://curl.se/ca/cacert.pem
   - Save it to C:\xampp\php\extras\ssl\
   - Edit php.ini and set:
     ```ini
     extension=openssl
     curl.cainfo="C:\xampp\php\extras\ssl\cacert.pem"
     openssl.cafile="C:\xampp\php\extras\ssl\cacert.pem"
     ```

## Starting the Server

```bash
php api/WebSocket/ChatServer.php
```

The server will listen on `ws://localhost:8080`

## Client Usage

```javascript
// Connect
const ws = new WebSocket('ws://localhost:8080');

// Join chat
ws.send(JSON.stringify({
  type: 'join',
  userId: '123',
  name: 'John',
  role: 'customer'
}));

// Send message
ws.send(JSON.stringify({
  type: 'message',
  content: 'Hello!'
}));

// Receive messages
ws.onmessage = (event) => {
  const data = JSON.parse(event.data);
  console.log(data);
};
```

## Requirements

- PHP 7.4+
- OpenSSL PHP extension
- Composer
- Port 8080 available