import { useEffect, useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import { ArrowRight, ArrowUpRight, Sparkles, Zap, Globe, Bot, Coins, Layers, Check, MapPin, Phone, Send, MessageCircle, Award, Quote, Wrench, Rocket, Handshake } from "lucide-react"
import { LiquidGlassProvider, LiquidGlass } from "@mael-667/liquid-glass-react"
import { useSiteContent } from "./lib/store"
import { LangProvider, useLang, Lang } from "./lib/i18n"
import Admin from "./Admin"

const serviceIcons = [Globe, Bot, Coins, Layers]

function LangSwitcher() {
  const { lang, setLang } = useLang()
  const opts: { id: Lang; label: string }[] = [
    { id: "ua", label: "UA" },
    { id: "ru", label: "RU" },
  ]
  return (
    <div className="flex items-center p-1 rounded-full bg-white/70 border border-[#16100A]/10 backdrop-blur-xl h-10">
      {opts.map((o) => (
        <button
          key={o.id}
          onClick={() => setLang(o.id)}
          className={`h-8 px-3 rounded-full mono text-[11px] font-black tracking-[0.04em] transition-all ${
            lang === o.id ? "bg-[#16100A] text-[#F6F1E9]" : "text-[#16100A]/50 hover:text-[#16100A]"
          }`}
        >
          {o.label}
        </button>
      ))}
    </div>
  )
}

function CaseSwipe() {
  const trackRef = useRef<HTMLDivElement>(null)
  const [p, setP] = useState(0)
  const [w, setW] = useState(320)
  const [dragging, setDragging] = useState(false)
  const firing = useRef(false)
  const { t } = useLang()

  useEffect(() => {
    const measure = () => {
      if (trackRef.current) setW(trackRef.current.offsetWidth)
    }
    measure()
    window.addEventListener("resize", measure)
    return () => window.removeEventListener("resize", measure)
  }, [])

  const scrollToCases = () => document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })

  const valueFrom = (clientX: number) => {
    const el = trackRef.current
    if (!el) return 0
    const r = el.getBoundingClientRect()
    return Math.min(1, Math.max(0, (clientX - r.left) / r.width))
  }

  const onDown = (e: React.PointerEvent) => {
    setDragging(true)
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
    setP(valueFrom(e.clientX))
  }

  const onMove = (e: React.PointerEvent) => {
    if (dragging) setP(valueFrom(e.clientX))
  }

  const onUp = () => {
    setDragging(false)
    if (p >= 0.92 && !firing.current) {
      firing.current = true
      scrollToCases()
      setTimeout(() => {
        setP(0)
        firing.current = false
      }, 800)
    }
  }

  const H = 68
  const knobLeft = Math.min(p * (w - H), w - H)
  const fillW = Math.min(knobLeft + H, w)

  return (
    <div className="w-full">
      <div
        ref={trackRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className={`relative h-[68px] rounded-full bg-white border border-[#16100A]/15 overflow-hidden select-none touch-none cursor-grab ${dragging ? "cursor-grabbing" : ""}`}
      >
        <span className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: fillW }}>
          <span className="absolute inset-y-0 left-0 flex items-center justify-center gap-2 text-white mono text-[16px] font-black tracking-[0.02em]" style={{ width: w, background: "linear-gradient(90deg, #FF3B30, #FF6A00)" }}>
            {t.swipe} <ArrowRight size={18} />
          </span>
        </span>
        <span className="absolute inset-0 flex items-center justify-center gap-2 text-[#16100A] mono text-[16px] font-black tracking-[0.02em] pointer-events-none">
          {t.swipe} <ArrowRight size={18} />
        </span>
        <motion.span
          className="absolute top-0 h-full w-[68px] grid place-items-center text-[#F6F1E9] bg-[#16100A]"
          style={{ left: knobLeft }}
          animate={dragging || p > 0.02 ? { x: 0 } : { x: [0, -12, 6, 0] }}
          transition={dragging || p > 0.02 ? { duration: 0.2 } : { duration: 0.7, repeat: Infinity, repeatDelay: 3, ease: "easeOut" }}
        >
          <ArrowRight size={22} />
        </motion.span>
      </div>
      <p className="mt-3 text-center mono text-[11px] font-bold tracking-[0.10em] uppercase text-[#16100A]/40">{t.swipe_hint}</p>
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="mono text-[12px] font-black tracking-[0.14em] uppercase text-[#16100A]/40 flex items-center gap-3">
      <span className="w-1 h-3 bg-[#FF3B30] rounded-full" /> {children}
    </p>
  )
}

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return hash
}

export default function App() {
  return (
    <LangProvider>
      <LiquidGlassProvider>
        <AppInner />
      </LiquidGlassProvider>
    </LangProvider>
  )
}

function AppInner() {
  const hash = useHash()
  const [tab, setTab] = useState<"all" | "sites" | "bots">("all")
  const [mobileOpen, setMobileOpen] = useState(false)
  const reduce = useReducedMotion()
  const content = useSiteContent()
  const { t } = useLang()

  if (hash.startsWith("#/admin")) return <Admin />

  const nav = [
    { id: "services", label: t.nav_services },
    { id: "process", label: t.nav_process },
    { id: "portfolio", label: t.nav_works },
    { id: "contact", label: t.nav_contact },
  ]

  const steps = [
    { n: "01", t: t.process_1_t, d: t.process_1_d, icon: MessageCircle },
    { n: "02", t: t.process_2_t, d: t.process_2_d, icon: Wrench },
    { n: "03", t: t.process_3_t, d: t.process_3_d, icon: Rocket },
    { n: "04", t: t.process_4_t, d: t.process_4_d, icon: Handshake },
  ]

  const tabs = [
    { id: "all", label: t.tab_all },
    { id: "sites", label: t.tab_sites },
    { id: "bots", label: t.tab_bots },
  ]

  const filtered = tab === "sites" ? content.works.filter((w) => w.category === "Сайт") : tab === "bots" ? content.works.filter((w) => w.category === "Бот") : content.works.slice(0, 8)

  return (
    <div className="min-h-screen bg-[#F6F1E9] text-[#16100A] selection:bg-[#FF3B30] selection:text-white antialiased">
      {/* HEADER */}
      <header className="fixed top-0 inset-x-0 z-40">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10 h-[72px] lg:h-[80px] flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-11 h-11 rounded-[12px] grid place-items-center text-white font-black text-[18px] tracking-[-0.05em] shadow-[0_4px_20px_rgba(255,59,48,0.35)]" style={{ background: "linear-gradient(135deg, #FF3B30 0%, #FF6A00 50%, #FF8A00 100%)" }}>
              A
            </div>
            <div className="sm:block leading-none">
              <div className="font-black tracking-[-0.05em] text-[15px] bg-white/70 border border-[#16100A]/10 px-3 py-1.5 rounded-full">ARIZONA PRODUCTION</div>
            </div>
            <span className="sm:hidden font-black tracking-[-0.05em] text-[15px]">ARIZONA</span>
          </a>

          <nav className="hidden lg:flex items-center gap-1 p-1.5 rounded-full bg-white/70 border border-[#16100A]/10 backdrop-blur-xl">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} className="h-9 px-5 rounded-full mono text-[12px] font-bold tracking-[0.04em] text-[#16100A]/60 hover:text-[#16100A] hover:bg-[#16100A]/[0.05] transition-colors inline-flex items-center">
                {n.label}
              </a>
            ))}
            <a href="#contact" className="h-9 px-6 rounded-full mono text-[12px] font-black inline-flex items-center gap-1.5 text-white ml-1" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
              {t.cta_client} <ArrowUpRight size={13} />
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <LangSwitcher />
            <span className="hidden xl:inline-flex mono text-[10px] font-black tracking-[0.08em] uppercase items-center gap-2 bg-white/70 border border-[#16100A]/10 px-3 py-2 rounded-full text-[#16100A]/60">
              <span className="w-2 h-2 rounded-full bg-[#00A843] animate-pulse" /> {t.header_status}
            </span>
            <a href="https://t.me/" target="_blank" className="hidden sm:inline-flex h-10 px-5 rounded-full bg-[#16100A] text-[#F6F1E9] mono text-[12px] font-black items-center gap-2 hover:bg-[#0E0A07] transition-colors">
              <Send size={14} /> {t.header_write}
            </a>
            <button onClick={() => setMobileOpen((v) => !v)} className="lg:hidden w-11 h-11 rounded-full bg-[#16100A]/[0.06] border border-[#16100A]/10 text-[#16100A] grid place-items-center">
              <span className="relative w-4 h-4 grid place-items-center">
                <span className={`absolute w-4 h-0.5 bg-[#16100A] transition-all duration-500 ${mobileOpen ? "rotate-45" : "-translate-y-1.5"}`} />
                <span className={`absolute w-4 h-0.5 bg-[#16100A] transition-all ${mobileOpen ? "opacity-0" : "opacity-100"}`} />
                <span className={`absolute w-4 h-0.5 bg-[#16100A] transition-all duration-500 ${mobileOpen ? "-rotate-45" : "translate-y-1.5"}`} />
              </span>
            </button>
          </div>
        </div>

        <div className={`lg:hidden overflow-hidden transition-all duration-500 bg-[#F6F1E9] border-b border-[#16100A]/10 ${mobileOpen ? "max-h-[560px]" : "max-h-0"}`}>
          <div className="px-4 py-6 space-y-3">
            {nav.map((n) => (
              <a key={n.id} href={`#${n.id}`} onClick={() => setMobileOpen(false)} className="flex items-center justify-between py-3 border-b border-[#16100A]/10 text-[#16100A]">
                <span className="text-[24px] font-black tracking-[-0.03em] uppercase">{n.label}</span>
                <ArrowUpRight size={16} className="opacity-40" />
              </a>
            ))}
            <a href="#contact" onClick={() => setMobileOpen(false)} className="h-12 rounded-full text-white mono text-[13px] font-black flex items-center justify-center gap-2 mt-2" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
              {t.cta_client} <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="relative w-full overflow-hidden">
        <div className="pointer-events-none absolute inset-0 flex items-start justify-center pt-[110px] sm:pt-[60px] select-none">
          <span className="font-black tracking-[-0.1em] leading-none text-[26vw] sm:text-[20vw] lg:text-[16vw] text-[#16100A]/[0.035]">ARIZONA</span>
        </div>
        <div className="pointer-events-none absolute -top-24 -right-24 w-[680px] h-[680px] rounded-full blur-[90px] opacity-[0.18]" style={{ background: "radial-gradient(closest-side, #FF6A00, transparent)" }} />
        <div className="pointer-events-none absolute -bottom-32 -left-32 w-[600px] h-[600px] rounded-full blur-[90px] opacity-[0.14]" style={{ background: "radial-gradient(closest-side, #FF3B30, transparent)" }} />

        <div className="relative mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 pt-[120px] sm:pt-[140px] pb-10 sm:pb-14">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-8 sm:mb-12">
            <span className="h-8 px-4 rounded-full bg-[#16100A] text-[#F6F1E9] mono text-[11px] font-black tracking-[0.10em] uppercase inline-flex items-center gap-2">
              <Sparkles size={13} className="text-[#FF8A00]" /> {t.hero_badge}
            </span>
            <span className="hidden sm:inline-flex mono text-[10px] font-black tracking-[0.10em] uppercase text-[#16100A]/40">{t.hero_badge2}</span>
          </div>

          <h1 className="font-black tracking-[-0.09em] leading-[0.88] text-[#16100A]">
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[14vw] sm:text-[12vw] lg:text-[10vw] xl:text-[158px]"
            >
              {t.hero_title1}
            </motion.span>
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-baseline gap-[0.06em] text-[14vw] sm:text-[12vw] lg:text-[10vw] xl:text-[158px]"
            >
              {t.hero_title2}
              <span className="serif italic font-normal tracking-[-0.05em] text-[10vw] sm:text-[9vw] lg:text-[8.5vw] xl:text-[120px] leading-none text-[#FF3B30]">
                {t.hero_title2accent}
              </span>
            </motion.span>
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.27, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="block text-[14vw] sm:text-[12vw] lg:text-[10vw] xl:text-[158px]"
              style={{ background: "linear-gradient(135deg, #FF3B30 0%, #FF6A00 40%, #FF8A00 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}
            >
              {t.hero_title3}
            </motion.span>
            <motion.span
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
              className="block mono font-medium tracking-[0.02em] leading-[1.3] text-[4vw] sm:text-[2.4vw] lg:text-[26px] xl:text-[28px] mt-6 sm:mt-7 text-[#16100A]/55 max-w-[40ch]"
            >
              {t.hero_sub}
              <span className="serif italic font-normal" style={{ color: "#FF3B30" }}>{t.hero_subaccent}</span>
            </motion.span>
          </h1>

          <div className="mt-8 sm:mt-12 grid lg:grid-cols-[1fr_400px] gap-8 lg:gap-14 items-start">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.62, duration: 0.7, ease: "easeOut" }}
              className="mono text-[15px] sm:text-[16px] leading-[1.65] text-[#16100A]/60 max-w-[58ch] text-pretty"
            >
              Ми — <b className="text-[#16100A]">{t.hero_about_bold}</b>. {t.hero_about_tail}
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.74, duration: 0.7, ease: "easeOut" }}
              className="flex flex-col gap-4 items-stretch shrink-0 w-full"
            >
              <a href="#contact" className="h-[68px] rounded-full mono text-[16px] font-black inline-flex items-center justify-center gap-2 text-white border border-white/15 hover:bg-white hover:text-black transition-colors" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
                {t.cta_client} <ArrowRight size={18} />
              </a>
              <CaseSwipe />
            </motion.div>
          </div>
        </div>

        <div className="h-11 sm:h-12 flex items-center overflow-hidden bg-[#16100A] text-[#F6F1E9] border-t border-[#16100A]">
          <div className="flex animate-[marquee_22s_linear_infinite] whitespace-nowrap will-change-transform">
            {[0, 1, 2].map((k) => (
              <span key={k} className="font-black tracking-[-0.05em] text-[17px] sm:text-[19px] px-6">
                {[t.hero_title1, t.hero_title2, "CRYPTO", "MINI APPS", "ПАРСЕРИ", "ІНТЕГРАЦІЇ", t.hero_subaccent.trim()].join(" · ")} ·
              </span>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10 pb-16 sm:pb-24">
        {/* MANIFESTO */}
        <section className="mt-10 sm:mt-14">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-10 lg:gap-16 items-start">
            <div>
              <SectionLabel>{t.who_label}</SectionLabel>
              <h2 className="text-[40px] sm:text-[52px] lg:text-[60px] font-black tracking-[-0.05em] leading-[0.92] mt-6 text-[#16100A]">
                {t.who_title1}
                <br />
                <span className="serif italic font-normal" style={{ color: "#FF6A00" }}>{t.who_title2}</span>
              </h2>
            </div>
            <div className="mono text-[15px] sm:text-[16px] leading-[1.75] text-[#16100A]/60 space-y-5">
              <p>
                <b className="text-[#16100A]">{t.who_p1_b}</b>.{t.who_p1}
              </p>
              <p className="flex items-start gap-3 pt-2 border-t border-[#16100A]/10">
                <Quote size={16} className="text-[#FF6A00] mt-1 shrink-0" /> {t.who_quote}
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" className="mt-20 sm:mt-32 scroll-mt-24">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-8">
            <h2 className="text-[10vw] sm:text-[7vw] lg:text-[88px] font-black tracking-[-0.04em] leading-none text-[#16100A]">{t.services_title}</h2>
            <span className="shrink-0 sm:inline-flex mono text-[11px] font-black tracking-[0.12em] uppercase text-white px-4 py-2 rounded-full" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
              {t.services_badge}
            </span>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 lg:gap-6">
            {content.services.map((s, i) => {
              const Icon = serviceIcons[i % serviceIcons.length] ?? Globe
              return (
                <motion.div
                  key={s.id}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: (i % 2) * 0.08, duration: 0.6, ease: [0.32, 0.72, 0, 1] as any }}
                  className="group flex flex-col gap-6 rounded-[28px] bg-white border border-[#16100A]/10 p-8 sm:p-10 hover:border-[#16100A]/20 transition-all duration-500"
                >
                  <div className="flex items-start justify-between">
                    <span className="w-12 h-12 rounded-2xl grid place-items-center text-white shrink-0" style={{ background: `linear-gradient(135deg, ${s.accent}, #FF8A00)` }}>
                      <Icon size={22} />
                    </span>
                    <span className="text-[48px] font-black tracking-[-0.06em] leading-none text-[#16100A]/10 group-hover:text-[#FF3B30]/20 transition-colors">{s.n}</span>
                  </div>
                  <h3 className="text-[30px] sm:text-[34px] font-black tracking-[-0.05em] leading-none text-[#16100A]">{s.title}</h3>
                  <p className="mono text-[15px] leading-[1.7] text-[#16100A]/60">{s.desc}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.points.map((p) => (
                      <span key={p} className="h-8 px-4 rounded-full bg-[#16100A]/[0.05] border border-[#16100A]/10 text-[#16100A] mono text-[12px] font-bold inline-flex items-center">
                        {p}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-6 flex items-center justify-between border-t border-[#16100A]/10 gap-4">
                    <span className="mono text-[14px] font-black whitespace-nowrap">{s.price}</span>
                    <a href="#contact" className="h-9 px-5 rounded-full bg-[#16100A] text-[#F6F1E9] mono text-[12px] font-black inline-flex items-center gap-1.5 hover:bg-[#FF3B30] hover:text-white transition-colors shrink-0">
                      {t.services_order} <ArrowUpRight size={13} />
                    </a>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* PROCESS */}
        <section id="process" className="mt-20 sm:mt-32 scroll-mt-24">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 pb-8">
            <h2 className="text-[10vw] sm:text-[7vw] lg:text-[88px] font-black tracking-[-0.04em] leading-none text-[#16100A]">{t.process_title}</h2>
            <p className="mono text-[13px] font-bold text-[#16100A]/40 max-w-[36ch]">{t.process_sub}</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {steps.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.n}
                  initial={reduce ? false : { opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ delay: i * 0.08, duration: 0.6, ease: [0.32, 0.72, 0, 1] as any }}
                  className="flex flex-col gap-5 rounded-[28px] bg-white border border-[#16100A]/10 p-8"
                >
                  <div className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-full grid place-items-center text-white" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
                      <Icon size={18} />
                    </span>
                    <span className="mono text-[13px] font-black text-[#16100A]/30">/{s.n}</span>
                  </div>
                  <h3 className="text-[22px] font-black tracking-[-0.04em] text-[#16100A]">{s.t}</h3>
                  <p className="mono text-[13.5px] leading-[1.6] text-[#16100A]/55">{s.d}</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section id="portfolio" className="mt-20 sm:mt-32 scroll-mt-24">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h2 className="text-[10vw] sm:text-[7vw] lg:text-[88px] font-black tracking-[-0.04em] leading-[0.9] text-[#16100A]">
              {t.works_title}
              <span className="block serif italic font-normal tracking-[-0.04em] text-[6vw] sm:text-[4vw] lg:text-[44px] leading-none mt-2" style={{ color: "#FF3B30" }}>
                {t.works_sub}
              </span>
            </h2>
            <LiquidGlass as="div" large dynamic className="lg-crisp rounded-full glassLightMode">
              <div className="flex items-center gap-1.5 rounded-full border border-[#16100A]/10 bg-white/50 backdrop-blur-xl p-1.5">
                {tabs.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTab(t.id as any)}
                    className={`h-11 px-7 rounded-full mono text-[13px] font-black tracking-[0.06em] transition-all duration-300 ${
                      tab === t.id ? "bg-[#16100A] text-[#F6F1E9] shadow-md" : "text-[#16100A]/50 hover:text-[#16100A] hover:bg-[#16100A]/[0.05]"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </LiquidGlass>
          </div>

          <div className="mt-10 sm:mt-12 grid gap-5 lg:gap-7 sm:grid-cols-2">
            {filtered.map((p: any, i) => (
              <motion.a
                key={p.id}
                href={p.link}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: (i % 2) * 0.08, duration: 0.6, ease: [0.32, 0.72, 0, 1] as any }}
                className="group relative flex flex-col rounded-[28px] bg-white border border-[#16100A]/10 overflow-hidden transition-all duration-500 hover:border-[#16100A]/20 hover:-translate-y-1"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-[900ms] ease-[cubic-bezier(0.32,0.72,0,1)]"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500" />
                  <span className="absolute top-3 left-3 h-8 px-4 rounded-full bg-white/90 backdrop-blur mono text-[12px] font-black uppercase" style={{ color: p.accent }}>
                    {p.category}
                  </span>
                  <span className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-white grid place-items-center text-[#16100A] group-hover:bg-[#FF3B30] group-hover:text-white group-hover:rotate-45 transition-all duration-500">
                    <ArrowUpRight size={16} />
                  </span>
                  <span className="absolute bottom-3 left-3 mono text-[12px] font-bold text-white/80">{p.meta}</span>
                </div>

                <div className="flex flex-col gap-3 p-6 sm:p-7">
                  <h3 className="text-[23px] sm:text-[27px] font-black tracking-[-0.04em] leading-[1.05] text-[#16100A] group-hover:text-[#FF6A00] transition-colors duration-500">
                    {p.title}
                  </h3>
                  <p className="mono text-[14px] leading-[1.6] text-[#16100A]/55 line-clamp-2">{p.desc}</p>
                  <div className="mt-auto pt-3 flex gap-2 flex-wrap">
                    {p.stack.slice(0, 4).map((s: string) => (
                      <span key={s} className="h-8 px-3.5 rounded-full bg-[#16100A]/[0.04] border border-[#16100A]/10 mono text-[12px] font-medium text-[#16100A]/70">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="mt-20 sm:mt-32 scroll-mt-24">
          <div className="grid lg:grid-cols-[1fr_1fr] gap-5 lg:gap-7">
            <div className="rounded-[32px] text-white p-8 sm:p-12 lg:p-14 flex flex-col min-h-[520px] relative overflow-hidden" style={{ background: "linear-gradient(140deg, #FF3B30 0%, #FF6A00 70%, #FF8A00 100%)" }}>
              <div className="pointer-events-none absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full blur-3xl opacity-20" style={{ background: "radial-gradient(closest-side, #FFFFFF, transparent)" }} />
              <div className="relative">
                <SectionLabel>{t.contact_label}</SectionLabel>
                <h2 className="text-[48px] sm:text-[60px] font-black tracking-[-0.06em] leading-[0.85] mt-5">
                  {t.contact_1}
                  <br />
                  <span className="serif italic font-normal text-white/90">{t.contact_2}</span>
                  <br />
                  {t.contact_3}
                </h2>
                <p className="mono text-[15px] leading-[1.6] text-white/80 mt-5 max-w-[36ch]">{t.contact_desc}</p>

                <div className="mt-9 flex flex-col gap-3">
                  <a href="https://t.me/" target="_blank" className="flex items-center gap-4 p-5 rounded-[20px] bg-white text-[#16100A] hover:bg-[#16100A] hover:text-white transition-colors group">
                    <span className="w-14 h-14 rounded-full bg-[#16100A] text-white group-hover:bg-white group-hover:text-[#FF3B30] grid place-items-center transition-colors shrink-0">
                      <Send size={22} />
                    </span>
                    <div>
                      <p className="text-[17px] font-black leading-none">{t.contact_tg}</p>
                      <p className="mono text-[13px] opacity-60 mt-1">@arizona_prod</p>
                    </div>
                    <ArrowUpRight size={18} className="ml-auto opacity-30" />
                  </a>
                  <a href="tel:+380000000000" className="flex items-center gap-4 p-5 rounded-[20px] bg-white/15 border border-white/25 text-white hover:bg-white hover:text-black transition-colors">
                    <span className="w-14 h-14 rounded-full bg-white/20 grid place-items-center shrink-0">
                      <Phone size={22} />
                    </span>
                    <div>
                      <p className="text-[17px] font-black leading-none">{t.contact_phone_b}</p>
                      <p className="mono text-[13px] opacity-70 mt-1">+38 099 000-00-00</p>
                    </div>
                    <span className="ml-auto mono text-[12px] text-white/60 hidden sm:inline">{t.contact_hours}</span>
                  </a>
                </div>

                <div className="mt-auto pt-9 flex items-center gap-2 mono text-[12px] font-bold text-white/70">
                  <MapPin size={12} /> {t.contact_loc}
                </div>
              </div>
            </div>

            <LiquidGlass as="div" large dynamic className="lg-crisp w-full rounded-[32px] glassLightMode bg-white/40 backdrop-blur-2xl border border-[#16100A]/10 min-h-[520px] p-8 sm:p-12 lg:p-14 flex flex-col justify-between gap-10">
              <div className="relative z-10">
                <SectionLabel>{t.form_label}</SectionLabel>
                <h3 className="text-[36px] sm:text-[46px] font-black tracking-[-0.05em] leading-[0.95] mt-6 text-[#16100A]">
                  {t.form_title1}
                  <br />
                  <span className="serif italic font-normal" style={{ color: "#FF3B30" }}>{t.form_title2}</span>
                </h3>
                <p className="mono text-[16px] leading-[1.65] text-[#16100A]/55 mt-5 max-w-[38ch]">{t.form_desc}</p>
              </div>

              <div className="relative z-10 flex flex-col gap-4">
                <a
                  href="https://t.me/"
                  target="_blank"
                  className="h-[70px] rounded-full mono text-[17px] font-black inline-flex items-center justify-center gap-2 text-white hover:scale-[1.02] transition-transform"
                  style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}
                >
                  {t.form_cta} <ArrowUpRight size={18} />
                </a>
                <p className="mono text-[13px] text-center text-[#16100A]/40">{t.form_note}</p>
              </div>
            </LiquidGlass>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="mt-10 border-t border-[#16100A]/10 bg-white">
        <div className="mx-auto max-w-[1500px] px-4 sm:px-6 lg:px-10 py-12">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <span className="text-[58px] sm:text-[80px] font-black tracking-[-0.07em] leading-none text-[#16100A]">ARIZONA</span>
              <span className="mono text-[11px] font-black tracking-[0.14em] uppercase px-2.5 py-1 text-white rounded-full ml-2 align-super" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
                PRODUCTION — АГЕНЦІЯ
              </span>
              <p className="mono text-[14px] leading-[1.6] text-[#16100A]/50 mt-4 max-w-[44ch]">{t.footer_tagline}</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 mono text-[12px]">
              <div>
                <p className="font-black tracking-[0.12em] uppercase text-[#16100A]/40 mb-3">{t.footer_nav}</p>
                <div className="space-y-2 font-medium">
                  <a href="#services" className="block hover:text-[#FF3B30]">{t.nav_services}</a>
                  <a href="#process" className="block hover:text-[#FF3B30]">{t.nav_process}</a>
                  <a href="#portfolio" className="block hover:text-[#FF3B30]">{t.nav_works}</a>
                  <a href="#contact" className="block hover:text-[#FF3B30]">{t.nav_contact}</a>
                </div>
              </div>
              <div>
                <p className="font-black tracking-[0.12em] uppercase text-[#16100A]/40 mb-3">{t.footer_agency}</p>
                <div className="space-y-2 font-medium">
                  <a href="https://t.me/" className="block">@arizona_prod</a>
                  <a href="tel:+380000000000" className="block">+38 099 000-00-00</a>
                  <span className="block text-[#16100A]/40">Kyiv · Remote</span>
                </div>
              </div>
              <div>
                <p className="font-black tracking-[0.12em] uppercase text-[#16100A]/40 mb-3">©2024—2026</p>
                <p className="text-[#16100A]/40 leading-relaxed">{t.footer_made}</p>
              </div>
            </div>
          </div>
          <div className="mt-9 pt-6 border-t border-[#16100A]/10 mono text-[11px] font-bold tracking-[0.12em] uppercase text-[#16100A]/40 flex flex-col sm:flex-row justify-between gap-2">
            <span>{t.footer_bottom}</span>
            <span className="inline-flex items-center gap-4">
              <a href="#/admin" className="hover:text-[#FF3B30] transition-colors">Admin</a>
              <span className="inline-flex items-center gap-2">
                <span className="w-2 h-2 rounded-full" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }} /> {t.footer_ai}
              </span>
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
