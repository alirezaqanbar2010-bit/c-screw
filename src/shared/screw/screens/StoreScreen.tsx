import React from 'react'
import { ArrowRight, ChevronLeft, ChevronRight, Search, ShoppingCart, Tag } from 'lucide-react'

import { ArtImage } from '../ArtImage'
import { deals, deepDeals, yen, type StoreItem } from '../games'
import { Shell } from '../Shell'
import { useShell } from '../context'

export function StoreScreen() {
  return (
    <Shell route="store">
      <div className="min-h-full bg-[#10253c] text-body">
        <div className="mx-auto max-w-[1240px] px-5 pb-12 pt-7 sm:px-8">
          <StoreHeader />
          <section className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <h1 className="text-2xl font-semibold tracking-tight text-bright">Deals for You</h1>
              <button type="button" className="hidden items-center gap-2 bg-body px-4 py-1.5 text-xs font-semibold text-chrome hover:bg-bright sm:flex">
                Explore More Deals <ArrowRight className="size-3.5" />
              </button>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {deals.map((item) => <DealCard key={item.id} item={item} />)}
            </div>
          </section>
          <section className="mt-10">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-2xl font-semibold text-bright">Deep discounts</h2>
              <button type="button" className="flex items-center gap-1 text-sm text-link hover:text-bright">See all <ArrowRight className="size-4" /></button>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {deepDeals.map((item) => <DealCard key={item.id} item={item} compact />)}
            </div>
          </section>
        </div>
      </div>
    </Shell>
  )
}

function StoreHeader() {
  return (
    <div className="flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">SCREW store</p>
        <p className="mt-1 text-sm text-muted">Hand-picked games, new releases, and prices worth opening.</p>
      </div>
      <div className="flex h-9 w-full items-center gap-2 bg-black/25 px-3 text-sm text-muted sm:w-64">
        <Search className="size-4" />
        <input aria-label="Search store" placeholder="Search the store" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted" />
        <ShoppingCart className="size-4 text-link" />
      </div>
    </div>
  )
}

function DealCard({ item, compact = false }: { item: StoreItem; compact?: boolean }) {
  const { navigate } = useShell()
  return (
    <button type="button" onClick={() => navigate('store')} className="group block min-w-0 text-left">
      <div className={`relative overflow-hidden bg-[#091521] shadow-lg ${compact ? 'aspect-[1.75]' : 'aspect-[1.75]'}`}>
        <ArtImage art={item.art} alt={item.title} className="h-full w-full transition-transform duration-300 group-hover:scale-[1.035]" />
        <span className="absolute bottom-0 left-0 flex items-center gap-1 bg-discount px-2 py-1 text-sm font-bold text-discount-ink">
          <Tag className="size-3.5" />-{item.off}%
        </span>
        <span className="absolute bottom-0 right-0 flex items-center gap-1 bg-black/85 px-2 py-1 text-sm font-semibold text-bright">
          <span className="text-xs text-muted line-through">{yen(item.price)}</span> {yen(item.sale)}
        </span>
      </div>
      <h3 className="mt-2 truncate text-sm font-semibold text-bright group-hover:text-link">{item.title}</h3>
      <p className="mt-1 truncate text-xs text-muted">{item.tags.join('  ·  ')}</p>
    </button>
  )
}

export function StoreControls() {
  return <div className="flex gap-1"><button type="button" className="flex size-8 items-center justify-center bg-panel-raised hover:bg-panel-hover"><ChevronLeft className="size-4" /></button><button type="button" className="flex size-8 items-center justify-center bg-panel-raised hover:bg-panel-hover"><ChevronRight className="size-4" /></button></div>
}
