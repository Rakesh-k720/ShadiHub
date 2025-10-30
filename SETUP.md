# Chat Server Setup Guide

## 1. Install Composer
1. Download Composer installer from https://getcomposer.org/Composer-Setup.exe
2. Run the installer
3. Open a new terminal window after installation

## 2. Install PHP Dependencies
1. Open terminal in the project root directory
2. Run:
```powershell
composer install
```

## 3. Fix SSL/TLS (if needed)
1. Download cacert.pem from https://curl.se/ca/cacert.pem
2. Save it to C:\xampp\php\extras\ssl\
3. Edit php.ini and add/update:
```ini
extension=openssl
curl.cainfo="C:\xampp\php\extras\ssl\cacert.pem"
openssl.cafile="C:\xampp\php\extras\ssl\cacert.pem"
```

## 4. Start Chat Server
1. Open terminal in project root
2. Run:
```powershell
php api/WebSocket/ChatServer.php
```
Server will start on ws://localhost:8080

## Troubleshooting

### Composer Not Found
If you get "composer not recognized", try:
1. Close and reopen your terminal
2. If still not working, add Composer to PATH:
   - Edit System Environment Variables
   - Add `%APPDATA%\Composer\vendor\bin` to PATH
   - Add `C:\ProgramData\ComposerSetup\bin` to PATH
   - Restart terminal

### SSL/TLS Errors
If you get SSL/TLS errors:
1. Ensure OpenSSL extension is enabled in php.ini
2. Verify cacert.pem path in php.ini
3. Try running: `php -r "print_r(openssl_get_cert_locations());"` to check certificate paths

### Port 8080 In Use
If port 8080 is already in use:
1. Edit ChatServer.php
2. Change port number (e.g., to 8081)
3. Update client WebSocket connection URL accordingly