# Hexagonal & Clean Architecture Learning Project

A hands-on implementation of **Hexagonal (Ports & Adapters)**, **Onion**, and **Clean Architecture** principles using **Node.js** and **TypeScript**. 

This project serves as a learning sandbox to master the decoupling of business logic from infrastructure concerns and external dependencies.

---

## 🏛 Architecture Overview

This project follows the **Dependency Rule**: Dependencies only point inwards. The **Core** is the center and remains independent of any external frameworks or tools.

### 1. Core (The Domain)
The heart of the application.
- **Entities**: Enforces business rules (e.g., `user.entity.ts`).
- **Services (Use Cases)**: Orchestrates the application flow (e.g., `create-user.service.ts`).
- **Ports**: Interfaces that define the "contracts" (e.g., `user-repository.ports.ts`).

### 2. Infrastructure (Adapters)
The "plugs" that connect the core to the outside world.
- **Database**: Implementations of the ports using **MySQL** or **In-Memory** arrays.
- **HTTP**: Controllers that handle incoming web requests.

---

## 📂 Project Structure

```text
.
├── config.ts                 # Application configuration
├── index.ts                  # Entry point & Dependency Injection
├── core/                     # Inner Circle (Business Logic)
│   ├── entities/             # Business Rules & Entity Errors
│   ├── services/             # Use Cases
│   └── ports/                # Interfaces (Driving & Driven)
└── infrastructure/           # Outer Circle (Details)
    ├── mysql-user-repository.adapter.ts
    ├── in-memory-user-repositroy.adapter.ts
    └── create-user.controller.adapter.ts