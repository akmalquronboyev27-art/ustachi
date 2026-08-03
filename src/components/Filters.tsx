import { ChevronDown } from 'lucide-react'
import { categories } from '../data'

interface FiltersProps {
  selectedCategory: string
  onCategoryChange: (id: string) => void
  minRating: number | null
  onMinRatingChange: (value: number | null) => void
  priceFrom: string
  priceTo: string
  onPriceFromChange: (value: string) => void
  onPriceToChange: (value: string) => void
  onReset: () => void
}

export default function Filters({
  selectedCategory,
  onCategoryChange,
  minRating,
  onMinRatingChange,
  priceFrom,
  priceTo,
  onPriceFromChange,
  onPriceToChange,
  onReset,
}: FiltersProps) {
  return (
    <aside className="w-full shrink-0 lg:w-[270px]">
      <h2 className="mb-4 text-lg font-bold text-slate-800">Filtrlar</h2>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Hudud va tuman
        </label>
        <div className="relative">
          <select className="w-full appearance-none rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-700 focus:border-navy-700 focus:outline-none">
            <option>Urganch shahri</option>
            <option>Toshkent viloyati</option>
            <option>Samarqand</option>
            <option>Buxoro</option>
          </select>
          <ChevronDown
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
        </div>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Kategoriya
        </label>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label
              key={cat.id}
              className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
            >
              <input
                type="checkbox"
                checked={selectedCategory === cat.id}
                onChange={() => onCategoryChange(cat.id)}
                className="h-4 w-4 rounded border-slate-300 text-navy-700 focus:ring-navy-700"
              />
              {cat.label}
            </label>
          ))}
        </div>
      </div>

      <div className="mb-5">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Reyting
        </label>
        <div className="space-y-2">
          {[4.5, 4.0].map((value) => (
            <label
              key={value}
              className="flex cursor-pointer items-center gap-2 text-sm text-slate-600"
            >
              <input
                type="radio"
                name="rating"
                checked={minRating === value}
                onChange={() => onMinRatingChange(value)}
                className="h-4 w-4 border-slate-300 text-navy-700 focus:ring-navy-700"
              />
              {value.toFixed(1)}+ ★
            </label>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <label className="mb-2 block text-sm font-semibold text-slate-700">
          Narx (so'm)
        </label>
        <div className="flex items-center gap-2">
          <input
            type="text"
            placeholder="dan"
            value={priceFrom}
            onChange={(e) => onPriceFromChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
          />
          <input
            type="text"
            placeholder="gacha"
            value={priceTo}
            onChange={(e) => onPriceToChange(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
          />
        </div>
      </div>

      <button
        onClick={onReset}
        className="w-full rounded-lg bg-slate-100 py-2.5 text-sm font-semibold text-slate-600 transition-colors hover:bg-slate-200"
      >
        Filtrlarni tozalash
      </button>
    </aside>
  )
}
