// Editable content store — backed by localStorage, defaults from data.ts
import { useSyncExternalStore } from "react"
import { sites, bots } from "./data"

export type WorksProject = {
  id: string
  title: string
  category: string // "Сайт" | "Бот"
  tag: string
  desc: string
  image: string
  meta: string // year or users count
  link: string
  stack: string[]
  accent: string
}

export type Service = {
  id: string
  n: string
  title: string
  desc: string
  price: string
  points: string[]
  accent: string
}

export type SiteContent = {
  works: WorksProject[]
  services: Service[]
}

// ---- defaults ---------------------------------------------------------
const defaultWorks: WorksProject[] = [
  ...sites.map((s) => ({
    id: s.id,
    title: s.title,
    category: "Сайт",
    tag: s.tag,
    desc: s.desc,
    image: s.image,
    meta: s.year,
    link: s.link,
    stack: s.stack,
    accent: s.accent,
  })),
  ...bots.map((b) => ({
    id: b.id,
    title: b.title,
    category: "Бот",
    tag: b.tag,
    desc: b.desc,
    image: b.image,
    meta: b.users,
    link: b.link,
    stack: b.stack,
    accent: b.accent,
  })),
]

export const defaultServices: Service[] = [
  {
    id: "sv1",
    n: "01",
    title: "САЙТИ",
    desc: "Лендінги, корпоративні, e-commerce, SaaS. Дизайн → Next.js → CMS → SEO. Швидкі навіть на 3G.",
    price: "від 90 000 ₴",
    points: ["Лендінг від 7 днів", "E-com 1200 SKU", "SEO + аналітика"],
    accent: "#FF3B30",
  },
  {
    id: "sv2",
    n: "02",
    title: "БОТИ",
    desc: "Магазини, воронки, квіз-продажі, підтримка, модерація. ЮKassa / Crypto / TON, СДЭК, AmoCRM.",
    price: "від 60 000 ₴",
    points: ["Shop-бот", "Квіз + CRM", "AI-підтримка"],
    accent: "#7A7FFF",
  },
  {
    id: "sv3",
    n: "03",
    title: "CRYPTO",
    desc: "P2P-обмінники, гаманці, Mini App зі Stars, TON/TRON. Ескроу, KYC, адмінка.",
    price: "індивідуально",
    points: ["TON", "TRON", "Stars"],
    accent: "#FF6A00",
  },
  {
    id: "sv4",
    n: "04",
    title: "СКЛАДНЕ",
    desc: "Парсери, автоматизація, міграції, 1С, телефонія, склад. Коли всі кажуть «неможливо».",
    price: "за оцінкою",
    points: ["Без шаблонів", "Код ваш", "Доки + відео"],
    accent: "#FFD166",
  },
]

const STORAGE_KEY = "arizona-production-content-v1"

// ---- persistence -------------------------------------------------------
function load(): SiteContent {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as SiteContent
      if (parsed && Array.isArray(parsed.works) && Array.isArray(parsed.services)) {
        return parsed
      }
    }
  } catch {
    /* ignore */
  }
  return { works: defaultWorks, services: defaultServices }
}

let content: SiteContent = load()
const listeners = new Set<() => void>()

function notify() {
  listeners.forEach((cb) => cb())
}

// Live cross-tab sync: when any tab writes to localStorage,
// every other open tab updates instantly (no manual refresh).
if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key === STORAGE_KEY) {
      content = load()
      notify()
    }
  })
}

export function subscribe(cb: () => void) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content))
  } catch {
    /* ignore */
  }
  notify()
}

export function getContent() {
  return content
}

export function useSiteContent() {
  return useSyncExternalStore(subscribe, getContent)
}

// ---- mutations ---------------------------------------------------------
function mutate(m: (c: SiteContent) => SiteContent) {
  content = m(content)
  persist()
}

export function updateWork(id: string, patch: Partial<SiteContent["works"][number]>) {
  mutate((c) => ({ ...c, works: c.works.map((w) => (w.id === id ? { ...w, ...patch } : w)) }))
}

export function addWork() {
  mutate((c) => ({
    ...c,
    works: [
      ...c.works,
      {
        id: `w${Date.now()}`,
        title: "Новий проєкт",
        category: "Сайт",
        tag: "Категорія",
        desc: "Опис проєкту",
        image: "",
        meta: "2024",
        link: "#",
        stack: ["Stack 1"],
        accent: "#FF6A00",
      },
    ],
  }))
}

export function deleteWork(id: string) {
  mutate((c) => ({ ...c, works: c.works.filter((w) => w.id !== id) }))
}

export function updateService(id: string, patch: Partial<Service>) {
  mutate((c) => ({ ...c, services: c.services.map((s) => (s.id === id ? { ...s, ...patch } : s)) }))
}

export function resetContent() {
  content = { works: defaultWorks, services: defaultServices }
  persist()
}
