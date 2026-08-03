import { Star, MapPin, Briefcase, BadgeCheck, ShieldCheck, MessageSquare } from 'lucide-react'
import type { Master } from '../types'

function TrustBadge({ kind, label }: { kind: Master['badgeKind']; label: string | null }) {
  if (!kind || !label) return null

  if (kind === 'verified') {
    return (
      <span className="inline-flex items-center gap-1 text-sm font-medium text-navy-700">
        <BadgeCheck size={16} className="text-navy-700" />
        {label}
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1 text-sm font-medium text-navy-700">
      <ShieldCheck size={16} className="text-navy-700" />
      {label}
    </span>
  )
}

export default function MasterCard({ master }: { master: Master }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row">
        <div className="relative shrink-0">
          {master.badgeKind === 'top' && (
            <span className="absolute left-0 top-0 rounded-tl-lg rounded-br-lg bg-navy-700 px-2 py-1 text-[10px] font-bold tracking-wide text-white">
              TOP MUTAXASSIS
            </span>
          )}
          <img
            src={master.photo}
            alt={master.name}
            className="h-[164px] w-[164px] rounded-xl object-cover sm:h-[152px] sm:w-[152px]"
          />
        </div>

        <div className="flex flex-1 flex-col">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h3 className="text-lg font-bold text-slate-800">{master.name}</h3>
              <p className="text-sm text-slate-500">{master.specialty}</p>
            </div>
            <div className="text-right">
              <div className="flex items-center justify-end gap-1 text-lg font-bold text-amber-500">
                {master.rating.toFixed(1)}
                <Star size={18} className="fill-amber-400 text-amber-400" />
              </div>
              <p className="text-xs text-slate-400">{master.reviews} ta sharh</p>
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <MapPin size={15} />
              {master.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase size={15} />
              {master.jobsDone}+ muvaffaqiyatli ish
            </span>
          </div>

          {master.badgeKind && master.badgeKind !== 'top' && (
            <div className="mt-2">
              <TrustBadge kind={master.badgeKind} label={master.badgeLabel} />
            </div>
          )}

          <p className="mt-3 text-sm leading-relaxed text-slate-600">{master.description}</p>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
            <div className="flex flex-wrap gap-2">
              {master.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500"
                >
                  {tag}
                </span>
              ))}
            </div>
            <button className="inline-flex items-center gap-2 rounded-lg bg-navy-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-600">
              <MessageSquare size={16} />
              Bog'lanish
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
