export interface Service {
  id: string;
  title: string;
  benefit: string;
  items: string[];
}

export const SERVICES: Service[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    benefit: "Быстрые адаптивные интерфейсы, которыми удобно пользоваться.",
    items: [
      "Разработка интерфейсов",
      "React и Next.js",
      "Адаптивная вёрстка",
      "Интеграция API",
      "Оптимизация производительности",
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    benefit: "Надёжная серверная логика и понятный API для вашего продукта.",
    items: [
      "Node.js и NestJS",
      "Разработка REST API",
      "Авторизация и аутентификация",
      "Серверная бизнес-логика",
      "Интеграции сторонних сервисов",
    ],
  },
  {
    id: "fullstack",
    title: "Fullstack Development",
    benefit: "Один исполнитель на весь цикл: от архитектуры до запуска.",
    items: [
      "Разработка приложений под ключ",
      "Проектирование архитектуры",
      "Интеграция frontend и backend",
      "Личные кабинеты и панели управления",
    ],
  },
  {
    id: "data-infra",
    title: "Database & Infrastructure",
    benefit: "Данные хранятся аккуратно, а проект стабильно работает на сервере.",
    items: [
      "PostgreSQL",
      "Prisma ORM",
      "Работа с данными",
      "Docker",
      "Деплой и настройка окружения",
    ],
  },
];
