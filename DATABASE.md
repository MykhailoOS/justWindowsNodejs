# База данных для JustWindows

## Текущая конфигурация

По умолчанию проект использует **SQLite** для локальной разработки - это самый простой способ начать работу без установки дополнительных сервисов.

## Быстрый старт (SQLite)

SQLite идеально подходит для разработки и тестирования:

```bash
# Уже настроено в .env
DATABASE_URL="file:./dev.db"

# Создать базу данных
npx prisma db push

# Открыть GUI для работы с БД
npx prisma studio
```

Файл базы данных `dev.db` создастся автоматически в корне проекта.

## Переход на PostgreSQL (для продакшена)

### Вариант 1: Локальный PostgreSQL

1. **Установите PostgreSQL:**
   ```bash
   # Ubuntu/Debian
   sudo apt install postgresql postgresql-contrib
   
   # macOS
   brew install postgresql@15
   brew services start postgresql@15
   
   # Windows
   # Скачайте с https://www.postgresql.org/download/windows/
   ```

2. **Создайте базу данных:**
   ```bash
   # Войдите в PostgreSQL
   sudo -u postgres psql
   
   # Создайте пользователя и БД
   CREATE USER justwindows WITH PASSWORD 'your_password';
   CREATE DATABASE justwindows OWNER justwindows;
   
   # Выдайте права
   GRANT ALL PRIVILEGES ON DATABASE justwindows TO justwindows;
   ```

3. **Обновите .env:**
   ```env
   DATABASE_URL="postgresql://justwindows:your_password@localhost:5432/justwindows?schema=public"
   ```

4. **Обновите Prisma schema:**
   ```prisma
   datasource db {
     provider = "postgresql"  // Измените с "sqlite"
     url      = env("DATABASE_URL")
   }
   ```

5. **Примените миграции:**
   ```bash
   npx prisma db push
   # или создайте миграцию
   npx prisma migrate dev --name init
   ```

### Вариант 2: PostgreSQL через Docker

Самый простой способ запустить PostgreSQL локально:

1. **Создайте docker-compose.yml** (или добавьте к существующему):
   ```yaml
   version: '3.8'
   
   services:
     postgres:
       image: postgres:15-alpine
       container_name: justwindows-db
       environment:
         POSTGRES_USER: justwindows
         POSTGRES_PASSWORD: justwindows_dev_password
         POSTGRES_DB: justwindows
       ports:
         - "5432:5432"
       volumes:
         - postgres_data:/var/lib/postgresql/data
       restart: unless-stopped
   
   volumes:
     postgres_data:
   ```

2. **Запустите:**
   ```bash
   docker-compose up -d postgres
   ```

3. **Обновите .env:**
   ```env
   DATABASE_URL="postgresql://justwindows:justwindows_dev_password@localhost:5432/justwindows?schema=public"
   ```

4. **Измените provider в prisma/schema.prisma на "postgresql"**

5. **Примените схему:**
   ```bash
   npx prisma db push
   ```

### Вариант 3: Облачные сервисы PostgreSQL

#### Supabase (Бесплатный план)

1. Зарегистрируйтесь на [supabase.com](https://supabase.com)
2. Создайте новый проект
3. Скопируйте Connection String из Settings → Database
4. Обновите .env:
   ```env
   DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[PROJECT-REF].supabase.co:5432/postgres"
   ```

#### Railway (Бесплатный $5/месяц)

1. Зарегистрируйтесь на [railway.app](https://railway.app)
2. Создайте новый проект
3. Добавьте PostgreSQL service
4. Скопируйте DATABASE_URL из Variables
5. Обновите .env

#### Neon (Бесплатный Serverless Postgres)

1. Зарегистрируйтесь на [neon.tech](https://neon.tech)
2. Создайте новый проект
3. Скопируйте Connection String
4. Обновите .env

#### Render (Бесплатный план)

1. Зарегистрируйтесь на [render.com](https://render.com)
2. Создайте новый PostgreSQL database
3. Скопируйте Internal Database URL
4. Обновите .env

## Сравнение вариантов

| Вариант | Сложность | Стоимость | Скорость | Для чего |
|---------|-----------|-----------|----------|----------|
| **SQLite** | ⭐ Очень просто | Бесплатно | Быстро | Локальная разработка |
| **PostgreSQL локально** | ⭐⭐ Средне | Бесплатно | Очень быстро | Локальная разработка |
| **Docker PostgreSQL** | ⭐⭐ Средне | Бесплатно | Очень быстро | Локальная разработка |
| **Supabase** | ⭐ Просто | Бесплатно | Быстро | Разработка и продакшен |
| **Railway** | ⭐ Просто | $5/мес | Быстро | Продакшен |
| **Neon** | ⭐ Просто | Бесплатно | Средне | Разработка и продакшен |
| **Render** | ⭐ Просто | Бесплатно | Средне | Разработка |

## Миграция данных SQLite → PostgreSQL

Если у вас уже есть данные в SQLite и вы хотите перейти на PostgreSQL:

1. **Экспортируйте данные через Prisma Studio:**
   - Откройте Prisma Studio: `npx prisma studio`
   - Скопируйте важные данные вручную

2. **Или используйте pgloader:**
   ```bash
   # Установите pgloader
   sudo apt install pgloader
   
   # Миграция
   pgloader dev.db postgresql://user:pass@localhost/justwindows
   ```

3. **Или используйте скрипт миграции:**
   ```bash
   # Создайте дамп
   sqlite3 dev.db .dump > dump.sql
   
   # Конвертируйте и загрузите в PostgreSQL
   # (потребуется ручная корректировка синтаксиса)
   ```

## Резервное копирование

### SQLite
```bash
# Простое копирование файла
cp dev.db dev.db.backup

# Или дамп
sqlite3 dev.db .dump > backup.sql
```

### PostgreSQL
```bash
# Дамп базы
pg_dump -U justwindows -d justwindows > backup.sql

# Восстановление
psql -U justwindows -d justwindows < backup.sql
```

## Troubleshooting

### Ошибка "Can't reach database server"

**SQLite:**
- Проверьте, что путь `file:./dev.db` правильный
- Убедитесь, что у вас есть права на запись в директорию

**PostgreSQL:**
- Проверьте, что PostgreSQL запущен: `sudo systemctl status postgresql`
- Проверьте подключение: `psql -h localhost -U justwindows -d justwindows`
- Убедитесь, что порт 5432 открыт: `netstat -tuln | grep 5432`

### Ошибка "Invalid DATABASE_URL"

Проверьте формат:
- SQLite: `file:./dev.db`
- PostgreSQL: `postgresql://user:password@host:5432/database?schema=public`

### Ошибка при миграции

```bash
# Сбросьте базу (УДАЛИТ ВСЕ ДАННЫЕ!)
npx prisma migrate reset

# Или пересоздайте
npx prisma db push --force-reset
```

## Полезные команды

```bash
# Создать/обновить базу по схеме
npx prisma db push

# Создать миграцию
npx prisma migrate dev --name migration_name

# Применить миграции в продакшене
npx prisma migrate deploy

# Открыть Prisma Studio
npx prisma studio

# Сгенерировать Prisma Client
npx prisma generate

# Форматировать schema.prisma
npx prisma format

# Посмотреть статус миграций
npx prisma migrate status
```

## Рекомендации

### Для локальной разработки
✅ **Используйте SQLite** - просто и быстро

### Для командной разработки
✅ **PostgreSQL через Docker** - все в контейнерах, легко синхронизировать

### Для staging/production
✅ **Облачный PostgreSQL** (Supabase, Railway, Neon) - управляемый сервис, резервные копии, масштабирование

## Дополнительная настройка PostgreSQL

### Оптимизация для продакшена

В `prisma/schema.prisma` добавьте:

```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
  
  // Для connection pooling
  relationMode = "prisma"
}

generator client {
  provider = "prisma-client-js"
  
  // Оптимизация для продакшена
  binaryTargets = ["native", "linux-musl-openssl-3.0.x"]
}
```

### Connection Pooling (PgBouncer)

Для высоконагруженных приложений добавьте PgBouncer:

```env
# Прямое подключение для миграций
DATABASE_URL="postgresql://user:pass@host:5432/db"

# Через pooler для приложения
DATABASE_URL_POOLED="postgresql://user:pass@pooler-host:6432/db?pgbouncer=true"
```

## Поддержка

Если возникли проблемы с базой данных:
1. Проверьте [Prisma документацию](https://www.prisma.io/docs)
2. Посмотрите логи: `npx prisma --help`
3. Откройте issue в репозитории проекта

---

**Текущая конфигурация:** SQLite (локальная разработка)  
**Рекомендуется для продакшена:** PostgreSQL (облачный сервис)
