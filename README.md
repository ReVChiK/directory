# 🚀 Fullstack Project Directory

> **React + Node.js + MySQL** — полное руководство по настройке и подключению frontend к backend

---

## 📋 Содержание

- [Требования](#-требования)
- [Настройка базы данных (MySQL)](#-базы-данных)
- [Настройка Backend](#-настройка-backend)
- [Настройка Frontend](#-настройка-frontend)
- [Запуск проекта](#-запуск-проекта)

---

## ✅ Требования

Перед началом убедитесь, что у вас установлены:

| Компонент    | Версия | Ссылка                              |
| ------------ | ------ | ----------------------------------- |
| **Node.js**  | v18+   | [nodejs.org](https://nodejs.org/)   |
| **MySQL**    | v8.0+  | [mysql.com](https://www.mysql.com/) |
| **npm/yarn** | v9+    | Встроен в Node.js                   |

---

## 🗄️ Настройка базы данных (MySQL)

```
-- Создание БД
CREATE DATABASE IF NOT EXISTS your_database_name

-- Выбор БД
USE your_database_name;

-- Создание таблицы
CREATE TABLE IF NOT EXISTS your_table_name(
	id INT NOT NULL AUTO_INCREMENT,
    name VARCHAR(50) NOT NULL,
    surname VARCHAR(50) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    avatar_url VARCHAR(500) DEFAULT NULL,
    city VARCHAR(100) DEFAULT NULL,
    birthday DATE DEFAULT NULL,
    post VARCHAR(255) DEFAULT NULL,
    activity VARCHAR(255) DEFAULT NULL,
    description TEXT DEFAULT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP(),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
);
```

---

## 🔧 Настройка Backend

### 1. Ссылка на API

https://github.com/ReVChiK/directory-api

### 2. Установка зависимостей

```bash
cd directory-api
npm install
```

### 2. Создание файла `.env`

Создайте файл `directory-api/.env` и добавьте:

```env
# Конфигурация MYSQL
DB_USER=root
DB_HOST=localhost
DB_NAME=your_database_name
DB_TABLE_NAME=your_table_name
DB_PASSWORD=your_password
DB_PORT=your_database_port

# Конфигурация сервера
SERVER_HOST=localhost
SERVER_PORT=8080
```

---

## ⚛️ Настройка Frontend

### 1. Создание React приложения

```bash
cd directory
npm install
```

### 2. Создание файла `.env`

Создайте файл `directory/.env` и добавьте:

```env
VITE_SERVER_HOST='localhost'
VITE_SERVER_PORT=8080
```

---

## 🏃 Запуск проекта

**Terminal 1 (Backend):**

```bash
cd directory-api
npm run server
```

**Terminal 2 (Frontend):**

```bash
cd directory
npm run dev
```

---
