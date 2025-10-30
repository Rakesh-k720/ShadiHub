<?php
require_once 'config.php';

try {
    // Sample users data
    $users = [
        // Vendors
        [
            'name' => 'Royal DJ Services',
            'email' => 'royal.dj@example.com',
            'password' => password_hash('password', PASSWORD_DEFAULT),
            'role' => 'vendor'
        ],
        [
            'name' => 'Glamour Makeup Studio',
            'email' => 'glamour.makeup@example.com',
            'password' => password_hash('password', PASSWORD_DEFAULT),
            'role' => 'vendor'
        ],
        [
            'name' => 'Golden Caterers',
            'email' => 'golden.caterers@example.com',
            'password' => password_hash('password', PASSWORD_DEFAULT),
            'role' => 'vendor'
        ],
        // Customers
        [
            'name' => 'Priya Sharma',
            'email' => 'priya@example.com',
            'password' => password_hash('password', PASSWORD_DEFAULT),
            'role' => 'customer'
        ],
        [
            'name' => 'Rahul Verma',
            'email' => 'rahul@example.com',
            'password' => password_hash('password', PASSWORD_DEFAULT),
            'role' => 'customer'
        ]
    ];

    // Insert users
    foreach ($users as $user) {
        $stmt = $conn->prepare("INSERT INTO users (name, email, password, role) VALUES (?, ?, ?, ?)");
        $stmt->execute([$user['name'], $user['email'], $user['password'], $user['role']]);
        
        if ($user['role'] === 'vendor') {
            $userId = $conn->lastInsertId();
            
            // Add vendor details
            $stmt = $conn->prepare("
                INSERT INTO vendors (
                    user_id, business_name, category, description, city, 
                    address, phone, status
                ) VALUES (
                    ?, ?, ?, ?, ?, ?, ?, ?
                )
            ");
            
            // Customize vendor details based on name
            switch ($user['name']) {
                case 'Royal DJ Services':
                    $stmt->execute([
                        $userId,
                        'Royal DJ Services',
                        'DJ',
                        'Premium DJ services for all types of events. Experience the best sound and music selection.',
                        'Mumbai',
                        'Shop 123, Party Hub, Andheri West',
                        '+91 9876543210',
                        'approved'
                    ]);
                    break;
                case 'Glamour Makeup Studio':
                    $stmt->execute([
                        $userId,
                        'Glamour Makeup Studio',
                        'Makeup',
                        'Professional makeup services for weddings and special occasions.',
                        'Delhi',
                        'Beauty Lane, Hauz Khas',
                        '+91 9876543211',
                        'approved'
                    ]);
                    break;
                case 'Golden Caterers':
                    $stmt->execute([
                        $userId,
                        'Golden Caterers',
                        'Catering',
                        'Exclusive catering service offering a wide range of cuisines.',
                        'Bangalore',
                        'Food Street, Indiranagar',
                        '+91 9876543212',
                        'pending'
                    ]);
                    break;
            }
            
            // Add some sample items for each vendor
            $vendorId = $conn->lastInsertId();
            $items = [
                'Royal DJ Services' => [
                    ['Wedding Package', 'Complete DJ setup with premium sound system', 25000],
                    ['Party Package', '4-hour DJ service with basic sound system', 15000],
                    ['Corporate Event', 'Professional DJ with formal music selection', 20000]
                ],
                'Glamour Makeup Studio' => [
                    ['Bridal Makeup', 'Complete bridal makeup with hairstyling', 15000],
                    ['Party Makeup', 'Glamorous makeup for special occasions', 5000],
                    ['Pre-Wedding Package', 'Makeup for all pre-wedding functions', 25000]
                ],
                'Golden Caterers' => [
                    ['Premium Package', 'Multi-cuisine menu with 25 items', 1200],
                    ['Deluxe Package', 'Multi-cuisine menu with 15 items', 800],
                    ['Basic Package', 'Fixed menu with 10 items', 500]
                ]
            ];
            
            if (isset($items[$user['name']])) {
                foreach ($items[$user['name']] as $item) {
                    $stmt = $conn->prepare("
                        INSERT INTO items (vendor_id, name, description, price)
                        VALUES (?, ?, ?, ?)
                    ");
                    $stmt->execute([$vendorId, $item[0], $item[1], $item[2]]);
                }
            }
        }
    }
    
    // Add some sample bookings
    $bookings = [
        [
            'customer_email' => 'priya@example.com',
            'vendor_name' => 'Royal DJ Services',
            'service_date' => '2025-11-15',
            'status' => 'confirmed',
            'amount' => 25000
        ],
        [
            'customer_email' => 'rahul@example.com',
            'vendor_name' => 'Glamour Makeup Studio',
            'service_date' => '2025-12-01',
            'status' => 'pending',
            'amount' => 15000
        ]
    ];
    
    foreach ($bookings as $booking) {
        // Get customer ID
        $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$booking['customer_email']]);
        $userId = $stmt->fetchColumn();
        
        // Get vendor ID
        $stmt = $conn->prepare("SELECT id FROM vendors WHERE business_name = ?");
        $stmt->execute([$booking['vendor_name']]);
        $vendorId = $stmt->fetchColumn();
        
        if ($userId && $vendorId) {
            $stmt = $conn->prepare("
                INSERT INTO bookings (
                    user_id, vendor_id, service_date, status, amount
                ) VALUES (?, ?, ?, ?, ?)
            ");
            $stmt->execute([
                $userId,
                $vendorId,
                $booking['service_date'],
                $booking['status'],
                $booking['amount']
            ]);
        }
    }
    
    echo "Sample data added successfully!\n\n";
    echo "Test Accounts:\n";
    echo "Admin: admin@example.com / password\n";
    echo "Vendor: royal.dj@example.com / password\n";
    echo "Customer: priya@example.com / password\n";
    
} catch(PDOException $e) {
    die("Error: " . $e->getMessage() . "\n");
}