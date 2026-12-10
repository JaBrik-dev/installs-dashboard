# Installs Dashboard — админ-панель

Панель администратора сервиса по продаже инсталлов приложений. Через неё команда управляет пользователями, тарифами, заказами, новостями, акциями, контактами поддержки и мастер-кошельком, а также смотрит статистику продаж.

Клиентский кабинет этого же сервиса — отдельный проект [`installs`](../installs).

Основа — шаблон [CoreUI Free React Admin Template (CRA)](https://github.com/coreui/coreui-free-react-admin-template-cra) v5 (лицензия MIT, см. [LICENSE](LICENSE)).

## Разделы

| Раздел | Маршрут | Уровень доступа | Что делает |
| --- | --- | --- | --- |
| Dashboard | `/dashboard` | 1 | Статистика заказов по месяцам за год и по тарифам |
| Tariffs | `/tariffs` | 2 | Создание, редактирование и удаление тарифов |
| Orders | `/orders` | 2 | История заказов: запуск, остановка, отмена, замена файла |
| News | `/news` | 2 | Публикация, редактирование и удаление новостей |
| Promotions | `/promotions` | 2 | Управление акциями |
| Contacts | `/contacts` | 2 (в меню — 3) | Контакты поддержки и правила использования |
| Users | `/users` | 3 | Пользователи (баланс, пароль, удаление) и администраторы (добавление, роли, пароли) |
| Settings | `/master-wallet` | 3 | Адреса мастер-кошелька для приёма платежей |

### Роли и доступ

Роли администраторов описаны в `src/config/roles.config.js`: `admin` (Администратор), `moderator` (Модератор), `publisher` (Паблишер).

После входа (`/post/adminAuthorization`) бэкенд возвращает числовой `role`, он сохраняется как `roleValue`. Пункт меню и маршрут доступны, если `roleValue >= permissionNum` — фильтрация происходит в `src/components/AppSidebarNav.js` и `src/components/AppContent.js`. Уровни задаются полем `permissionNum` в `src/_nav.js` и `src/routes.js`.

Авторизация — JWT: access и refresh токены хранятся в `localStorage`; при `401 Access token has expired` токен обновляется через `/get/newToken`.

## Стек

- React 18, Create React App (`react-scripts` 5)
- CoreUI 5 (`@coreui/react`, `@coreui/icons`), Chart.js (`@coreui/react-chartjs`)
- Redux Toolkit + React Redux
- React Router 6 (`HashRouter`)
- Formik + Yup, Axios, SCSS, `react-hot-toast`

## Быстрый старт

Нужны Node.js и npm.

```powershell
npm install
```

```powershell
npm start
```

Порт dev-сервера задаётся переменной `PORT` в файле `.env`.

## Скрипты

| Команда | Описание |
| --- | --- |
| `npm start` | Dev-сервер с hot reload |
| `npm run build` | Production-сборка в папку `build/` |
| `npm test` | Тесты в watch-режиме |
| `npm run test:cov` | Тесты с отчётом о покрытии |
| `npm run lint` | ESLint по `src/` |

## Конфигурация

| Файл | Назначение |
| --- | --- |
| `src/config/api.config.js` | Базовый URL API админки (`_apiUrl`), интерсепторы авторизации и обновления токена |
| `src/config/roles.config.js` | Список ролей администраторов |
| `src/_nav.js` | Пункты бокового меню и их `permissionNum` |
| `src/routes.js` | Маршруты и их `permissionNum` |
| `.env` | Переменные окружения CRA (`PORT`, `CHOKIDAR_USEPOLLING`) |

Все запросы к API собраны в `src/services/InstallsAdminService.js`.

## Структура

```
src/
├── views/
│   ├── dashboard/      # статистика
│   ├── users/ tariffs/ orders/ news/ promotions/ contacts/ masterWallet/
│   ├── pages/          # login, register, 404, 500
│   └── base/ buttons/ forms/ icons/ notifications/ charts/ widgets/ theme/   # демо-страницы шаблона CoreUI
├── components/         # layout CoreUI + модальные формы (тарифы, новости, акции, админы, баланс, пароль, файл)
├── config/             # API и роли
├── redux/              # store и слайсы (auth, users, admins, orders, tariffs, news, promotions, contacts, theme)
├── services/           # InstallsAdminService
├── utils/
├── layout/             # DefaultLayout
├── _nav.js             # меню
└── routes.js           # маршруты
```

Демо-страницы CoreUI (`Theme`, `Components`, `Charts`, `Icons`, `Notifications`, `Widgets`, `Pages`, `Docs`) остались от шаблона и не относятся к функциональности сервиса.

## Деплой

`"homepage": "."` и `HashRouter` позволяют залить содержимое `build/` в любую папку на сервере как статику без настройки rewrite-правил.

```powershell
npm run build
```
