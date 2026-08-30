import { createContext, useContext, useState, useEffect, ReactNode } from "react"

export type Lang = "ua" | "ru"

const STORAGE_KEY = "arizona-lang"

const dict = {
  ua: {
    nav_services: "Що робимо",
    nav_process: "Процес",
    nav_works: "Кейси",
    nav_contact: "Контакти",
    cta_client: "Стати клієнтом",
    header_status: "Приймаємо проєкти",
    header_write: "Написати",
    hero_badge: "Сайти · Боти · Продукти",
    hero_badge2: "Агенція повного циклу · під ключ",
    hero_title1: "САЙТИ",
    hero_title2: "БОТИ",
    hero_title2accent: "і",
    hero_title3: "ПРОДУКТИ",
    hero_sub: "будь-якої складності — без шаблонів,",
    hero_subaccent: " під ключ.",
    hero_about: "Ми — Arizona Production. Агенція з командою, процесами та відповідальністю. Робимо те, що інші оминають.",
    hero_about_bold: "Arizona Production",
    hero_about_tail: "Агенція з командою, процесами та відповідальністю. Робимо те, що інші оминають.",
    swipe: "Дивитись кейс",
    swipe_hint: "Тягни вправо — гортає до робіт",
    who_label: "Хто ми",
    who_title1: "Не фрілансери.",
    who_title2: "Агенція.",
    who_p1_b: "Договір, дедлайни, прозорі платежі.",
    who_p1: " Команда — дизайнер, фронтенд, бекенд, менеджер — без прокладок. Прямий чат з виконавцями.",
    who_quote: "«З Arizona ми запустили магазин-бота за 5 днів і одразу пішли продажі. Без правок по колу.» — клієнт агенції",
    services_title: "ЩО РОБИМО",
    services_badge: "Під ключ",
    services_order: "Замовити",
    process_title: "ЯК ЦЕ ПРАЦЮЄ",
    process_sub: "Прозоро на кожному кроці — від першого дзвінка до підтримки після запуску.",
    process_1_t: "Розбір",
    process_1_d: "Дзвін чи ТЗ. Фіксуємо задачу, строки, бюджет і що отримаєте в кінці.",
    process_2_t: "Проєкт",
    process_2_d: "Дизайн, сценарій, структура. Погоджуємо до того, як пишемо код.",
    process_3_t: "Запуск",
    process_3_d: "Тестимо, оптимізуємо, викатуємо. Ви отримуєте робочий продукт.",
    process_4_t: "Підтримка",
    process_4_d: "Не зникаємо. Доки, оновлення, розвиток і прямий чат з командою.",
    works_title: "КЕЙСИ",
    works_sub: "вибрані агенцією",
    tab_all: "ВСІ",
    tab_sites: "САЙТИ",
    tab_bots: "БОТИ",
    contact_label: "Контакт",
    contact_1: "ДАВАЙТЕ",
    contact_2: "ЗРОБИМО",
    contact_3: "ПОТУЖНО",
    contact_desc: "Опишіть задачу — відповімо з оцінкою, референсами та планом за 2 години.",
    contact_tg: "Telegram — найшвидше",
    contact_phone_b: "Телефон чи дзвінок",
    contact_hours: "10:00—22:00",
    contact_loc: "Kyiv · Варшава · Remote",
    form_label: "Без анкет і форм",
    form_title1: "Пишіть одразу",
    form_title2: "в Telegram.",
    form_desc: "Один клік — і ви в діалозі з менеджером. Без полів і довгих форм. Просто надішліть повідомлення.",
    form_cta: "Написати в Telegram",
    form_note: "Відповімо за 2 години · Договір · Поетапна оплата",
    footer_tagline: "Digital агенція. Сайти, боти та продукти будь-якої складності. Без шаблонів. З характером і підтримкою.",
    footer_nav: "Навігація",
    footer_agency: "Агенція",
    footer_bottom: "Сайти · Боти · Crypto · Mini Apps — агенція повного циклу",
    footer_ai: "Не пахне ШІ · Зібрано агенцією",
    footer_made: "Зроблено з вогнем в Arizona Production.",
  },
  ru: {
    nav_services: "Что делаем",
    nav_process: "Процесс",
    nav_works: "Кейсы",
    nav_contact: "Контакты",
    cta_client: "Стать клиентом",
    header_status: "Принимаем проекты",
    header_write: "Написать",
    hero_badge: "Сайты · Боты · Продукты",
    hero_badge2: "Агентство полного цикла · под ключ",
    hero_title1: "САЙТЫ",
    hero_title2: "БОТЫ",
    hero_title2accent: "и",
    hero_title3: "ПРОДУКТЫ",
    hero_sub: "любой сложности — без шаблонов,",
    hero_subaccent: " под ключ.",
    hero_about: "Мы — Arizona Production. Агентство с командой, процессами и ответственностью. Делаем то, что другие обходят.",
    hero_about_bold: "Arizona Production",
    hero_about_tail: "Агентство с командой, процессами и ответственностью. Делаем то, что другие обходят.",
    swipe: "Смотреть кейсы",
    swipe_hint: "Тяни вправо — перейдём к работам",
    who_label: "Кто мы",
    who_title1: "Не фрилансеры.",
    who_title2: "Агентство.",
    who_p1_b: "Договор, дедлайны, прозрачные платежи.",
    who_p1: " Команда — дизайнер, фронтенд, бэкенд, менеджер — без прокладок. Прямой чат с исполнителями.",
    who_quote: "«С Arizona мы запустили магазин-бота за 5 дней и сразу пошли продажи. Без правок по кругу.» — клиент агентства",
    services_title: "ЧТО ДЕЛАЕМ",
    services_badge: "Под ключ",
    services_order: "Заказать",
    process_title: "КАК ЭТО РАБОТАЕТ",
    process_sub: "Прозрачно на каждом шагу — от первого звонка до поддержки после запуска.",
    process_1_t: "Разбор",
    process_1_d: "Звонок или ТЗ. Фиксируем задачу, сроки, бюджет и что получите в итоге.",
    process_2_t: "Проект",
    process_2_d: "Дизайн, сценарий, структура. Согласуем до того, как пишем код.",
    process_3_t: "Запуск",
    process_3_d: "Тестируем, оптимизируем, выкатываем. Вы получаете рабочий продукт.",
    process_4_t: "Поддержка",
    process_4_d: "Не исчезаем. Доки, обновления, развитие и прямой чат с командой.",
    works_title: "КЕЙСЫ",
    works_sub: "выбраны агентством",
    tab_all: "ВСЕ",
    tab_sites: "САЙТЫ",
    tab_bots: "БОТЫ",
    contact_label: "Контакт",
    contact_1: "ДАВАЙТЕ",
    contact_2: "СДЕЛАЕМ",
    contact_3: "МОЩНО",
    contact_desc: "Опишите задачу — ответим с оценкой, референсами и планом за 2 часа.",
    contact_tg: "Telegram — быстрее всего",
    contact_phone_b: "Телефон или звонок",
    contact_hours: "10:00—22:00",
    contact_loc: "Киев · Варшава · Удалённо",
    form_label: "Без анкет и форм",
    form_title1: "Пишите сразу",
    form_title2: "в Telegram.",
    form_desc: "Один клик — и вы в диалоге с менеджером. Без полей и длинных форм. Просто отправьте сообщение.",
    form_cta: "Написать в Telegram",
    form_note: "Ответим за 2 часа · Договор · Поэтапная оплата",
    footer_tagline: "Digital-агентство. Сайты, боты и продукты любой сложности. Без шаблонов. С характером и поддержкой.",
    footer_nav: "Навигация",
    footer_agency: "Агентство",
    footer_bottom: "Сайты · Боты · Crypto · Mini Apps — агентство полного цикла",
    footer_ai: "Не пахнет ИИ · Собрано агентством",
    footer_made: "Сделано с огнём в Arizona Production.",
  },
} as const

export type Dict = (typeof dict)["ua"]

const LangContext = createContext<{ lang: Lang; setLang: (l: Lang) => void; t: Dict }>({
  lang: "ua",
  setLang: () => {},
  t: dict.ua,
})

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    return saved === "ru" || saved === "ua" ? saved : "ua"
  })

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, lang)
    document.documentElement.lang = lang === "ua" ? "uk" : "ru"
  }, [lang])

  const setLang = (l: Lang) => setLangState(l)
  const t = dict[lang] as Dict

  return <LangContext.Provider value={{ lang, setLang, t }}>{children}</LangContext.Provider>
}

export function useLang() {
  return useContext(LangContext)
}
