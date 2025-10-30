<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

require_once 'config.php';

// Razorpay API keys
$keyId = 'YOUR_KEY_ID';
$keySecret = 'YOUR_KEY_SECRET';

// Load composer autoload if available
if (file_exists(__DIR__ . '/vendor/autoload.php')) {
    require_once __DIR__ . '/vendor/autoload.php';
}

// Instantiate Razorpay API only if the SDK is available
$api = null;
if (class_exists('Razorpay\\Api\\Api')) {
    $api = new \Razorpay\Api\Api($keyId, $keySecret);
} else {
    // SDK not present — $api remains null. Endpoints that require Razorpay will return helpful errors.
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    try {
        if (!$api) {
            echo json_encode(['success' => false, 'error' => 'Razorpay SDK not installed. Run: composer require razorpay/razorpay']);
            exit;
        }
        // Create order
        $orderData = [
            'receipt' => 'rcptid_' . time(),
            'amount' => $data['amount'] * 100, // amount in paise
            'currency' => 'INR'
        ];

        $order = $api->order->create($orderData);

        // Save order details in database
        $stmt = $conn->prepare("INSERT INTO payments (order_id, user_id, vendor_id, amount, status) VALUES (?, ?, ?, ?, ?)");
        $stmt->execute([
            $order['id'],
            $data['user_id'],
            $data['vendor_id'],
            $data['amount'],
            'pending'
        ]);

        echo json_encode([
            'success' => true,
            'order' => $order
        ]);
    } catch(Exception $e) {
        echo json_encode([
            'success' => false,
            'error' => $e->getMessage()
        ]);
    }
}

// Verify payment
if ($_SERVER['REQUEST_METHOD'] === 'GET' && isset($_GET['verify'])) {
    try {
        if (!$api) {
            echo json_encode(['success' => false, 'error' => 'Razorpay SDK not installed. Run: composer require razorpay/razorpay']);
            exit;
        }
        $attributes = [
            'razorpay_order_id' => $_GET['razorpay_order_id'],
            'razorpay_payment_id' => $_GET['razorpay_payment_id'],
            'razorpay_signature' => $_GET['razorpay_signature']
        ];

        $api->utility->verifyPaymentSignature($attributes);

        // Update payment status
        $stmt = $conn->prepare("UPDATE payments SET status = 'completed', payment_id = ? WHERE order_id = ?");
        $stmt->execute([
            $_GET['razorpay_payment_id'],
            $_GET['razorpay_order_id']
        ]);

        echo json_encode(['success' => true]);
    } catch(Exception $e) {
        echo json_encode([
            'success' => false,
            'error' => $e->getMessage()
        ]);
    }
}
?>