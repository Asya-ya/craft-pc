# CraftPC

Сайт компьютерных сборок CraftPC.

## Локальный запуск

Установите зависимости:

```bash
npm install
```

Создайте первую миграцию из схемы Drizzle:

```bash
npm run db:migration:create -- --name=init
```

Запустите сервер разработки:

```bash
npm run dev
```

Перед запуском Next.js команда автоматически применит все ещё не выполненные
миграции к локальной SQLite-базе. Сайт будет доступен по адресу
[http://localhost:3000](http://localhost:3000).

Локальная база создаётся в `data/craftpc.sqlite` и не попадает в Git.

После изменений в `src/db/schema.ts` создавайте следующую миграцию с новым
понятным именем, а затем применяйте её:

```bash
npm run db:migration:create -- --name=add-product-fields
npm run dev
```

`npm run db:migrate` остаётся доступной, если нужно применить миграции отдельно
от запуска сайта.

Для просмотра и редактирования данных через интерфейс Drizzle Studio:

```bash
npm run db:studio
```

## Стек

- Next.js
- TypeScript
- Tailwind CSS
- shadcn/ui
- SQLite
- Drizzle ORM

## Подключение GitHub

Создайте на GitHub пустой репозиторий без README и `.gitignore`, затем выполните:

```bash
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

Замените `USERNAME` и `REPOSITORY` на имя аккаунта и репозитория.
