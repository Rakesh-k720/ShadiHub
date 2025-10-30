<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

$upload_dir = 'uploads/';
if (!file_exists($upload_dir)) {
    mkdir($upload_dir, 0777, true);
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (isset($_FILES['image'])) {
        $file = $_FILES['image'];
        $fileName = time() . '_' . $file['name'];
        $targetPath = $upload_dir . $fileName;

        if (move_uploaded_file($file['tmp_name'], $targetPath)) {
            // Build a public URL based on the current request host/protocol
            $protocol = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') ? 'https://' : 'http://';
            $host = $_SERVER['HTTP_HOST'] ?? 'localhost';
            $publicUrl = $protocol . $host . '/api/' . $targetPath;

            echo json_encode([
                'success' => true,
                'image_url' => $publicUrl
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Failed to upload image'
            ]);
        }
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'No image file received'
        ]);
    }
}
?>