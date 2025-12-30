# 📚 Bookshelf API

> **RESTful API untuk manajemen data buku** dengan Clean Architecture Pattern menggunakan **Node.js** dan **Hapi.js Framework**

**Developer**: Adrian Syah Abidin  
**Repository**: [github.com/Adrian463588/BookShelfAPI](https://github.com/Adrian463588/BookShelfAPI.git)  
**Postman Collection**: [Testing Collection](https://www.postman.com/testerteam1230/workspace/testing/collection/19770079-55b3131f-f4b8-4def-b659-f79c5591365b?action=share&creator=19770079&active-environment=19770079-0b9ba2c4-abf0-4e66-8a13-2d9eb2e86099)  
**Last Updated**: December 30, 2025  
**Status**: ✅ Production Ready

---

## 📋 Daftar Isi

- [Latar Belakang](#latar-belakang)
- [Fitur Utama](#fitur-utama)
- [Technology Stack](#technology-stack)
- [Requirements](#requirements)
- [Instalasi & Setup](#instalasi--setup)
- [Struktur Project](#struktur-project)
- [Architecture Overview](#architecture-overview)
- [API Endpoints](#api-endpoints)
  - [POST /books](#post-books)
  - [GET /books](#get-books)
  - [GET /books/{bookId}](#get-booksbookid)
  - [PUT /books/{bookId}](#put-booksbookid)
  - [DELETE /books/{bookId}](#delete-booksbookid)
- [Query Parameters](#query-parameters)
- [Testing & Postman](#testing--postman)
- [Error Handling](#error-handling)
- [Development Scripts](#development-scripts)
- [Troubleshooting](#troubleshooting)
- [Submission Checklist](#submission-checklist)

---

## 🎯 Latar Belakang

**Bookshelf API** dibuat sebagai implementasi **RESTful API** untuk manajemen koleksi buku digital. Project ini dirancang dengan prinsip **Clean Architecture** yang memisahkan tanggung jawab kode menjadi **5 layer yang jelas dan testable**.

### Tujuan Project

- ✅ Memenuhi **7 kriteria submission Dicoding Backend Beginner**
- ✅ Implementasi **Clean Architecture Pattern**
- ✅ **REST API** dengan proper HTTP status codes
- ✅ **Input validation** dan error handling yang presisi
- ✅ **Query filtering** (name, reading, finished)
- ✅ **Code quality** terjaga dengan ESLint (Google Style)
- ✅ **Production-ready** dengan proper documentation

### Tingkat Kesulitan
- **Level**: Intermediate
- **Estimasi Waktu**: 3-5 jam (setup + implementasi)
- **Prasyarat**: Pengetahuan dasar Node.js & REST API

---

## ✨ Fitur Utama

### Core Features (7 Kriteria Submission)

| # | Endpoint | Method | Status | Deskripsi |
|---|----------|--------|--------|-----------|
| 1 | `/books` | POST | ✅ | Server berjalan di **port 9000** & Menyimpan buku |
| 2 | `/books` | GET | ✅ | Menampilkan seluruh buku |
| 3 | `/books/:id` | GET | ✅ | Menampilkan detail buku |
| 4 | `/books/:id` | PUT | ✅ | Mengubah data buku |
| 5 | `/books/:id` | DELETE | ✅ | Menghapus buku |
| 6 | - | - | ✅ | Mencegah perubahan jika ID tidak ditemukan |
| 7 | - | - | ✅ | Mencegah penghapusan jika ID tidak ditemukan |

### Bonus Features

- ✨ **Query filtering**: Filter berdasarkan `name`, `reading`, `finished`
- 🔍 **Case-insensitive search**: Pencarian nama tidak peka huruf besar/kecil
- 🔄 **Multiple filter combination**: Gabung beberapa filter sekaligus
- ⚙️ **Auto-computed field**: `finished` otomatis `true` jika `readPage === pageCount`
- 🕒 **ISO 8601 Timestamps**: `insertedAt` dan `updatedAt` otomatis
- 🛡️ **Zero Lint Errors**: ESLint configuration ketat tanpa warning

---

## 🛠️ Technology Stack

### Production Dependencies

| Teknologi | Versi | Purpose |
|-----------|-------|---------|
| **Node.js** | 14+ | JavaScript runtime environment |
| **Hapi.js** | 21.3.0 | Web server framework & routing |
| **nanoid** | 3.x | Unique book ID generator |
| **dotenv** | Latest | Environment variables management |

### Development Dependencies

| Teknologi | Purpose |
|-----------|---------|
| **ESLint** | Code quality & style enforcement |
| **@eslint/js** | ESLint JavaScript support |
| **nodemon** | Auto-restart during development |

---

## 📋 Requirements

### System Requirements

```
Node.js   : >= 14.0.0
npm       : >= 6.0.0
OS        : Windows 10/11, macOS, atau Linux
RAM       : 512MB+
Disk      : 200MB+
```

### Submission Requirements (All Checked ✅)

| Kriteria | Status |
|----------|--------|
| Server running on **port 9000** | ✅ |
| **npm run start** command works | ✅ |
| **POST /books** endpoint (Create) | ✅ |
| **GET /books** endpoint (Read All) | ✅ |
| **GET /books/{id}** endpoint (Read One) | ✅ |
| **PUT /books/{id}** endpoint (Update) | ✅ |
| **DELETE /books/{id}** endpoint (Delete) | ✅ |
| Proper error handling & messages | ✅ |
| Query filtering support | ✅ |
| ESLint 0 errors | ✅ |

---

## 💻 Instalasi & Setup

### 1. Clone Repository

```bash
git clone https://github.com/Adrian463588/BookShelfAPI.git
cd BookShelfAPI
```

### 2. Install Dependencies

```bash
npm install
```

**Atau secara spesifik:**

```bash
npm install @hapi/hapi nanoid@3 dotenv
npm install --save-dev eslint @eslint/js nodemon
```

### 3. Setup Folder Structure (Jika manual)

```bash
mkdir -p src/{routes,handler,services,models,utils}
```

### 4. Menjalankan Aplikasi

**Untuk Production (Submission)**:
```bash
npm run start
```

**Untuk Development (Auto-reload)**:
```bash
npm run start-dev
```

**Expected Output:**
```
Server running on http://localhost:9000
```

### 5. Verifikasi Setup

```bash
# Check linting
npm run lint

# Test API
curl http://localhost:9000/books
```

---

## 📁 Struktur Project

### Directory Layout

```
BookShelfAPI/
│
├── 📁 src/                        # Source code
│   ├── 📁 routes/                 # Route definitions
│   │   ├── books.js               # 5 endpoint definitions
│   │   └── index.js               # Route aggregator
│   │
│   ├── 📁 handler/                # Request handlers
│   │   └── books.js               # Request parsing logic
│   │
│   ├── 📁 services/               # Business logic
│   │   └── books.js               # Validation & business rules
│   │
│   ├── 📁 models/                 # Data access layer
│   │   └── books.js               # CRUD to array storage
│   │
│   ├── 📁 utils/                  # Helper functions
│   │   └── helpers.js             # Utility functions
│   │
│   └── server.js                  # Hapi server configuration
│
├── .eslintrc.json                 # ESLint configuration
├── .gitignore                     # Git ignore rules
├── package.json                   # Dependencies & scripts
├── package-lock.json              # Dependency lock
└── README.md                      # Documentation (this file)
```

### File Descriptions

| File | Lines | Purpose |
|------|-------|---------|
| `src/server.js` | ~50 | Hapi server config & startup |
| `src/routes/books.js` | ~40 | 5 endpoint definitions |
| `src/routes/index.js` | ~10 | Routes aggregator |
| `src/handler/books.js` | ~120 | Request handlers |
| `src/services/books.js` | ~150 | Business logic & validation |
| `src/models/books.js` | ~100 | CRUD operations |
| `src/utils/helpers.js` | ~50 | Helper functions |

---

## 🏗️ Architecture Overview

### 5-Layer Clean Architecture

```
     HTTP Request
         ↓
┌─────────────────────────────┐
│     Routes Layer            │  ← Definisi method & path
│   (src/routes/books.js)     │
└──────────────┬──────────────┘
               ↓
┌─────────────────────────────┐
│     Handler Layer           │  ← Parse request & response
│   (src/handler/books.js)    │
└──────────────┬──────────────┘
               ↓
┌─────────────────────────────┐
│    Services Layer           │  ← Business logic & validation
│  (src/services/books.js)    │
└──────────────┬──────────────┘
               ↓
┌─────────────────────────────┐
│     Models Layer            │  ← Data manipulation (CRUD)
│   (src/models/books.js)     │
└──────────────┬──────────────┘
               ↓
┌─────────────────────────────┐
│  In-Memory Storage (books[])│  ← Data storage
└──────────────┬──────────────┘
               ↓
         JSON Response
```

### Layer Responsibilities

| Layer | File | Tanggung Jawab |
|-------|------|----------------|
| **Routes** | `routes/books.js` | Mendefinisikan endpoint, HTTP method, path |
| **Handler** | `handler/books.js` | Menerima request, memanggil service, format response |
| **Services** | `services/books.js` | Business logic, validasi input, error checking |
| **Models** | `models/books.js` | CRUD operations, manipulasi data langsung |
| **Utils** | `utils/helpers.js` | Fungsi pembantu, ID generation, formatting |

---

## 🔌 API Endpoints

### Base URL
```
http://localhost:9000
```

### Endpoints Summary

| Method | Endpoint | Deskripsi | Status Code |
|--------|----------|-----------|-------------|
| **POST** | `/books` | Tambah buku baru | 201 / 400 / 500 |
| **GET** | `/books` | Ambil semua buku | 200 |
| **GET** | `/books/{bookId}` | Ambil detail buku | 200 / 404 |
| **PUT** | `/books/{bookId}` | Update buku | 200 / 400 / 404 |
| **DELETE** | `/books/{bookId}` | Hapus buku | 200 / 404 |

---

### POST /books {#post-books}

**Tambah buku baru ke dalam sistem**

#### Request

```http
POST /books HTTP/1.1
Host: localhost:9000
Content-Type: application/json

{
  "name": "Harry Potter and the Philosopher's Stone",
  "year": 1997,
  "author": "J.K. Rowling",
  "summary": "A young wizard discovers his magical powers at Hogwarts",
  "publisher": "Bloomsbury",
  "pageCount": 223,
  "readPage": 223,
  "reading": false
}
```

#### Request Fields

| Field | Type | Required | Validasi |
|-------|------|----------|----------|
| `name` | string | ✅ Yes | Min length 1 |
| `year` | number | ✅ Yes | 1000-2100 |
| `author` | string | ✅ Yes | Min length 1 |
| `summary` | string | ✅ Yes | Min length 1 |
| `publisher` | string | ✅ Yes | Min length 1 |
| `pageCount` | number | ✅ Yes | Min 1 |
| `readPage` | number | ✅ Yes | 0-pageCount |
| `reading` | boolean | ✅ Yes | true/false |

#### Success Response (201 Created)

```json
{
  "status": "success",
  "message": "Buku berhasil ditambahkan",
  "data": {
    "bookId": "xK-940p3Tiz24YU09"
  }
}
```

#### Error Response (400 Bad Request)

**Missing name:**
```json
{
  "status": "fail",
  "message": "Gagal menambahkan buku. Mohon isi nama buku"
}
```

**readPage > pageCount:**
```json
{
  "status": "fail",
  "message": "Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount"
}
```

#### Error Response (500 Internal Server Error)

```json
{
  "status": "error",
  "message": "Buku gagal ditambahkan"
}
```

---

### GET /books {#get-books}

**Ambil daftar semua buku dengan optional filtering**

#### Request

```http
GET /books HTTP/1.1
Host: localhost:9000
```

#### Query Parameters

| Parameter | Type | Deskripsi |
|-----------|------|-----------|
| `name` | string | Filter nama (case-insensitive) |
| `reading` | 0/1 | Filter status reading |
| `finished` | 0/1 | Filter status finished |

#### Query Examples

```bash
# Get all books
GET /books

# Search by name (case-insensitive)
GET /books?name=Harry
GET /books?name=harry
GET /books?name=HARRY

# Filter by reading status
GET /books?reading=1    # Currently reading
GET /books?reading=0    # Not reading

# Filter by finished status
GET /books?finished=1   # Finished books
GET /books?finished=0   # Unfinished books

# Multiple filters
GET /books?name=Potter&reading=1&finished=0
```

#### Success Response (200 OK)

```json
{
  "status": "success",
  "data": {
    "books": [
      {
        "id": "xK-940p3Tiz24YU09",
        "name": "Harry Potter and the Philosopher's Stone",
        "year": 1997,
        "author": "J.K. Rowling",
        "summary": "A young wizard discovers his magical powers",
        "publisher": "Bloomsbury",
        "pageCount": 223,
        "readPage": 223,
        "finished": true,
        "reading": false,
        "insertedAt": "2025-12-30T10:30:00.000Z",
        "updatedAt": "2025-12-30T10:30:00.000Z"
      },
      {
        "id": "xK-940p3Tiz24YU10",
        "name": "The Hobbit",
        "year": 1937,
        "author": "J.R.R. Tolkien",
        "summary": "A fantasy adventure story",
        "publisher": "George Allen & Unwin",
        "pageCount": 310,
        "readPage": 200,
        "finished": false,
        "reading": true,
        "insertedAt": "2025-12-30T11:00:00.000Z",
        "updatedAt": "2025-12-30T11:15:00.000Z"
      }
    ]
  }
}
```

**Empty result:**
```json
{
  "status": "success",
  "data": {
    "books": []
  }
}
```

---

### GET /books/{bookId} {#get-booksbookid}

**Ambil detail buku berdasarkan ID**

#### Request

```http
GET /books/xK-940p3Tiz24YU09 HTTP/1.1
Host: localhost:9000
```

#### URL Parameters

| Parameter | Type | Deskripsi |
|-----------|------|-----------|
| `bookId` | string | Book ID (required) |

#### Success Response (200 OK)

```json
{
  "status": "success",
  "data": {
    "book": {
      "id": "xK-940p3Tiz24YU09",
      "name": "Harry Potter and the Philosopher's Stone",
      "year": 1997,
      "author": "J.K. Rowling",
      "summary": "A young wizard discovers his magical powers",
      "publisher": "Bloomsbury",
      "pageCount": 223,
      "readPage": 223,
      "finished": true,
      "reading": false,
      "insertedAt": "2025-12-30T10:30:00.000Z",
      "updatedAt": "2025-12-30T10:30:00.000Z"
    }
  }
}
```

#### Error Response (404 Not Found)

```json
{
  "status": "fail",
  "message": "Buku tidak ditemukan"
}
```

---

### PUT /books/{bookId} {#put-booksbookid}

**Update data buku berdasarkan ID**

#### Request

```http
PUT /books/xK-940p3Tiz24YU09 HTTP/1.1
Host: localhost:9000
Content-Type: application/json

{
  "name": "Harry Potter and the Sorcerer's Stone",
  "year": 1997,
  "author": "J.K. Rowling",
  "summary": "Updated summary",
  "publisher": "Bloomsbury",
  "pageCount": 223,
  "readPage": 150,
  "reading": true
}
```

#### Request Body

Sama seperti POST /books, minimal 1 field harus diupdate.

#### Success Response (200 OK)

```json
{
  "status": "success",
  "message": "Buku berhasil diperbarui"
}
```

#### Error Response (400 Bad Request)

```json
{
  "status": "fail",
  "message": "Gagal memperbarui buku. Mohon isi nama buku"
}
```

#### Error Response (404 Not Found)

```json
{
  "status": "fail",
  "message": "Gagal memperbarui buku. Id tidak ditemukan"
}
```

---

### DELETE /books/{bookId} {#delete-booksbookid}

**Hapus buku berdasarkan ID**

#### Request

```http
DELETE /books/xK-940p3Tiz24YU09 HTTP/1.1
Host: localhost:9000
```

#### URL Parameters

| Parameter | Type | Deskripsi |
|-----------|------|-----------|
| `bookId` | string | Book ID (required) |

#### Success Response (200 OK)

```json
{
  "status": "success",
  "message": "Buku berhasil dihapus"
}
```

#### Error Response (404 Not Found)

```json
{
  "status": "fail",
  "message": "Buku gagal dihapus. Id tidak ditemukan"
}
```

---

## 🔍 Query Parameters {#query-parameters}

### Filter by Name

**Case-insensitive search:**

```bash
GET /books?name=Harry
GET /books?name=harry
GET /books?name=HARRY
# Semua request return hasil yang sama
```

### Filter by Reading Status

```bash
# Books being read
GET /books?reading=1

# Books not being read
GET /books?reading=0
```

### Filter by Finished Status

```bash
# Finished books
GET /books?finished=1

# Unfinished books
GET /books?finished=0
```

### Combine Multiple Filters

```bash
# Finished books that are being read
GET /books?reading=1&finished=1

# Unfinished books with "harry" in name
GET /books?name=harry&finished=0

# All filters combined
GET /books?name=potter&reading=1&finished=1
```

---

## 🧪 Testing & Postman {#testing--postman}

### Postman Collection

**Link**: [https://www.postman.com/testerteam1230/workspace/testing/collection/19770079-55b3131f-f4b8-4def-b659-f79c5591365b](https://www.postman.com/testerteam1230/workspace/testing/collection/19770079-55b3131f-f4b8-4def-b659-f79c5591365b?action=share&creator=19770079&active-environment=19770079-0b9ba2c4-abf0-4e66-8a13-2d9eb2e86099)

### Cara Import & Test

1. **Buka link Postman Collection**
2. **Klik "Fork Collection"** ke workspace Anda
3. **Setup Environment Variable**: `base_url = http://localhost:9000`
4. **Jalankan server**: `npm run start`
5. **Run Collection** di Postman untuk test otomatis

### Testing Manual dengan cURL

#### Test Create Book

```bash
curl -X POST http://localhost:9000/books \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Buku Ajaib",
    "year": 2024,
    "author": "Author Name",
    "summary": "A magical story",
    "publisher": "Publisher Name",
    "pageCount": 100,
    "readPage": 10,
    "reading": true
  }'
```

#### Test Get All Books

```bash
curl http://localhost:9000/books
```

#### Test Get with Filter

```bash
curl "http://localhost:9000/books?name=Harry"
curl "http://localhost:9000/books?reading=1"
curl "http://localhost:9000/books?finished=1"
```

#### Test Get Book Detail

```bash
curl http://localhost:9000/books/xK-940p3Tiz24YU09
```

#### Test Update Book

```bash
curl -X PUT http://localhost:9000/books/xK-940p3Tiz24YU09 \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Updated Name",
    "year": 2024,
    "author": "Updated Author",
    "summary": "Updated summary",
    "publisher": "Updated Publisher",
    "pageCount": 100,
    "readPage": 50,
    "reading": true
  }'
```

#### Test Delete Book

```bash
curl -X DELETE http://localhost:9000/books/xK-940p3Tiz24YU09
```

### Testing Checklist

**Setup Phase:**
- [ ] Node.js installed & working
- [ ] npm install completed
- [ ] npm run lint passed (0 errors)
- [ ] npm run start executed successfully
- [ ] Server running at http://localhost:9000

**Functional Testing:**
- [ ] POST /books returns 201 with bookId
- [ ] GET /books returns 200 with array
- [ ] GET /books/:id returns 200 with single book
- [ ] PUT /books/:id returns 200 OK
- [ ] DELETE /books/:id returns 200 OK

**Validation Testing:**
- [ ] POST without name returns 400
- [ ] POST with readPage > pageCount returns 400
- [ ] PUT with invalid ID returns 404
- [ ] GET with invalid ID returns 404
- [ ] DELETE with invalid ID returns 404

**Filtering Testing:**
- [ ] Filter by name works (case-insensitive)
- [ ] Filter by reading works (0/1)
- [ ] Filter by finished works (0/1)
- [ ] Combine filters works
- [ ] No matches returns empty array

**Data Integrity:**
- [ ] finished field auto-calculated (readPage === pageCount)
- [ ] Timestamps in ISO 8601 format
- [ ] bookId is unique (nanoid)
- [ ] All required fields in response
- [ ] No extra fields in response

---

## ⚠️ Error Handling {#error-handling}

### HTTP Status Codes & Error Messages

| Code | Status | Kondisi | Pesan Error |
|------|--------|---------|------------|
| **201** | Created | Book successfully created | `"Buku berhasil ditambahkan"` |
| **200** | OK | Request succeeded | Message varies per endpoint |
| **400** | Bad Request | name kosong saat POST | `"Gagal menambahkan buku. Mohon isi nama buku"` |
| **400** | Bad Request | readPage > pageCount | `"Gagal menambahkan buku. readPage tidak boleh lebih besar dari pageCount"` |
| **400** | Bad Request | Missing field pada PUT | `"Gagal memperbarui buku. Mohon isi nama buku"` |
| **404** | Not Found | ID tidak ada (GET) | `"Buku tidak ditemukan"` |
| **404** | Not Found | ID tidak ada (PUT) | `"Gagal memperbarui buku. Id tidak ditemukan"` |
| **404** | Not Found | ID tidak ada (DELETE) | `"Buku gagal dihapus. Id tidak ditemukan"` |
| **500** | Server Error | Unexpected server error | `"Buku gagal ditambahkan"` |

### Response Format

**Success Response:**
```json
{
  "status": "success",
  "message": "Optional message",
  "data": { /* response data */ }
}
```

**Fail Response (4xx):**
```json
{
  "status": "fail",
  "message": "Error description"
}
```

**Error Response (5xx):**
```json
{
  "status": "error",
  "message": "Error description"
}
```

---

## 🔧 Development Scripts {#development-scripts}

### Available NPM Scripts

```json
{
  "scripts": {
    "start": "node src/server.js",
    "start-dev": "nodemon src/server.js",
    "lint": "eslint src --max-warnings 0",
    "lint:fix": "eslint src --fix"
  }
}
```

### Command Usage

```bash
# Production (Submission)
npm run start

# Development (Auto-reload)
npm run start-dev

# Check code quality
npm run lint

# Auto-fix linting issues
npm run lint:fix
```

### Expected Output

**Server Start:**
```
Server running on http://localhost:9000
```

**Lint Check:**
```
0 problems (0 errors, 0 warnings)
```

---

## 🆘 Troubleshooting {#troubleshooting}

### Common Issues & Solutions

| Masalah | Penyebab | Solusi |
|---------|----------|--------|
| **Port 9000 in use** | Proses lain menggunakan port 9000 | `taskkill /IM node.exe /F` (Windows) atau `lsof -i :9000` (Mac/Linux) |
| **Cannot find module** | Dependencies tidak terinstall | Jalankan `npm install` ulang |
| **ESLint errors** | Code style violation | Jalankan `npm run lint:fix` untuk auto-fix |
| **Server not starting** | Node.js version tidak support | Update Node.js ke versi >= 14 |
| **Data lost on restart** | In-memory storage tidak persisten | Behavior normal, sesuai spec |
| **Port already in use after kill** | Process not fully terminated | Tunggu beberapa detik & try again |

### Debugging Tips

```bash
# Check Node version
node --version    # Should be >= 14.0.0

# Check npm version
npm --version     # Should be >= 6.0.0

# Verify dependencies
npm list

# Clear npm cache if needed
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install
```

---

## ✅ Submission Checklist {#submission-checklist}

**Gunakan checklist ini SEBELUM mengumpulkan tugas:**

### Code Quality
- [ ] Jalankan `npm run lint` (pastikan **0 errors**)
- [ ] Jalankan `npm run start` (pastikan port **9000 aktif**)
- [ ] Tidak ada ESLint warnings

### Functional Testing
- [ ] Test **POST /books** → 201 + bookId
- [ ] Test **GET /books** → 200 + array
- [ ] Test **GET /books/:id** → 200 (valid) / 404 (invalid)
- [ ] Test **PUT /books/:id** → 200 (valid) / 404 (invalid)
- [ ] Test **DELETE /books/:id** → 200 (valid) / 404 (invalid)

### Error Handling
- [ ] POST tanpa name → 400
- [ ] POST readPage > pageCount → 400
- [ ] PUT/DELETE dengan ID invalid → 404
- [ ] Pesan error **SAMA PERSIS** dengan ketentuan

### Query Parameters
- [ ] Filter by name (case-insensitive) works
- [ ] Filter by reading (0/1) works
- [ ] Filter by finished (0/1) works
- [ ] Multiple filters combined work

### Data Validation
- [ ] Field `finished` auto-calculated (readPage === pageCount)
- [ ] Timestamps ISO 8601 format
- [ ] Book ID unique (nanoid)
- [ ] All required fields present in response

### Submission Preparation
- [ ] File `package.json` ada di root
- [ ] **CRITICAL: Delete folder `node_modules`**
- [ ] Create ZIP file (bookshelf-api.zip)
- [ ] ZIP size < 1MB
- [ ] ZIP tidak contain node_modules

### Final Verification
```bash
# Final check sebelum submit
npm run lint        # Should pass with 0 errors
npm run start       # Should run on port 9000

# Manual test
curl http://localhost:9000/books  # Should return 200 + empty array or books
```

---

### Cara Delete node_modules (Windows)

**Command Prompt:**
```bash
rmdir /s /q node_modules
```

**PowerShell:**
```powershell
Remove-Item node_modules -Recurse -Force
```

**Windows Explorer:**
1. Right-click folder `node_modules`
2. Select "Delete"

### Cara Buat ZIP Submission

**Windows Explorer:**
1. Pastikan folder bersih dari `node_modules`
2. Select semua file project
3. Right-click → **Compress to ZIP**
4. Beri nama: `bookshelf-api.zip`

**Command Line (PowerShell):**
```powershell
Compress-Archive -Path * -DestinationPath bookshelf-api.zip -Exclude node_modules
```

---

## 📊 Project Statistics

| Metrik | Nilai |
|--------|-------|
| **Total Files** | 11 files |
| **Code Files** | 8 JavaScript files |
| **Config Files** | 3 configuration files |
| **Total Lines of Code** | ~700+ lines |
| **API Endpoints** | 5 endpoints |
| **Query Filters** | 3 types (name, reading, finished) |
| **Layer Separation** | 5 layers (clean architecture) |
| **Estimated Setup Time** | 30 minutes |
| **Estimated Implementation Time** | 2-3 hours |

---

## 🎓 Learning Outcomes

Setelah menyelesaikan project ini, Anda akan memahami:

✅ **Clean Architecture Pattern** - Separation of concerns  
✅ **5-Layer Architecture** - Routes, Handler, Services, Models, Utils  
✅ **REST API Principles** - HTTP methods & status codes  
✅ **Input Validation** - Proper error handling  
✅ **Query Parameters** - Filtering & searching  
✅ **Hapi.js Framework** - Routing & middleware  
✅ **Node.js Best Practices** - Code organization  
✅ **ESLint Configuration** - Code quality enforcement  
✅ **API Testing** - Manual & Postman testing  
✅ **Submission Preparation** - ZIP & deployment

---

## 🚀 Quick Start Commands

```bash
# Setup
git clone https://github.com/Adrian463588/BookShelfAPI.git
cd BookShelfAPI
npm install

# Development
npm run start-dev    # Auto-reload server

# Production
npm run start        # Production server

# Code Quality
npm run lint         # Check code style
npm run lint:fix     # Auto-fix issues

# Testing (from another terminal while server is running)
curl http://localhost:9000/books
```

---

## 👨‍💻 Developer

**Adrian Syah Abidin**

- GitHub: [Adrian463588](https://github.com/Adrian463588)
- Repository: [BookShelfAPI](https://github.com/Adrian463588/BookShelfAPI.git)
- Postman Collection: [Testing Workspace](https://www.postman.com/testerteam1230/workspace/testing)

### Features Implemented
- ✅ Clean 5-layer architecture
- ✅ All 7 submission criteria
- ✅ Bonus query filtering
- ✅ ESLint compliant (0 errors)
- ✅ Production-ready error handling
- ✅ Comprehensive documentation

---

## 📄 License

```
MIT License
Copyright (c) 2025 Adrian Syah Abidin

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.
```

---

## 🎉 Ready to Submit?

✅ All requirements checked  
✅ Code quality verified  
✅ API endpoints tested  
✅ Documentation complete  
✅ Submission checklist passed  

**Siap untuk submit ke Dicoding! 🚀**

---

<div align="center">

### BookShelf API

**Built with ❤️ for Dicoding Backend Beginner Class**

**Version**: 1.0.0  
**Status**: Production Ready ✅  
**Last Updated**: December 30, 2025

</div>

