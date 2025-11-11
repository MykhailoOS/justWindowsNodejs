# ⚡ Быстрая настройка базы данных

## Вариант 1: SQLite (Рекомендуется для начала) ✨

**Самый простой способ - уже настроено!**

```bash
# Просто запустите
npm install
npx prisma db push
npm run dev
```

Готово! База данных создана в файле `dev.db`.

---

## Вариант 2: PostgreSQL через Docker 🐳

Если вам нужна "настоящая" база данных:

```bash
# 1. Запустите PostgreSQL
docker run --name justwindows-db \
  -e POSTGRES_USER=justwindows \
  -e POSTGRES_PASSWORD=justwindows \
  -e POSTGRES_DB=justwindows \
  -p 5432:5432 \
  -d postgres:15-alpine

# 2. Обновите .env
DATABASE_URL="postgresql://justwindows:justwindows@localhost:5432/justwindows"

# 3. Измените в prisma/schema.prisma
#    provider = "sqlite"  →  provider = "postgresql"

# 4. Создайте базу
npx prisma db push

# 5. Запустите проект
npm run dev
```

---

## Вариант 3: Облачный PostgreSQL ☁️

### Supabase (Бесплатно)

```bash
# 1. Зарегистрируйтесь на supabase.com
# 2. Создайте проект
# 3. Скопируйте Connection String в .env:
DATABASE_URL="postgresql://postgres:[PASSWORD]@db.[PROJECT].supabase.co:5432/postgres"

# 4. Измените provider на "postgresql"
# 5. Запустите
npx prisma db push
npm run dev
```

---

## Что выбрать?

- 🚀 **Начинаете разработку?** → SQLite (уже настроено!)
- 👥 **Работа в команде?** → PostgreSQL через Docker
- 🌍 **Деплой в продакшен?** → Облачный PostgreSQL

---

## Полезные команды

```bash
# Открыть GUI для работы с БД
npx prisma studio

# Пересоздать базу (УДАЛИТ данные!)
npx prisma db push --force-reset

# Посмотреть схему
npx prisma format
```

---

**Подробнее:** См. [DATABASE.md](./DATABASE.md)
