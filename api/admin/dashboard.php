<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

require_once '../config.php';

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        // Get users stats
        $stmt = $conn->query("
            SELECT 
                COUNT(*) as total_users,
                SUM(CASE WHEN role = 'vendor' THEN 1 ELSE 0 END) as total_vendors,
                SUM(CASE WHEN role = 'customer' THEN 1 ELSE 0 END) as total_customers
            FROM users
        ");
        $stats = $stmt->fetch(PDO::FETCH_ASSOC);

        // Get recent users
        $stmt = $conn->query("
            SELECT id, name, email, role, status, created_at
            FROM users
            ORDER BY created_at DESC
            LIMIT 10
        ");
        $users = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get vendors with stats
        $stmt = $conn->query("
            SELECT 
                v.id,
                v.business_name,
                v.category,
                v.city,
                v.rating,
                COUNT(b.id) as total_bookings,
                v.status
            FROM vendors v
            LEFT JOIN bookings b ON b.vendor_id = v.id
            GROUP BY v.id
            ORDER BY v.created_at DESC
            LIMIT 10
        ");
        $vendors = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get recent bookings
        $stmt = $conn->query("
            SELECT 
                b.id,
                u.name as customer_name,
                v.business_name as vendor_name,
                b.service_date,
                b.status,
                b.amount
            FROM bookings b
            JOIN users u ON u.id = b.user_id
            JOIN vendors v ON v.id = b.vendor_id
            ORDER BY b.created_at DESC
            LIMIT 10
        ");
        $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);

        // Get revenue stats
        $stmt = $conn->query("
            SELECT 
                SUM(amount) as total_revenue,
                COUNT(*) as total_bookings,
                AVG(amount) as average_booking_value
            FROM bookings
            WHERE status = 'completed'
        ");
        $revenue = $stmt->fetch(PDO::FETCH_ASSOC);

        echo json_encode([
            'success' => true,
            'stats' => array_merge($stats, $revenue),
            'users' => $users,
            'vendors' => $vendors,
            'bookings' => $bookings
        ]);
    } catch(PDOException $e) {
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]);
    }
}

// Update user/vendor status
if ($_SERVER['REQUEST_METHOD'] === 'POST' && isset($_POST['action'])) {
    $id = $_POST['id'];
    $status = $_POST['status'];
    $type = $_POST['type']; // 'user' or 'vendor'

    try {
        $table = $type === 'vendor' ? 'vendors' : 'users';
        $stmt = $conn->prepare("UPDATE $table SET status = ? WHERE id = ?");
        $stmt->execute([$status, $id]);

        echo json_encode([
            'success' => true,
            'message' => ucfirst($type) . ' status updated successfully'
        ]);
    } catch(PDOException $e) {
        echo json_encode([
            'success' => false,
            'message' => $e->getMessage()
        ]);
    }
}
?>