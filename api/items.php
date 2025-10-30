<?php
require_once 'config.php';

header('Content-Type: application/json');

try {
    $method = $_SERVER['REQUEST_METHOD'];

    if ($method === 'GET') {
        // GET items for a vendor (vendor_id optional)
        $vendor_id = isset($_GET['vendor_id']) ? (int)$_GET['vendor_id'] : null;

        if ($vendor_id) {
            $stmt = $conn->prepare('SELECT * FROM items WHERE vendor_id = :vendor_id ORDER BY created_at DESC');
            $stmt->execute(['vendor_id' => $vendor_id]);
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
        } else {
            // If no vendor_id provided, return all items (limit to 100 to be safe)
            $stmt = $conn->prepare('SELECT * FROM items ORDER BY created_at DESC LIMIT 100');
            $stmt->execute();
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
        }

        echo json_encode(['success' => true, 'items' => $items]);
        exit;
    }

    if ($method === 'POST') {
        // Create new item
        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data) {
            echo json_encode(['success' => false, 'message' => 'Invalid JSON']);
            exit;
        }

        $vendor_id = isset($data['vendor_id']) ? (int)$data['vendor_id'] : null;
        $name = isset($data['name']) ? trim($data['name']) : '';
        $description = isset($data['description']) ? trim($data['description']) : '';
        $price = isset($data['price']) ? $data['price'] : null;

        if (!$vendor_id || !$name || $price === null) {
            echo json_encode(['success' => false, 'message' => 'vendor_id, name and price are required']);
            exit;
        }

        $stmt = $conn->prepare('INSERT INTO items (vendor_id, name, description, price) VALUES (:vendor_id, :name, :description, :price)');
        $ok = $stmt->execute([
            'vendor_id' => $vendor_id,
            'name' => $name,
            'description' => $description,
            'price' => $price,
        ]);

        if ($ok) {
            echo json_encode(['success' => true, 'item_id' => (int)$conn->lastInsertId()]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to create item']);
        }
        exit;
    }

    if ($method === 'DELETE') {
        $id = isset($_GET['id']) ? (int)$_GET['id'] : null;
        if (!$id) {
            echo json_encode(['success' => false, 'message' => 'id is required']);
            exit;
        }

        $stmt = $conn->prepare('DELETE FROM items WHERE id = :id');
        $ok = $stmt->execute(['id' => $id]);

        if ($ok) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to delete item']);
        }
        exit;
    }

    if ($method === 'PUT') {
        $data = json_decode(file_get_contents('php://input'), true);
        if (!$data) {
            echo json_encode(['success' => false, 'message' => 'Invalid JSON']);
            exit;
        }

        $id = isset($data['id']) ? (int)$data['id'] : null;
        $name = isset($data['name']) ? trim($data['name']) : '';
        $description = isset($data['description']) ? trim($data['description']) : '';
        $price = isset($data['price']) ? $data['price'] : null;

        if (!$id || !$name || $price === null) {
            echo json_encode(['success' => false, 'message' => 'id, name and price are required']);
            exit;
        }

        $stmt = $conn->prepare('UPDATE items SET name = :name, description = :description, price = :price WHERE id = :id');
        $ok = $stmt->execute([
            'name' => $name,
            'description' => $description,
            'price' => $price,
            'id' => $id,
        ]);

        if ($ok) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['success' => false, 'message' => 'Failed to update item']);
        }
        exit;
    }

    // If method not handled
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);

} catch (PDOException $e) {
    echo json_encode(['success' => false, 'message' => $e->getMessage()]);
}

?>