// Arizona Production — demo portfolio data — UKR
export type SiteProject = {
  id: string
  title: string
  category: "Сайт"
  tag: string
  desc: string
  image: string
  year: string
  link: string
  stack: string[]
  accent: string
}

export type BotProject = {
  id: string
  title: string
  category: "Бот"
  tag: string
  desc: string
  image: string
  users: string
  link: string
  stack: string[]
  accent: string
}

export const sites: SiteProject[] = [
  {
    id: "s1",
    category: "Сайт",
    title: "Aurora — Private Bank",
    tag: "Fintech · Лендінг + кабінет",
    desc: "Преміум лендінг для private banking. Темний, важкий, зі склом і золотим акцентом. Конверсія +43%.",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=900&q=80",
    year: "2024",
    link: "#",
    stack: ["Next.js", "Framer", "WebGL"],
    accent: "#FF3B30",
  },
  {
    id: "s2",
    category: "Сайт",
    title: "Forma — Меблевий e-com",
    tag: "E-commerce · 1200 SKU",
    desc: "Каталог без болю: фільтри літають, кошик — шовк. Оплата, доставка, CRM.",
    image: "https://images.unsplash.com/photo-1618221469555-7f3ad97540d6?w=900&q=80",
    year: "2024",
    link: "#",
    stack: ["React", "Shopify API", "Algolia"],
    accent: "#FF6A00",
  },
  {
    id: "s3",
    category: "Сайт",
    title: "Neon — Крипто-біржа",
    tag: "Crypto · Web App",
    desc: "Термінал, P2P, графіки TradingView, KYC і холодні гаманці. Тримає 10k онлайн.",
    image: "https://images.unsplash.com/photo-1639322537224-f0123456789?w=900&q=80",
    year: "2024",
    link: "#",
    stack: ["Next.js", "WebSockets", "Redis"],
    accent: "#FF3B30",
  },
  {
    id: "s4",
    category: "Сайт",
    title: "Loom — Архітектори",
    tag: "Портфоліо · Editorial",
    desc: "Сайт як журнал. Величезна типографіка, сітка 12 колонок, кожен кейс — розворот.",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&q=80",
    year: "2023",
    link: "#",
    stack: ["Astro", "GSAP", "CMS"],
    accent: "#0A0A0B",
  },
  {
    id: "s5",
    category: "Сайт",
    title: "Casa — Девелопер",
    tag: "Корпоративний · 3 мови",
    desc: "Карта обʼєктів, 3D тури, заявки падають одразу в Bitrix.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80",
    year: "2023",
    link: "#",
    stack: ["Next.js", "Mapbox", "Bitrix24"],
    accent: "#FF8A00",
  },
  {
    id: "s6",
    category: "Сайт",
    title: "Pulse — Медтех стартап",
    tag: "SaaS · Лендінг + доки",
    desc: "Світлий, довірчий, з дозованим червоним. Інвестори зрозуміли за 8 секунд.",
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=80",
    year: "2024",
    link: "#",
    stack: ["Webflow", "Figma", "SEO"],
    accent: "#FF3B30",
  },
]

export const bots: BotProject[] = [
  {
    id: "b1",
    category: "Бот",
    title: "@arizona_shop_bot — Магазин у Telegram",
    tag: "Shop · Оплата + доставка",
    desc: "Каталог, кошик, еквайринг, СДЭК, сповіщення. 4.2k замовлень/міс без сайту.",
    image: "https://images.unsplash.com/photo-1611606063065-ee7946f0787a?w=900&q=80",
    users: "12.4k юзерів",
    link: "#",
    stack: ["Telegraf", "Postgres", "Yookassa"],
    accent: "#FF6A00",
  },
  {
    id: "b2",
    category: "Бот",
    title: "@crypto_p2p_bot — P2P обмінник",
    tag: "Crypto · Escrow + KYC",
    desc: "Ескроу, курс з Binance, чеки, адмінка з курсами та спредом.",
    image: "https://images.unsplash.com/photo-1640340434855-6084ec1b1ff8?w=900&q=80",
    users: "8.1k юзерів",
    link: "#",
    stack: ["Node.js", "WebApp", "TRON"],
    accent: "#FF3B30",
  },
  {
    id: "b3",
    category: "Бот",
    title: "@lead_hunter_bot — Лід-бот забудовника",
    tag: "Квіз · CRM",
    desc: "Квіз на 5 кроків, підбір квартири, запис на показ і одразу в AmoCRM.",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=900&q=80",
    users: "3.7k лідів",
    link: "#",
    stack: ["Gram.js", "AmoCRM", "Bitrix"],
    accent: "#0A0A0B",
  },
  {
    id: "b4",
    category: "Бот",
    title: "@support_ai_bot — Підтримка з ШІ",
    tag: "AI · База знань",
    desc: "Відповідає за доками, переводить на оператора, тікети в Notion.",
    image: "https://images.unsplash.com/photo-1531482615713-2afd690979bc?w=900&q=80",
    users: "5.3k діалогів",
    link: "#",
    stack: ["GPT-4o", "Pinecone", "Telegraf"],
    accent: "#FF8A00",
  },
  {
    id: "b5",
    category: "Бот",
    title: "@mini_casino_bot — Mini App казино",
    tag: "Mini App · Web3",
    desc: "Telegram Mini App з рулеткою, платежами Stars та рефералкою.",
    image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=900&q=80",
    users: "9.8k гравців",
    link: "#",
    stack: ["TMA", "React", "TON"],
    accent: "#FF3B30",
  },
  {
    id: "b6",
    category: "Бот",
    title: "@content_factory_bot — Автопостинг",
    tag: "Автоматизація",
    desc: "Парсить канали, рерайтить, постить за розкладом, збирає стату.",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&q=80",
    users: "22 канали",
    link: "#",
    stack: ["Python", "GPT", "Cron"],
    accent: "#FF6A00",
  },
]
