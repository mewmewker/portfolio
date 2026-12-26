// Заполните данные внутри кавычек. Пустые поля автоматически скрываются.
const profile = {
  firstName: "Леонид",
  lastName: "Черник",
  legalName: "ИП Черник Леонид Денисович",
  role: "Full-stack разработчик",
  status: "",
  telegram: "@fxm_founder", // имя пользователя или ссылка t.me
  phone: "+79939636234",
  email: "",
  skills: [
    {
      title: "Веб-разработка",
      description: "Создаю сайты и веб-приложения под задачу, от интерфейса до серверной логики и баз данных.",
      technologies: ["JavaScript", "TypeScript", "Python", "SQL", "PostgreSQL", "Git", "Docker"]
    },
    {
      title: "3D для веба",
      description: "Создаю 3D-модели, интегрирую их в сайты и добавляю интерактивную анимацию.",
      technologies: ["Three.js", "WebGL", "JavaScript"]
    },
    {
      title: "Игры для Roblox",
      description: "Разрабатываю игры целиком, от игровых механик и интерфейса до готовой игры.",
      technologies: ["Roblox Studio", "Luau"]
    },
    {
      title: "Десктопные и мобильные приложения",
      description: "Разрабатываю приложения для компьютеров и смартфонов.",
      technologies: ["Rust", "JavaScript", "TypeScript"]
    },
    {
      title: "Внедрение ИИ и автоматизация",
      description: "Встраиваю ИИ в рабочие инструменты бизнеса и автоматизирую рутинные процессы, например обработку заявок и документов.",
      technologies: ["Python", "API ИИ-моделей", "Вебхуки"]
    },
    {
      title: "Telegram-боты",
      description: "Разрабатываю ботов для приёма заявок, ответов на вопросы и уведомлений. Подключаю их к CRM и другим сервисам.",
      technologies: ["Python", "Telegram Bot API", "Вебхуки"]
    }
  ],
  projects: [
    // У каждой работы своя HTML-страница в папке projects.
    {
      title: "Кофейня «Логика»",
      category: "Сайт кофейни",
      page: "projects/logica.html"
    },
    {
      title: "FxM Engine",
      category: "Визуальное проектирование и генерация кода",
      inDevelopment: true,
      page: "projects/engine.html"
    },
    {
      title: "DYNORA",
      category: "Команды ИИ-агентов и локальный рантайм",
      inDevelopment: true,
      page: "projects/dynora.html"
    },
    {
      title: "FxM ID",
      category: "Единый аккаунт и вход в продукты",
      inDevelopment: true,
      page: "projects/fxm-id.html"
    },
    {
      title: "FxM Intelligence",
      category: "Сайт линейки ИИ-продуктов",
      inDevelopment: true,
      page: "projects/fxm-site.html"
    }
  ]
};
