<?php
error_reporting(E_ALL);
ini_set('display_errors', 1);
set_time_limit(0);

class WebSocketServer {
    private $clients = [];
    private $socket;

    public function __construct($host = '127.0.0.1', $port = 8080) {
        $this->socket = socket_create(AF_INET, SOCK_STREAM, SOL_TCP);
        socket_set_option($this->socket, SOL_SOCKET, SO_REUSEADDR, 1);
        socket_bind($this->socket, $host, $port);
        socket_listen($this->socket);
        socket_set_nonblock($this->socket);
        
        echo "WebSocket Server started on $host:$port\n";
    }

    public function run() {
        while (true) {
            $newSocket = @socket_accept($this->socket);
            
            if ($newSocket !== false) {
                $this->handshake($newSocket);
                $this->clients[] = $newSocket;
                echo "New client connected.\n";
            }

            foreach ($this->clients as $i => $client) {
                $data = @socket_read($client, 1024, PHP_BINARY_READ);
                
                if ($data === false) {
                    $error = socket_last_error($client);
                    if ($error == 10054 || $error == 10053) {
                        unset($this->clients[$i]);
                        continue;
                    }
                }
                
                if (!empty($data)) {
                    $decodedData = $this->decode($data);
                    if ($decodedData !== false) {
                        $response = $this->processMessage($decodedData);
                        $encodedResponse = $this->encode($response);
                        
                        // Broadcast to all clients except sender
                        foreach ($this->clients as $recipient) {
                            if ($recipient !== $client) {
                                @socket_write($recipient, $encodedResponse, strlen($encodedResponse));
                            }
                        }
                    }
                }
            }
            
            usleep(10000); // Sleep for 10ms to prevent CPU overload
        }
    }

    private function handshake($socket) {
        $header = socket_read($socket, 1024);
        if (preg_match("/Sec-WebSocket-Key: (.*)\r\n/", $header, $matches)) {
            $key = base64_encode(sha1($matches[1] . "258EAFA5-E914-47DA-95CA-C5AB0DC85B11", true));
            $headers = "HTTP/1.1 101 Switching Protocols\r\n";
            $headers .= "Upgrade: websocket\r\n";
            $headers .= "Connection: Upgrade\r\n";
            $headers .= "Sec-WebSocket-Accept: $key\r\n\r\n";
            socket_write($socket, $headers, strlen($headers));
            return true;
        }
        return false;
    }

    private function decode($data) {
        $len = ord($data[1]) & 127;
        $masks = [];
        $msg = '';
        $decoded = '';
        
        if ($len === 126) {
            $masks = substr($data, 4, 4);
            $msg = substr($data, 8);
        } elseif ($len === 127) {
            $masks = substr($data, 10, 4);
            $msg = substr($data, 14);
        } else {
            $masks = substr($data, 2, 4);
            $msg = substr($data, 6);
        }
        
        for ($i = 0; $i < strlen($msg); $i++) {
            $decoded .= $msg[$i] ^ $masks[$i % 4];
        }
        
        return $decoded;
    }

    private function encode($message) {
        $b1 = 0x80 | (0x1 & 0x0f);
        $length = strlen($message);
        
        if ($length <= 125) {
            $header = pack('CC', $b1, $length);
        } elseif ($length < 65536) {
            $header = pack('CCn', $b1, 126, $length);
        } else {
            $header = pack('CCNN', $b1, 127, 0, $length);
        }
        
        return $header . $message;
    }

    private function processMessage($message) {
        $data = json_decode($message, true);
        if ($data === null) {
            return json_encode([
                'type' => 'error',
                'message' => 'Invalid JSON format'
            ]);
        }

        // Add timestamp and format the message
        $data['timestamp'] = date('Y-m-d H:i:s');
        return json_encode($data);
    }

    public function __destruct() {
        foreach ($this->clients as $client) {
            socket_close($client);
        }
        socket_close($this->socket);
    }
}

// Create and run the WebSocket server
$server = new WebSocketServer('0.0.0.0', 8080);
$server->run();