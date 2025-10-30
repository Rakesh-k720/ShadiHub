<?php
namespace Api\WebSocket;

use Ratchet\MessageComponentInterface;
use Ratchet\ConnectionInterface;
use SplObjectStorage;
use Exception;

class Chat implements MessageComponentInterface {
    protected $clients;
    protected $users;

    public function __construct() {
        $this->clients = new SplObjectStorage;
        $this->users = [];
    }

    public function onOpen(ConnectionInterface $conn) {
        $this->clients->attach($conn);
        echo "New connection! ({$conn->resourceId})\n";
    }

    public function onMessage(ConnectionInterface $from, $msg) {
        $data = json_decode($msg, true);
        $numRecv = count($this->clients) - 1;

        if (!isset($data['type'])) {
            return;
        }

        switch ($data['type']) {
            case 'join':
                if (!isset($data['userId'], $data['name'], $data['role'])) {
                    return;
                }
                $this->users[$from->resourceId] = [
                    'userId' => $data['userId'],
                    'name' => $data['name'],
                    'role' => $data['role']
                ];
                $response = [
                    'type' => 'system',
                    'message' => "{$data['name']} joined the chat",
                    'users' => array_values($this->users)
                ];
                $this->broadcast($response, $from);
                break;

            case 'message':
                if (!isset($data['content']) || !isset($this->users[$from->resourceId])) {
                    return;
                }
                $user = $this->users[$from->resourceId];
                $response = [
                    'type' => 'message',
                    'userId' => $user['userId'],
                    'name' => $user['name'],
                    'role' => $user['role'],
                    'content' => $data['content'],
                    'timestamp' => date('Y-m-d H:i:s')
                ];
                $this->broadcast($response);
                break;
        }
    }

    public function onClose(ConnectionInterface $conn) {
        $this->clients->detach($conn);
        
        if (isset($this->users[$conn->resourceId])) {
            $user = $this->users[$conn->resourceId];
            $response = [
                'type' => 'system',
                'message' => "{$user['name']} left the chat",
                'users' => array_values($this->users)
            ];
            unset($this->users[$conn->resourceId]);
            $this->broadcast($response);
        }

        echo "Connection {$conn->resourceId} has disconnected\n";
    }

    public function onError(ConnectionInterface $conn, \Exception $e) {
        echo "An error has occurred: {$e->getMessage()}\n";
        $conn->close();
    }

    protected function broadcast($data, $except = null) {
        foreach ($this->clients as $client) {
            if ($except !== $client) {
                $client->send(json_encode($data));
            }
        }
    }
}