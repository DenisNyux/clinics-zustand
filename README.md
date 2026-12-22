# clinics-schedule-zustand

Пет-проект: поиск медицинских учреждений на Next.js 16 + Zustand. Используется для сравнения Zustand с Redux.

## Возможности

- Страница поиска со списком учреждений
- Фильтры: тип, район, метро
- Страница детальной информации по каждому учреждению
- Синхронизация URL и фильтра по типу
- Бэкенд на Express и SQLite

## Стек

- Next.js 16 (App Router)
- React 19
- TypeScript
- Zustand (управление состоянием)
- CSS Modules
- Express + SQLite (node:sqlite)

## Запуск

Требуется Node.js 24 и Yarn.

```bash
yarn install
yarn dev
```

`yarn dev` запускает одновременно Next.js (`http://localhost:3000`) и API (`http://localhost:3001`) через `concurrently`.

### Скрипты

- `yarn dev` — Next.js + API
- `yarn build` — production-сборка
- `yarn start` — запуск production-сервера
- `yarn lint` — ESLint
- `yarn test` — HTTP-тесты API на временной базе SQLite в памяти

## API и база данных

Для запуска только бэкенда с SQLite из корня проекта нужен Docker Compose.

```bash
docker compose up --build
```

В этом режиме фронт запускается отдельно командой `yarn next dev`. Команда `yarn dev` уже запускает свой API на том же порту.

SQLite встроена в процесс API. При первом запуске сервер импортирует `server/json/*.json` одной транзакцией. Последующие запуски читают готовую базу. В Docker файл хранится в томе `clinics`, при локальном запуске — в `server/clinics.sqlite`.

- Базовый URL: `http://localhost:3001/api`
- Эндпоинты: `GET /institutions`, `GET /institutions/:id`, `GET /subway_stations`, `GET /types`, `GET /districts`
- Фильтры списка объединяются в SQL через AND. Для `type`, `district` и `subway` передавайте положительные целые ID. Параметр `search` ищет подстроку в названии без учёта регистра, до 200 символов.
- Пример запроса — `GET /api/institutions?type=39&district=107&subway=570&search=филиал`.
- Формат ответа — `{ code, data, errors }`. Неверные, неизвестные и повторяющиеся параметры списка дают 400, отсутствующее учреждение — 404, внутренняя ошибка — 500.

### Хранение и диагностика

При первом запуске с предыдущей версией БД сервер переносит данные из `records` в отдельные таблицы учреждений, типов, районов и станций. Миграция выполняется в одной транзакции. Связи учреждений со станциями хранятся в `institution_stations`. Для фильтров по внешним ключам созданы индексы.

`GET /api/health` проверяет чтение таблицы учреждений без искусственной задержки. При успехе возвращает 200, при ошибке БД — 503. Docker Compose проверяет этот адрес каждые 30 секунд. Статус виден в `docker compose ps`.

Сервер пишет в stdout метод, путь без параметров поиска, HTTP-статус и время ответа. Для просмотра в Docker используйте `docker compose logs -f api`.

## Архитектура (Feature-Sliced Design)

Слои в `src/`:

- `app/` — только роутинг Next.js (`layout.tsx`, сегменты маршрутов)
- `views/` — полностраничные композиции (FSD-слой `pages`; переименован, потому что Next.js сканирует `src/pages/` для Pages Router)
- `widgets/` — крупные самодостаточные UI-блоки (хедер, форма фильтров, список учреждений, страница клиники)
- `features/` — реализации продуктовых фич (filter-subway, filter-type, filter-district, search-institutions, find-institutions, institution-card)
- `entities/` — бизнес-сущности + глобальный Zustand-стор (institution, subway-station, institution-type, district, store)
- `shared/` — переиспользуемые блоки (примитив select, слой запросов)

## Поток данных

```
Серверный fetch → пропсы → инициализация Zustand → рендер UI
Изменение фильтра на клиенте → запрос API → обновление Zustand → рендер UI
```

- Первоначальная загрузка учреждений и словарей идёт серверно в `app/layout.tsx` (читает URL через `headers()`, чтобы засеять фильтр типа из slug-а)
- Провайдер гидратирует стор серверными данными один раз на запрос
- Все обновления фильтров идут через Zustand-стор (без локального form-state в компонентах)
- Кнопка «Найти» коммитит pending-фильтры → `applied*` → запускает запрос + push в URL

## Zustand-стор

Расположен в `src/entities/store/`. Состояние фильтров разделено на:

- pending: `search`, `subway`, `type`, `district` — выбор пользователя в форме
- applied: `appliedSearch`, `appliedSubway`, `appliedType`, `appliedDistrict` — коммитятся по «Найти», управляют хедером, URL и запросом
- словари + результаты: `*Options`, `institutions`

Next.js + Zustand  заведены по доке https://zustand.docs.pmnd.rs/learn/guides/nextjs
