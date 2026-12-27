<?php
declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');

$host = getenv('DB_HOST') ?: '127.0.0.1';
$port = getenv('DB_PORT') ?: '3306';
$database = getenv('DB_NAME') ?: 'rit_aiml_department';
$username = getenv('DB_USER') ?: 'root';
$password = getenv('DB_PASSWORD') ?: '';

try {
    $pdo = new PDO("mysql:host={$host};port={$port};charset=utf8mb4", $username, $password, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $pdo->exec("CREATE DATABASE IF NOT EXISTS `{$database}` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci");
    $pdo->exec("USE `{$database}`");

    $tables = [
        "CREATE TABLE IF NOT EXISTS roles (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(40) NOT NULL UNIQUE,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS users (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            role_id INT UNSIGNED NOT NULL,
            identifier VARCHAR(100) NOT NULL UNIQUE,
            password_hash VARCHAR(255) NOT NULL,
            display_name VARCHAR(150),
            active TINYINT(1) NOT NULL DEFAULT 1,
            requires_password_change TINYINT(1) NOT NULL DEFAULT 1,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS user_roles (
            user_id INT UNSIGNED NOT NULL,
            role_id INT UNSIGNED NOT NULL,
            PRIMARY KEY (user_id, role_id),
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS faculty_users (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            user_id INT UNSIGNED NULL,
            employee_id VARCHAR(100) UNIQUE,
            name VARCHAR(150) NOT NULL,
            role_name VARCHAR(100),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS faculty (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(150) NOT NULL,
            designation VARCHAR(150) NOT NULL,
            qualification VARCHAR(150),
            specialization VARCHAR(200),
            experience VARCHAR(50),
            email VARCHAR(150),
            photo_path VARCHAR(255),
            faculty_type ENUM('HOD','Faculty','Administrative Staff') NOT NULL,
            display_order INT UNSIGNED NOT NULL DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_faculty_type (faculty_type),
            INDEX idx_faculty_order (display_order)
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS newsletters (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            description TEXT,
            publication_date DATE,
            link VARCHAR(500),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS announcements (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            description TEXT,
            academic_year VARCHAR(20),
            semester VARCHAR(30),
            category VARCHAR(80),
            publication_date DATE,
            publication_time TIME,
            publisher_name VARCHAR(150),
            publisher_role VARCHAR(100),
            publisher_id INT UNSIGNED NULL,
            pinned TINYINT(1) NOT NULL DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            INDEX idx_ann_pub (publication_date, publication_time),
            FOREIGN KEY (publisher_id) REFERENCES users(id) ON DELETE SET NULL
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS announcement_attachments (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            announcement_id INT UNSIGNED NOT NULL,
            filename VARCHAR(255) NOT NULL,
            stored_path VARCHAR(255) NOT NULL,
            file_type VARCHAR(20),
            file_size INT UNSIGNED,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (announcement_id) REFERENCES announcements(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS associations (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(150) NOT NULL,
            introduction TEXT,
            logo_path VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS association_office_bearers (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            association_id INT UNSIGNED NOT NULL,
            role_name VARCHAR(100) NOT NULL,
            name VARCHAR(150),
            photo_path VARCHAR(255),
            display_order INT UNSIGNED DEFAULT 0,
            FOREIGN KEY (association_id) REFERENCES associations(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS association_objectives (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            association_id INT UNSIGNED NOT NULL,
            description TEXT NOT NULL,
            display_order INT UNSIGNED DEFAULT 0,
            FOREIGN KEY (association_id) REFERENCES associations(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS association_activities (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            association_id INT UNSIGNED NOT NULL,
            title VARCHAR(150),
            description TEXT,
            photo_path VARCHAR(255),
            FOREIGN KEY (association_id) REFERENCES associations(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS association_events (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            association_id INT UNSIGNED NOT NULL,
            title VARCHAR(200) NOT NULL,
            description TEXT,
            event_date DATE,
            event_time VARCHAR(100),
            venue VARCHAR(150),
            organizer VARCHAR(150),
            poster_path VARCHAR(255),
            FOREIGN KEY (association_id) REFERENCES associations(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS clubs (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            category VARCHAR(100),
            introduction TEXT,
            logo_path VARCHAR(255),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS club_coordinators (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            club_id INT UNSIGNED NOT NULL,
            name VARCHAR(150),
            designation VARCHAR(150),
            photo_path VARCHAR(255),
            FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS club_events (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            club_id INT UNSIGNED NOT NULL,
            title VARCHAR(200),
            description TEXT,
            event_date DATE,
            event_time VARCHAR(100),
            venue VARCHAR(150),
            status ENUM('Upcoming','Ongoing','Completed') DEFAULT 'Upcoming',
            poster_path VARCHAR(255),
            approved TINYINT(1) DEFAULT 0,
            FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS event_media (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            event_id INT UNSIGNED NULL,
            club_event_id INT UNSIGNED NULL,
            media_type ENUM('image','video') NOT NULL,
            file_path VARCHAR(255) NOT NULL,
            approved TINYINT(1) DEFAULT 0,
            FOREIGN KEY (club_event_id) REFERENCES club_events(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS event_winners (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            club_event_id INT UNSIGNED NOT NULL,
            name VARCHAR(150) NOT NULL,
            position VARCHAR(100),
            photo_path VARCHAR(255),
            FOREIGN KEY (club_event_id) REFERENCES club_events(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS student_submissions (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            student_id INT UNSIGNED NOT NULL,
            club_id INT UNSIGNED NULL,
            title VARCHAR(200) NOT NULL,
            description TEXT,
            event_date DATE,
            status ENUM('Draft','Pending','Approved','Rejected') DEFAULT 'Pending',
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
            FOREIGN KEY (student_id) REFERENCES users(id) ON DELETE CASCADE,
            FOREIGN KEY (club_id) REFERENCES clubs(id) ON DELETE SET NULL
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS submission_attachments (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            submission_id INT UNSIGNED NOT NULL,
            filename VARCHAR(255),
            stored_path VARCHAR(255),
            attachment_type VARCHAR(30),
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (submission_id) REFERENCES student_submissions(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS participants (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            submission_id INT UNSIGNED NOT NULL,
            name VARCHAR(150),
            register_number VARCHAR(100),
            details TEXT,
            FOREIGN KEY (submission_id) REFERENCES student_submissions(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS judges (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            submission_id INT UNSIGNED NOT NULL,
            name VARCHAR(150),
            designation VARCHAR(150),
            details TEXT,
            FOREIGN KEY (submission_id) REFERENCES student_submissions(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS submission_approvals (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            submission_id INT UNSIGNED NOT NULL,
            reviewer_id INT UNSIGNED NOT NULL,
            decision ENUM('Approved','Rejected') NOT NULL,
            remarks TEXT,
            reviewed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY (submission_id) REFERENCES student_submissions(id) ON DELETE CASCADE,
            FOREIGN KEY (reviewer_id) REFERENCES users(id) ON DELETE RESTRICT
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS team_domains (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(150) NOT NULL,
            photo_path VARCHAR(255),
            display_order INT UNSIGNED DEFAULT 0
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS domain_leaders (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            domain_id INT UNSIGNED NOT NULL,
            name VARCHAR(150) NOT NULL,
            photo_path VARCHAR(255),
            designation VARCHAR(150),
            academic_year VARCHAR(50),
            department VARCHAR(100),
            FOREIGN KEY (domain_id) REFERENCES team_domains(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS domain_members (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            domain_id INT UNSIGNED NOT NULL,
            name VARCHAR(150) NOT NULL,
            photo_path VARCHAR(255),
            academic_year VARCHAR(50),
            department VARCHAR(100),
            FOREIGN KEY (domain_id) REFERENCES team_domains(id) ON DELETE CASCADE
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS upcoming_events (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            title VARCHAR(200) NOT NULL,
            description TEXT,
            event_date DATE,
            event_time VARCHAR(100),
            venue VARCHAR(150),
            organizer VARCHAR(150),
            poster_path VARCHAR(255),
            status ENUM('Upcoming','Ongoing','Completed') DEFAULT 'Upcoming',
            registration_enabled TINYINT(1) DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        ) ENGINE=InnoDB",
        "CREATE TABLE IF NOT EXISTS contact_messages (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(150) NOT NULL,
            email VARCHAR(150) NOT NULL,
            subject VARCHAR(200) NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            INDEX idx_contact_created (created_at)
        ) ENGINE=InnoDB",
    ];

    foreach ($tables as $sql) {
        $pdo->exec($sql);
    }

    $columns = $pdo->query("SHOW COLUMNS FROM users")->fetchAll(PDO::FETCH_COLUMN);
    if (!in_array('requires_password_change', $columns, true)) {
        $pdo->exec("ALTER TABLE users ADD COLUMN requires_password_change TINYINT(1) NOT NULL DEFAULT 1 AFTER active");
    }

    $roleStmt = $pdo->prepare("INSERT IGNORE INTO roles (name) VALUES (?)");
    foreach (['Super Admin','Admin','Faculty','HOD','JA','Student'] as $roleName) {
        $roleStmt->execute([$roleName]);
    }

    $accounts = [
        ['Student', 'DEMO23001', 'Development Student'],
        ['Student', 'DEMO23002', 'Development Student'],
        ['Faculty', 'DEMOFAC01', 'Development Faculty/HOD/JA'],
        ['Faculty', 'DEMOFAC02', 'Development Faculty'],
        ['Admin', 'demoadmin', 'Development Admin'],
        ['Super Admin', 'demosuperadmin', 'Development Super Admin'],
    ];
    $insertRole = $pdo->prepare('SELECT id FROM roles WHERE name=?');
    $insertUser = $pdo->prepare(
        'INSERT INTO users (role_id,identifier,password_hash,display_name,requires_password_change) VALUES (?,?,?,?,1)'
    );
    $lookupUser = $pdo->prepare('SELECT id FROM users WHERE identifier=?');
    foreach ($accounts as [$roleName, $identifier, $displayName]) {
        $lookupUser->execute([$identifier]);
        if ($lookupUser->fetchColumn()) {
            continue;
        }
        $insertRole->execute([$roleName]);
        $roleId = (int)$insertRole->fetchColumn();
        $insertUser->execute([$roleId, $identifier, password_hash('1234', PASSWORD_DEFAULT), $displayName]);
        $lookupUser->execute([$identifier]);
        $userId = (int)$lookupUser->fetchColumn();
        $assignRole = $pdo->prepare('INSERT IGNORE INTO user_roles (user_id,role_id) VALUES (?,?)');
        $assignRole->execute([$userId,$roleId]);
    }

    $multiRoleUser = $pdo->prepare('SELECT id FROM users WHERE identifier=?');
    $multiRoleUser->execute(['DEMOFAC01']);
    $multiRoleUserId = (int)$multiRoleUser->fetchColumn();
    if ($multiRoleUserId) {
        $assignRole = $pdo->prepare('INSERT IGNORE INTO user_roles (user_id,role_id) VALUES (?,(SELECT id FROM roles WHERE name=?))');
        foreach (['Faculty','HOD','JA'] as $roleName) {
            $assignRole->execute([$multiRoleUserId,$roleName]);
        }
    }

    $initialNewsletter = "INSERT IGNORE INTO newsletters (id,title,description,publication_date,link) VALUES (1,'RIT CSE (AI & ML) Newsletter','Department news, student achievements, academic updates, and institutional initiatives.','2026-12-01','https://docs.google.com/document/d/1zjqu-OySfVq-X5Ygga8wyhmNFOOO7tQG/edit')";
    $pdo->exec($initialNewsletter);

    $facultyCount = (int)$pdo->query("SELECT COUNT(*) FROM faculty")->fetchColumn();
    if ($facultyCount === 0) {
        $stmt = $pdo->prepare(
            'INSERT INTO faculty (name,designation,qualification,specialization,experience,email,faculty_type,display_order)
             VALUES (?,?,?,?,?,?,?,?)'
        );
        $records = [
            ['Dr. M. Pandi','Professor & Head of the Department','B.Tech., M.E., Ph.D.','Machine Learning, Soft Computing','17 Years','mpandi@ritrjpm.ac.in','HOD',1],
            ['Mr. R. Bala Murugan','Assistant Professor-I','B.Tech., M.Tech.','Networking','17 Years','balamurugan@ritrjpm.ac.in','Faculty',2],
            ['Mrs. K. Nangai Nanthini','Assistant Professor-I','B.E., M.E.','Networking','3 Years','nangai@ritrjpm.ac.in','Faculty',3],
            ['Mrs. U. Pavithra','Assistant Professor-I','B.E., M.E., (Ph.D.)','Machine Learning, NLP','7 Years','pavithrau@ritrjpm.ac.in','Faculty',4],
            ['Mrs. M. Sivachitra','Junior Assistant','B.Sc.','','','aimlja@ritrjpm.ac.in','Administrative Staff',5],
        ];
        foreach ($records as $record) {
            $stmt->execute($record);
        }
    }

    echo json_encode([
        'success' => true,
        'message' => "Database '{$database}' and required tables are ready",
        'database' => $database,
    ], JSON_UNESCAPED_SLASHES);
} catch (Throwable $error) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Database setup failed', 'error' => $error->getMessage()]);
}
