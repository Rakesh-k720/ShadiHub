<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json");

require_once 'config.php';

// Get user profile
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $user_id = isset($_GET['user_id']) ? $_GET['user_id'] : null;
    
    if (!$user_id) {
        echo json_encode(["success" => false, "message" => "User ID is required"]);
        exit();
    }

    try {
        // Get basic user info
        $stmt = $conn->prepare("SELECT * FROM users WHERE id = ?");
        $stmt->execute([$user_id]);
        $user = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$user) {
            echo json_encode(["success" => false, "message" => "User not found"]);
            exit();
        }

        // Get profile info based on user type
        if ($user['role'] === 'vendor') {
            $stmt = $conn->prepare("
                SELECT vp.*, 
                       COUNT(DISTINCT b.id) as total_bookings,
                       COUNT(DISTINCT r.id) as total_reviews,
                       AVG(r.rating) as average_rating
                FROM vendor_profiles vp
                LEFT JOIN bookings b ON b.vendor_id = vp.vendor_id
                LEFT JOIN reviews r ON r.vendor_id = vp.vendor_id
                WHERE vp.vendor_id = ?
                GROUP BY vp.id
            ");
            $stmt->execute([$user_id]);
            $profile = $stmt->fetch(PDO::FETCH_ASSOC);

            // Get recent activities
            $stmt = $conn->prepare("
                SELECT * FROM activity_logs 
                WHERE user_id = ? 
                ORDER BY created_at DESC 
                LIMIT 5
            ");
            $stmt->execute([$user_id]);
            $activities = $stmt->fetchAll(PDO::FETCH_ASSOC);

            // Get recent reviews
            $stmt = $conn->prepare("
                SELECT r.*, u.name as reviewer_name 
                FROM reviews r
                JOIN users u ON u.id = r.user_id
                WHERE r.vendor_id = ?
                ORDER BY r.created_at DESC 
                LIMIT 5
            ");
            $stmt->execute([$user_id]);
            $reviews = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode([
                "success" => true,
                "user" => $user,
                "profile" => $profile,
                "activities" => $activities,
                "reviews" => $reviews
            ]);
        } else {
            $stmt = $conn->prepare("SELECT * FROM user_profiles WHERE user_id = ?");
            $stmt->execute([$user_id]);
            $profile = $stmt->fetch(PDO::FETCH_ASSOC);

            // Get booking history
            $stmt = $conn->prepare("
                SELECT b.*, v.business_name, v.business_category
                FROM bookings b
                JOIN vendor_profiles v ON v.vendor_id = b.vendor_id
                WHERE b.user_id = ?
                ORDER BY b.created_at DESC
                LIMIT 5
            ");
            $stmt->execute([$user_id]);
            $bookings = $stmt->fetchAll(PDO::FETCH_ASSOC);

            echo json_encode([
                "success" => true,
                "user" => $user,
                "profile" => $profile,
                "bookings" => $bookings
            ]);
        }
    } catch(PDOException $e) {
        echo json_encode(["success" => false, "message" => $e->getMessage()]);
    }
}

// Update profile
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $user_id = $data['user_id'] ?? null;
    
    if (!$user_id) {
        echo json_encode(["success" => false, "message" => "User ID is required"]);
        exit();
    }

    try {
        if ($data['role'] === 'vendor') {
            $stmt = $conn->prepare("
                INSERT INTO vendor_profiles 
                (vendor_id, business_name, business_category, email, phone, address, city, 
                description, experience_years, price_range, profile_image, cover_image, 
                social_media, business_hours) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE 
                business_name = VALUES(business_name),
                business_category = VALUES(business_category),
                email = VALUES(email),
                phone = VALUES(phone),
                address = VALUES(address),
                city = VALUES(city),
                description = VALUES(description),
                experience_years = VALUES(experience_years),
                price_range = VALUES(price_range),
                profile_image = VALUES(profile_image),
                cover_image = VALUES(cover_image),
                social_media = VALUES(social_media),
                business_hours = VALUES(business_hours)
            ");
            
            $stmt->execute([
                $user_id,
                $data['business_name'],
                $data['business_category'],
                $data['email'],
                $data['phone'] ?? null,
                $data['address'] ?? null,
                $data['city'] ?? null,
                $data['description'] ?? null,
                $data['experience_years'] ?? null,
                $data['price_range'] ?? null,
                $data['profile_image'] ?? null,
                $data['cover_image'] ?? null,
                $data['social_media'] ? json_encode($data['social_media']) : null,
                $data['business_hours'] ? json_encode($data['business_hours']) : null
            ]);
        } else {
            $stmt = $conn->prepare("
                INSERT INTO user_profiles 
                (user_id, full_name, email, phone, address, city, profile_image, bio) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE 
                full_name = VALUES(full_name),
                email = VALUES(email),
                phone = VALUES(phone),
                address = VALUES(address),
                city = VALUES(city),
                profile_image = VALUES(profile_image),
                bio = VALUES(bio)
            ");
            
            $stmt->execute([
                $user_id,
                $data['full_name'],
                $data['email'],
                $data['phone'] ?? null,
                $data['address'] ?? null,
                $data['city'] ?? null,
                $data['profile_image'] ?? null,
                $data['bio'] ?? null
            ]);
        }

        // Log the activity
        $stmt = $conn->prepare("
            INSERT INTO activity_logs (user_id, activity_type, description)
            VALUES (?, 'profile_update', 'Updated profile information')
        ");
        $stmt->execute([$user_id]);

        echo json_encode([
            "success" => true,
            "message" => "Profile updated successfully"
        ]);
    } catch(PDOException $e) {
        echo json_encode(["success" => false, "message" => $e->getMessage()]);
    }
}
?>