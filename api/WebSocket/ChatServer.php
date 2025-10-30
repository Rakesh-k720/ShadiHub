<?php
namespace App\WebSocket;

if (!file_exists(__DIR__ . '/../../vendor/autoload.php')) {
    die("Please install dependencies first:\n composer require cboden/ratchet ratchet/pawl\n");
}

require __DIR__ . '/../../vendor/autoload.php';

use Ratchet\MessageComponentInterface;
use Ratchet\ConnectionInterface;
use Ratchet\Server\IoServer;
use Ratchet\Http\HttpServer;
use Ratchet\WebSocket\WsServer;

/**
 * Chat WebSocket Server
 * 
 * To start the server:
 * php api/WebSocket/ChatServer.php
 * 
 * Server will listen on ws://localhost:8080
 */
class ChatServer implements MessageComponentInterface {
    protected $clients;
    protected $users = [];

    public function __construct() {
        $this->clients = new \SplObjectStorage;
        echo "Chat server initialized\n";
    }

    public function onOpen(ConnectionInterface $conn) {
        $this->clients->attach($conn);
        echo "New connection! ({$conn->resourceId})\n";
    }

    public function onMessage(ConnectionInterface $from, $msg) {
        $data = json_decode($msg, true);
        $numRecv = count($this->clients) - 1;
        
        if (isset($data['type'])) {
            switch ($data['type']) {
                case 'join':
                    // Store user info when they join
                    $this->users[$from->resourceId] = [
                        'userId' => $data['userId'],
                        'name' => $data['name'],
                        'role' => $data['role']
                    ];
                    echo "User {$data['name']} joined\n";
                    break;
                
                case 'message':
                    // Add sender info to message
                    if (isset($this->users[$from->resourceId])) {
                        $data['sender'] = $this->users[$from->resourceId];
                    }
                    break;
            }
        }

        // Broadcast to others
        foreach ($this->clients as $client) {
            if ($from !== $client) {
                $client->send(json_encode($data));
            }
        }
    }

    public function onClose(ConnectionInterface $conn) {
        $this->clients->detach($conn);
        
        // Remove user info when they leave
        if (isset($this->users[$conn->resourceId])) {
            $name = $this->users[$conn->resourceId]['name'];
            unset($this->users[$conn->resourceId]);
            echo "User $name disconnected\n";
        }
    }

    public function onError(ConnectionInterface $conn, \Exception $e) {
        echo "Error: {$e->getMessage()}\n";
        $conn->close();
    }
}

// Only start the server if this file is run directly (not included)
if (basename(__FILE__) === basename($_SERVER['SCRIPT_FILENAME'])) {
    try {
        if (!extension_loaded('openssl')) {
            die("OpenSSL PHP extension is required. Please enable it in php.ini\n");
        }
        
        $server = IoServer::factory(
            new HttpServer(
                new WsServer(
                    new ChatServer()
                )
            ),
            8080
        );

        echo "WebSocket server listening on ws://0.0.0.0:8080\n";
        $server->run();
    } catch (\Exception $e) {
        die("Failed to start server: " . $e->getMessage() . "\n");
    }
}