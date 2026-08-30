import { useEffect, useState } from "react"
import { useSiteContent, updateWork, addWork, deleteWork, updateService, resetContent, WorksProject, Service } from "./lib/store"

const ADMIN_PASSWORD = "arizona2026"
const SESSION_KEY = "arizona-admin-auth"

function useHash() {
  const [hash, setHash] = useState(() => window.location.hash)
  useEffect(() => {
    const on = () => setHash(window.location.hash)
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return hash
}

function Field({ label, value, onChange, textarea }: { label: string; value: string; onChange: (v: string) => void; textarea?: boolean }) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="mono text-[11px] font-black tracking-[0.08em] uppercase text-[#16100A]/40">{label}</span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={2}
          className="w-full rounded-[12px] bg-white border border-[#16100A]/12 px-4 py-3 text-[14px] font-medium text-[#16100A] outline-none focus:border-[#FF3B30]/50 resize-y leading-5"
        />
      ) : (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-[12px] bg-white border border-[#16100A]/12 px-4 py-3 text-[14px] font-medium text-[#16100A] outline-none focus:border-[#FF3B30]/50"
        />
      )}
    </label>
  )
}

function ImagePicker({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [drag, setDrag] = useState(false)

  const readFile = (file: File) => {
    const reader = new FileReader()
    reader.onload = () => onChange(String(reader.result))
    reader.readAsDataURL(file)
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault()
        setDrag(true)
      }}
      onDragLeave={() => setDrag(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDrag(false)
        const f = e.dataTransfer.files?.[0]
        if (f) readFile(f)
      }}
      className={`rounded-[14px] border-2 border-dashed p-4 transition-colors ${drag ? "border-[#FF3B30] bg-[#FF3B30]/5" : "border-[#16100A]/15"}`}
    >
      {value ? (
        <div className="flex flex-col gap-3">
          <img src={value} alt="" className="w-full aspect-[16/10] object-cover rounded-[10px]" />
          <div className="flex gap-2">
            <label className="h-9 px-4 rounded-full bg-[#16100A] text-[#F6F1E9] mono text-[12px] font-black grid place-items-center cursor-pointer hover:bg-[#FF3B30] transition-colors">
              Замінити фото
              <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && readFile(e.target.files[0])} />
            </label>
            <button onClick={() => onChange("")} className="h-9 px-4 rounded-full bg-[#16100A]/[0.06] mono text-[12px] font-black text-[#16100A]/60 hover:text-[#16100A] transition-colors">
              Прибрати
            </button>
          </div>
        </div>
      ) : (
        <div>
          <label className="w-full h-12 rounded-full bg-[#16100A] text-[#F6F1E9] mono text-[13px] font-black grid place-items-center cursor-pointer hover:bg-[#FF3B30] transition-colors">
            Завантажити фото
            <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files?.[0] && readFile(e.target.files[0])} />
          </label>
          <p className="mono text-[11px] font-bold text-[#16100A]/40 text-center mt-2">або перетягни картинку сюди</p>
        </div>
      )}
    </div>
  )
}

function WorkCard({ work }: { work: WorksProject }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-[20px] bg-white border border-[#16100A]/10 overflow-hidden">
      <div className="flex items-center gap-4 p-4">
        <div className="w-14 h-14 rounded-[10px] bg-[#16100A]/[0.06] overflow-hidden shrink-0 grid place-items-center">
          {work.image ? <img src={work.image} alt="" className="w-full h-full object-cover" /> : <span className="mono text-[11px] text-[#16100A]/30">без фото</span>}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-black text-[16px] text-[#16100A] truncate">{work.title || "Без назви"}</p>
          <p className="mono text-[11px] font-bold text-[#16100A]/40 uppercase">{work.category}</p>
        </div>
        <button onClick={() => setOpen((v) => !v)} className="h-10 px-4 rounded-full bg-[#16100A]/[0.06] mono text-[12px] font-black text-[#16100A] hover:bg-[#FF3B30] hover:text-white transition-colors">
          {open ? "Згорнути" : "Редагувати"}
        </button>
      </div>

      {open && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 pt-0 border-t border-[#16100A]/8">
          <div className="sm:col-span-2">
            <ImagePicker value={work.image} onChange={(v) => updateWork(work.id, { image: v })} />
          </div>
          <Field label="Назва" value={work.title} onChange={(v) => updateWork(work.id, { title: v })} />
          <Field label="Тег" value={work.tag} onChange={(v) => updateWork(work.id, { tag: v })} />
          <Field label="Категорія" value={work.category} onChange={(v) => updateWork(work.id, { category: v })} />
          <Field label="Метрика (рік або юзери)" value={work.meta} onChange={(v) => updateWork(work.id, { meta: v })} />
          <div className="sm:col-span-2">
            <Field label="Опис" textarea value={work.desc} onChange={(v) => updateWork(work.id, { desc: v })} />
          </div>
          <Field label="Посилання" value={work.link} onChange={(v) => updateWork(work.id, { link: v })} />
          <Field label="Колір (hex)" value={work.accent} onChange={(v) => updateWork(work.id, { accent: v })} />
          <div className="sm:col-span-2">
            <Field
              label="Стек (через кому)"
              value={work.stack.join(", ")}
              onChange={(v) => updateWork(work.id, { stack: v.split(",").map((x) => x.trim()).filter(Boolean) })}
            />
          </div>
          <button onClick={() => deleteWork(work.id)} className="sm:col-span-2 h-11 rounded-full bg-[#FF3B30]/10 text-[#FF3B30] mono text-[13px] font-black hover:bg-[#FF3B30] hover:text-white transition-colors mt-1">
            Видалити проєкт
          </button>
        </div>
      )}
    </div>
  )
}

function ServiceCard({ service }: { service: Service }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="rounded-[20px] bg-white border border-[#16100A]/10 overflow-hidden">
      <div className="flex items-center gap-4 p-4">
        <span className="w-11 h-11 rounded-full grid place-items-center text-white font-black shrink-0" style={{ background: `linear-gradient(135deg, ${service.accent}, #FF8A00)` }}>
          {service.n}
        </span>
        <p className="font-black text-[16px] text-[#16100A] flex-1">{service.title}</p>
        <button onClick={() => setOpen((v) => !v)} className="h-10 px-4 rounded-full bg-[#16100A]/[0.06] mono text-[12px] font-black text-[#16100A] hover:bg-[#FF3B30] hover:text-white transition-colors">
          {open ? "Згорнути" : "Редагувати"}
        </button>
      </div>

      {open && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 pt-0 border-t border-[#16100A]/8">
          <Field label="Заголовок" value={service.title} onChange={(v) => updateService(service.id, { title: v })} />
          <Field label="Ціна" value={service.price} onChange={(v) => updateService(service.id, { price: v })} />
          <div className="sm:col-span-2">
            <Field label="Опис" textarea value={service.desc} onChange={(v) => updateService(service.id, { desc: v })} />
          </div>
          <Field label="Пункти (через кому)" value={service.points.join(", ")} onChange={(v) => updateService(service.id, { points: v.split(",").map((x) => x.trim()).filter(Boolean) })} />
          <Field label="Колір (hex)" value={service.accent} onChange={(v) => updateService(service.id, { accent: v })} />
        </div>
      )}
    </div>
  )
}

function Login({ onOk }: { onOk: () => void }) {
  const [pw, setPw] = useState("")
  const [error, setError] = useState(false)
  return (
    <div className="min-h-screen bg-[#F6F1E9] grid place-items-center p-6">
      <form
        onSubmit={(e) => {
          e.preventDefault()
          if (pw === ADMIN_PASSWORD) {
            localStorage.setItem(SESSION_KEY, "1")
            onOk()
          } else {
            setError(true)
          }
        }}
        className="w-full max-w-[400px] rounded-[28px] bg-white border border-[#16100A]/10 p-8"
      >
        <div className="w-14 h-14 rounded-2xl grid place-items-center text-white font-black text-[24px] mb-6" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
          A
        </div>
        <h1 className="text-[28px] font-black tracking-[-0.04em] text-[#16100A]">Вхід в адмінку</h1>
        <p className="mono text-[13px] text-[#16100A]/50 mt-2">Введіть пароль, щоб редагувати контент.</p>
        <input
          type="password"
          value={pw}
          onChange={(e) => {
            setPw(e.target.value)
            setError(false)
          }}
          placeholder="Пароль"
          autoFocus
          className={`w-full h-13 rounded-full bg-white border px-5 py-3.5 text-[15px] font-medium text-[#16100A] outline-none mt-6 ${error ? "border-[#FF3B30]" : "border-[#16100A]/12 focus:border-[#FF3B30]/60"}`}
        />
        {error && <p className="mono text-[12px] font-bold text-[#FF3B30] mt-2">Невірний пароль. Спробуйте ще.</p>}
        <button type="submit" className="w-full h-[54px] rounded-full text-white mono text-[15px] font-black grid place-items-center mt-4 hover:scale-[1.01] transition-transform" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
          Увійти
        </button>
      </form>
    </div>
  )
}

export default function Admin() {
  const hash = useHash()
  const [authed, setAuthed] = useState(() => localStorage.getItem(SESSION_KEY) === "1")
  const content = useSiteContent()

  if (!authed) return <Login onOk={() => setAuthed(true)} />

  return (
    <div className="min-h-screen bg-[#F6F1E9] text-[#16100A]">
      {/* top bar */}
      <div className="sticky top-0 z-30 bg-[#F6F1E9]/90 backdrop-blur-xl border-b border-[#16100A]/10">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-[12px] grid place-items-center text-white font-black text-[16px]" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
              A
            </div>
            <div>
              <p className="font-black tracking-[-0.03em] text-[14px] leading-none">Адмінка</p>
              <p className="mono text-[10px] font-bold text-[#16100A]/40">ARIZONA PRODUCTION</p>
            </div>
          </a>
          <div className="flex items-center gap-2">
            <a
              href={hash.startsWith("#/admin") ? "#" : "#/admin"}
              className="h-10 px-5 rounded-full bg-[#16100A] text-[#F6F1E9] mono text-[12px] font-black grid place-items-center hover:bg-[#FF3B30] transition-colors"
            >
              {hash.startsWith("#/admin") ? "На сайт" : "В адмінку"}
            </a>
            <button
              onClick={() => {
                localStorage.removeItem(SESSION_KEY)
                setAuthed(false)
              }}
              className="h-10 px-5 rounded-full bg-[#16100A]/[0.06] mono text-[12px] font-black text-[#16100A]/60 hover:text-[#16100A] transition-colors"
            >
              Вийти
            </button>
          </div>
        </div>
      </div>

      <main className="mx-auto max-w-[1200px] px-4 sm:px-6 py-8 sm:py-10 space-y-10">
        {/* header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="mono text-[12px] font-black tracking-[0.12em] uppercase text-[#16100A]/40">Панель керування</p>
            <h1 className="text-[34px] sm:text-[44px] font-black tracking-[-0.04em] leading-none mt-2">Редагувати сайт</h1>
          </div>
          <button onClick={() => { if (confirm("Скинути всі зміни до стандартних?")) resetContent() }} className="h-11 px-5 rounded-full bg-[#16100A]/[0.06] mono text-[12px] font-black text-[#16100A] hover:bg-[#FF3B30] hover:text-white transition-colors">
            Скинути до оригіналу
          </button>
        </div>

        {/* works */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="mono text-[11px] font-black tracking-[0.12em] uppercase text-[#16100A]/40 flex items-center gap-2">
                <span className="w-1 h-3 bg-[#FF3B30] rounded-full" /> Роботи / Кейси
              </p>
              <h2 className="text-[26px] font-black tracking-[-0.03em] mt-1">Проєкти ({content.works.length})</h2>
            </div>
            <button onClick={addWork} className="h-11 px-5 rounded-full text-white mono text-[12px] font-black grid place-items-center hover:scale-[1.02] transition-transform" style={{ background: "linear-gradient(135deg, #FF3B30, #FF6A00)" }}>
              + Додати проєкт
            </button>
          </div>
          <div className="grid gap-3">
            {content.works.map((w) => (
              <WorkCard key={w.id} work={w} />
            ))}
          </div>
        </section>

        {/* services */}
        <section>
          <div className="mb-4">
            <p className="mono text-[11px] font-black tracking-[0.12em] uppercase text-[#16100A]/40 flex items-center gap-2">
              <span className="w-1 h-3 bg-[#FF3B30] rounded-full" /> Послуги / Ціни
            </p>
            <h2 className="text-[26px] font-black tracking-[-0.03em] mt-1">Послуги ({content.services.length})</h2>
          </div>
          <div className="grid gap-3">
            {content.services.map((s) => (
              <ServiceCard key={s.id} service={s} />
            ))}
          </div>
        </section>

        <p className="mono text-[11px] font-bold text-[#16100A]/30 text-center pb-6">
          Зміни зберігаються локально у браузері. Щоб застосувати на інших пристроях — підключіть бекенд.
        </p>
      </main>
    </div>
  )
}
