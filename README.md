<<<<<<< HEAD
# RIT CSE (AI & ML) Department Website

## Project structure

- `frontend/` - React + Vite public website and student portal interface
- `backend/` - PHP PDO API, authentication middleware, upload handling and MySQL setup
- `C:\xampp\htdocs\rit-aiml-backend\` - deployed XAMPP copy of the backend

## Start the project

1. Start Apache and MySQL from XAMPP.
2. Open:
   - Frontend: `http://localhost:5173`
   - Backend: `http://localhost/rit-aiml-backend/`
   - phpMyAdmin: `http://localhost/phpmyadmin`
3. Initialize the database:
   - `http://localhost/rit-aiml-backend/setup.php`
   - Database: `rit_aiml_department`

## Run the frontend

```powershell
cd "D:\CSE(AIML)\frontend"
npm install
npm run dev -- --host 0.0.0.0
npm run build
```

## PHP syntax and API checks

```powershell
Get-ChildItem "D:\CSE(AIML)\backend" -Recurse -Filter *.php |
  ForEach-Object { & "C:\xampp\php\php.exe" -l $_.FullName }

curl.exe http://localhost/rit-aiml-backend/api/faculty.php
curl.exe http://localhost/rit-aiml-backend/setup.php
```

## Database credentials

The PHP configuration uses local XAMPP defaults:

- Host: `127.0.0.1`
- Port: `3306`
- Database: `rit_aiml_department`
- Username: `root`
- Password: empty

Environment variables can override these values: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, and `DB_PASSWORD`.

## Development login accounts

These accounts are inserted only when the `users` table is empty:

| Role | Identifier | Password |
|---|---|---|
| Student | `22CS001` | `RITStudent@2026` |
| Faculty | `FAC001` | `RITFaculty@2026` |
| HOD | `HOD001` | `RITHOD@2026` |
| Admin | `admin` | `RITAdmin@2026` |
=======
# Smart-Department-Management-System
>>>>>>> fa6b2dce5eba28066dc58b74d4e22268382182eb
