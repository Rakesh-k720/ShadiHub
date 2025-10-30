<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");

// Replace these with values from InfinityFree Control Panel
$host = "REPLACE_WITH_MYSQL_HOST";      // e.g. sql123.infinityfree.com
$user = "REPLACE_WITH_DB_USERNAME";     // e.g. epiz_123456
$password = "REPLACE_WITH_DB_PASSWORD";
$database = "REPLACE_WITH_DB_NAME";     // e.g. epiz_123456_db

try {
    $conn = new PDO(
        "mysql:host=$host;dbname=$database;charset=utf8mb4",
        $user,
        $password,
        array(
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
            PDO::ATTR_EMULATE_PREPARES => false
        )
    );
} catch(PDOException $e) {
    die("Connection failed: " . $e->getMessage());
}
?>