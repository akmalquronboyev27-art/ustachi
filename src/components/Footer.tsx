import { Globe, Mail } from 'lucide-react'
import logo from '../assets/logo.png'

const columns = [
  {
    title: 'Kompaniya',
    links: ['Biz haqimizda', 'Foydalanish shartlari', 'Maxfiylik siyosati', "Qo'llab-quvvatlash"],
  },
  {
    title: 'Kategoriyalar',
    links: ['Elektrik', 'Santexnika', "Ta'mirlash", 'Duradgorlik'],
  },
]

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-navy-50/60">
      <div className="mx-auto max-w-[1180px] px-6 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <img src={logo} alt="Ustachi" className="h-8 w-8 object-contain" />
              <span className="text-lg font-extrabold text-navy-700">
                Usta<span className="text-ember-500">chi</span>
              </span>
            </div>
            <p className="mb-4 text-sm leading-relaxed text-slate-500">
              O'zbekistondagi eng yirik va ishonchli xizmat ko'rsatish bozori. Biz
              professionallarni mijozlar bilan bog'laymiz.
            </p>
            <div className="flex gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
                <Globe size={16} />
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-slate-500 shadow-sm">
                <Mail size={16} />
              </span>
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="mb-3 text-sm font-bold text-slate-800">{col.title}</h4>
              <ul className="space-y-2.5 text-sm text-slate-500">
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="transition-colors hover:text-navy-700">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-3 text-sm font-bold text-slate-800">Professionallar uchun</h4>
            <ul className="mb-4 space-y-2.5 text-sm text-slate-500">
              <li>
                <a href="#" className="transition-colors hover:text-navy-700">
                  Mutaxassislar uchun
                </a>
              </li>
              <li>
                <a href="#" className="transition-colors hover:text-navy-700">
                  Tasdiqlangan nishon haqida
                </a>
              </li>
            </ul>
            <div className="rounded-xl bg-navy-700 p-4">
              <p className="mb-3 text-sm text-white/90">
                Usta sifatida ro'yxatdan o'ting
              </p>
              <button className="w-full rounded-lg bg-ember-500 py-2.5 text-sm font-bold text-white transition-colors hover:bg-ember-600">
                HOZIROQ BOSHLASH
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-200 pt-6 text-center text-xs text-slate-400">
          © 2024 Ustachi. O'zbekistondagi tasdiqlangan professional xizmatlar.
        </div>
      </div>
    </footer>
  )
}
