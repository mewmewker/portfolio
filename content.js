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
      technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "React Router", "React Flow", "Zustand", "Tailwind CSS", "Motion", "Framer Motion"]
    },
    {
      title: "Серверная разработка и базы данных",
      description: "Разрабатываю API и серверную логику, проектирую базы данных и добавляю обмен данными в реальном времени.",
      technologies: ["Python", "Node.js", "NestJS", "Express", "SQL", "PostgreSQL", "SQLite", "Prisma", "Drizzle ORM", "Redis", "WebSocket"]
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
      technologies: ["Rust", "Tauri", "React", "JavaScript", "TypeScript"]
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
    },
    {
      title: "Авторизация и единый вход",
      description: "Подключаю вход в приложения и единый аккаунт для нескольких продуктов.",
      technologies: ["ZITADEL", "OpenID Connect", "NextAuth.js", "FxM ID"]
    },
    {
      title: "Сборка и развёртывание",
      description: "Настраиваю сборку, работу с монорепозиториями и публикацию проектов.",
      technologies: ["Git", "pnpm", "Turborepo", "Vite", "esbuild", "Docker", "Docker Compose", "GitHub Pages"]
    }
  ],
  projects: [
    // У каждой работы своя HTML-страница в папке projects.
    {
      title: "Кофейня «Логика»",
      category: "Сайт кофейни",
      preview: "assets/logica/hero.webp",
      page: "projects/logica.html"
    },
    {
      title: "FxM Engine",
      category: "Визуальное проектирование и генерация кода",
      inDevelopment: true,
      preview: "assets/engine/home.webp",
      page: "projects/engine.html"
    },
    {
      title: "DYNORA",
      category: "Команды ИИ-агентов и локальный рантайм",
      inDevelopment: true,
      preview: "assets/dynora/home.webp",
      page: "projects/dynora.html"
    },
    {
      title: "FxM ID",
      category: "Единый аккаунт и вход в продукты",
      inDevelopment: true,
      preview: "assets/fxm-id/registration.webp",
      page: "projects/fxm-id.html"
    },
    {
      title: "FxM Intelligence",
      category: "Сайт линейки ИИ-продуктов",
      inDevelopment: true,
      preview: "assets/fxm-site/home.webp",
      page: "projects/fxm-site.html"
    }
  ]
};
