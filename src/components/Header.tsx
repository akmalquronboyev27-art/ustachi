import { Search, Bell, UserCircle } from 'lucide-react'
import logo from '../assets/logo.png'

const navItems = [
  { label: 'Ustalarni topish', active: true },
  { label: 'Kategoriyalar', active: false },
  { label: 'Qanday ishlaydi', active: false },
  { label: 'Narxlar', active: false },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1180px] items-center gap-8 px-6 py-3">
        <div className="flex shrink-0 items-center gap-2">
          <img src={logo} alt="Ustachi" className="h-9 w-9 object-contain" />
          <span className="text-xl font-extrabold tracking-tight text-navy-700">
            Usta<span className="text-ember-500">chi</span>
          </span>
        </div>

        <nav className="hidden items-center gap-7 text-[15px] font-medium text-slate-600 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href="#"
              className={
                item.active
                  ? 'border-b-2 border-navy-700 pb-4 -mb-4 font-semibold text-navy-700'
                  : 'transition-colors hover:text-navy-700'
              }
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 sm:flex">
            <Search size={16} className="text-slate-400" />
            <input
              type="text"
              placeholder="Usta qidirish..."
              className="w-40 bg-transparent text-sm text-slate-700 placeholder:text-slate-400 focus:outline-none lg:w-56"
            />
          </div>
          <button
            aria-label="Bildirishnomalar"
            className="rounded-full p-2 text-slate-500 hover:bg-slate-100"
          >
            <Bell size={20} />
          </button>
          <button className="rounded-lg bg-navy-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-600">
            Usta sifatida ro'yxatdan o'tish
          </button>
          <button
            aria-label="Profil"
            className="rounded-full p-1 text-slate-500 hover:bg-slate-100"
          >
            <UserCircle size={26} />
          </button>
        </div>
      </div>
    </header>
  )
}
