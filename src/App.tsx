import { useMemo, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import Header from './components/Header'
import Filters from './components/Filters'
import MasterCard from './components/MasterCard'
import Pagination from './components/Pagination'
import Footer from './components/Footer'
import { masters } from './data'
import type { SortOption } from './types'

const PAGE_SIZE = 3

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [minRating, setMinRating] = useState<number | null>(null)
  const [priceFrom, setPriceFrom] = useState('')
  const [priceTo, setPriceTo] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('rating')
  const [currentPage, setCurrentPage] = useState(1)

  const categoryMap: Record<string, string> = {
    santexnik: 'santexnik',
    elektrik: 'elektr',
    duradgor: 'duradgor',
  }

  const filtered = useMemo(() => {
    let list = [...masters]

    if (selectedCategory !== 'all') {
      const keyword = categoryMap[selectedCategory]
      list = list.filter((m) => m.specialty.toLowerCase().includes(keyword))
    }

    if (minRating) {
      list = list.filter((m) => m.rating >= minRating)
    }

    if (sortBy === 'rating') {
      list.sort((a, b) => b.rating - a.rating)
    } else if (sortBy === 'reviews') {
      list.sort((a, b) => b.reviews - a.reviews)
    }

    return list
  }, [selectedCategory, minRating, sortBy])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paginated = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE)

  function handleReset() {
    setSelectedCategory('all')
    setMinRating(null)
    setPriceFrom('')
    setPriceTo('')
    setCurrentPage(1)
  }

  function handleCategoryChange(id: string) {
    setSelectedCategory(id)
    setCurrentPage(1)
  }

  function handleMinRatingChange(value: number | null) {
    setMinRating((prev) => (prev === value ? null : value))
    setCurrentPage(1)
  }

  return (
    <div className="min-h-screen bg-[#f6f7fb]">
      <Header />

      <main className="mx-auto max-w-[1180px] px-6 py-8">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-800 sm:text-[26px]">
              Santexnika ustalari
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              {filtered.length} ta mutaxassis topildi
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-500">Saralash:</span>
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="appearance-none rounded-lg border border-slate-200 bg-white py-2 pl-3 pr-8 font-semibold text-slate-700 focus:border-navy-700 focus:outline-none"
              >
                <option value="rating">Reyting bo'yicha</option>
                <option value="reviews">Sharhlar soni bo'yicha</option>
              </select>
              <ChevronDown
                size={14}
                className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-8 lg:flex-row">
          <Filters
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
            minRating={minRating}
            onMinRatingChange={handleMinRatingChange}
            priceFrom={priceFrom}
            priceTo={priceTo}
            onPriceFromChange={setPriceFrom}
            onPriceToChange={setPriceTo}
            onReset={handleReset}
          />

          <div className="flex-1">
            <div className="flex flex-col gap-5">
              {paginated.length > 0 ? (
                paginated.map((master) => <MasterCard key={master.id} master={master} />)
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center text-slate-400">
                  Hech qanday usta topilmadi. Filtrlarni o'zgartirib ko'ring.
                </div>
              )}
            </div>

            {filtered.length > 0 && (
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
