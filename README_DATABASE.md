# База данных - Краткая справка

## Быстрый старт

Проект настроен на использование **SQLite** для локальной разработки. Это самый простой вариант - не требует установки дополнительных сервисов.

### Запуск

```bash
# 1. Установите зависимости
npm install

# 2. Создайте базу данных
npx prisma db push

# 3. Откройте GUI для работы с БД
npx prisma studio
```

Готово! База данных создана в файле `dev.db`.

## Для продакшена - PostgreSQL

### Вариант 1: Docker (рекомендуется для разработки)

```bash
# Запустите PostgreSQL
docker run --name justwindows-postgres \
  -e POSTGRES_USER=justwindows \
  -e POSTGRES_PASSWORD=justwindows \
  -e POSTGRES_DB=justwindows \
  -p 5432:5432 \
  -d postgres:15-alpine

# Обновите .env
DATABASE_URL="postgresql://justwindows:justwindows@localhost:5432/justwindows"

# Измените provider в prisma/schema.prisma
datasource db {
  provider = "postgresql"  // было "sqlite"
  url      = env("DATABASE_URL")
}

# Создайте базу
npx prisma db push
```

### Вариант 2: Облачный PostgreSQL (для продакшена)

**Supabase** (бесплатно):
1. Зарегистрируйтесь на [supabase.com](https://supabase.com)
2. Создайте проект
3. Скопируйте Connection String
4. Добавьте в .env

**Railway** (от $5/мес):
1. Зарегистрируйтесь на [railway.app](https://railway.app)
2. Добавьте PostgreSQL service
3. Скопируйте DATABASE_URL

**Neon** (бесплатно, serverless):
1. Зарегистрируйтесь на [neon.tech](https://neon.tech)
2. Создайте проект
3. Скопируйте Connection String

## Полная документация

См. [DATABASE.md](./DATABASE.md) для подробных инструкций по:
- Миграции с SQLite на PostgreSQL
- Настройке разных окружений
- Резервному копированию
- Troubleshooting

## Сравнение

| База данных | Когда использовать |
|-------------|-------------------|
| **SQLite** | Локальная разработка, прототипы |
| **PostgreSQL (Docker)** | Командная разработка |
| **PostgreSQL (облако)** | Production, staging |

## Быстрые команды

```bash
# Создать/обновить базу
npx prisma db push

# Открыть GUI
npx prisma studio

# Создать миграцию
npx prisma migrate dev

# Применить миграции
npx prisma migrate deploy
```

---

**По умолчанию:** SQLite  
**Для production:** PostgreSQL  
**См. также:** [DATABASE.md](./DATABASE.md) | [SETUP.md](./SETUP.md)
