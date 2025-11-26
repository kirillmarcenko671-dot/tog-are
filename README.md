# Cat Facts Application

Микросервисное приложение для управления фактами о кошках с аутентификацией.

## Архитектура

- **Frontend**: React SPA (Vite)
- **API Gateway**: Express.js прокси
- **Auth Service**: Аутентификация и регистрация
- **Facts Service**: Управление фактами о кошках
- **Database**: PostgreSQL

## Локальный запуск (Development)

### Требования
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL (опционально, есть в Docker)

### Быстрый запуск
```bash
# Клонировать репозиторий
git clone <repository-url>
cd cat-facts-app

# Запуск всех сервисов
docker-compose up --build

# Приложение будет доступно по адресам:
# Frontend: http://localhost:5173
# API: http://localhost:3000
