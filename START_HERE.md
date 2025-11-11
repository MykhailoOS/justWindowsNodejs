# 🚀 Начните здесь!

## Быстрый старт (3 команды)

```bash
npm install           # Установить зависимости
npx prisma db push    # Создать базу данных (SQLite)
npm run dev           # Запустить сервер
```

Откройте http://localhost:3000 🎉

---

## База данных

По умолчанию используется **SQLite** (файл `dev.db`) - идеально для начала!

**Хотите PostgreSQL?** См. [QUICK_DATABASE_SETUP.md](./QUICK_DATABASE_SETUP.md)

---

## Первые шаги

1. **Зарегистрируйтесь** на сайте
2. **Откройте Prisma Studio:** `npx prisma studio`
3. **Сделайте себя админом:** Измените `role` на `ADMIN`
4. **Создайте контент** через админ-панель: http://localhost:3000/admin

---

## Документация

📖 **Основное:**
- [README.md](./README.md) - Обзор проекта
- [QUICKSTART.md](./QUICKSTART.md) - Детальная инструкция
- [QUICK_DATABASE_SETUP.md](./QUICK_DATABASE_SETUP.md) - База данных

🛠️ **Разработка:**
- [DEVELOPMENT.md](./DEVELOPMENT.md) - Гайд для разработчиков
- [API.md](./API.md) - Документация API

🚀 **Деплой:**
- [DEPLOYMENT.md](./DEPLOYMENT.md) - Развертывание

💾 **База данных:**
- [DATABASE.md](./DATABASE.md) - Полное руководство по БД
- [README_DATABASE.md](./README_DATABASE.md) - Краткая справка

---

## Полезные команды

```bash
# Разработка
npm run dev              # Запустить dev сервер
npx prisma studio        # Открыть GUI для БД

# База данных
npx prisma db push       # Применить схему
npx prisma generate      # Сгенерировать Prisma Client

# Сборка
npm run build            # Собрать проект
npm run preview          # Превью production
```

---

## Структура проекта

```
justwindows/
├── pages/              # Страницы (Vue файлы)
├── components/         # Компоненты
├── server/api/         # API endpoints
├── prisma/            # База данных
│   └── schema.prisma  # Схема БД
├── locales/           # Переводы (RU/UA/EN/PL)
└── .env               # Настройки (DATABASE_URL)
```

---

## Технологии

- **Frontend:** Nuxt 3, Vue 3, TypeScript, Tailwind CSS
- **Backend:** Node.js, Prisma ORM
- **Database:** SQLite (dev) / PostgreSQL (prod)
- **UI:** shadcn/ui, Radix Vue

---

## Проблемы?

1. **Ошибка с БД?** → См. [DATABASE.md](./DATABASE.md)
2. **Не запускается?** → Проверьте Node.js версию (нужна 20+)
3. **Другая проблема?** → Откройте issue на GitHub

---

## Что дальше?

✅ Настроить базу данных  
✅ Зарегистрироваться  
✅ Сделать себя админом  
⬜ Создать контент  
⬜ Настроить email (SMTP)  
⬜ Деплой на сервер  

---

**Удачи в разработке! 🎉**
