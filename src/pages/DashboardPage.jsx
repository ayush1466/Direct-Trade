import { useEffect, useState } from 'react'
import {
  ArrowRight,
  BadgeIndianRupee,
  Boxes,
  Building2,
  CheckCircle2,
  LoaderCircle,
  LogOut,
  Megaphone,
  Package,
  ShoppingCart,
  Store,
  Truck,
} from 'lucide-react'
import { Button } from '../components/Button'
import { isDemoMode, supabase } from '../lib/supabase'

const ORDER_STATUS_FLOW = ['Pending', 'In Transit', 'Delivered']
const REQUEST_STATUS_FLOW = ['New', 'Approved', 'Scheduled']

const RETAILER_ORDERS = [
  { id: '#DT-2041', item: 'Fortune Sunflower Oil 5L', supplier: 'Adani Wilmar Direct', status: 'Pending', eta: 'Confirming in 20 min', units: 24, value: 18600 },
  { id: '#DT-2038', item: 'India Gate Basmati Rice 25kg', supplier: 'KRBL Foods', status: 'In Transit', eta: 'Arrives by 6:30 PM', units: 18, value: 22800 },
  { id: '#DT-2035', item: 'Lizol Floor Cleaner 5L', supplier: 'Reckitt Pro Hub', status: 'Delivered', eta: 'Delivered at 11:45 AM', units: 12, value: 7200 },
  { id: '#DT-2032', item: 'Clinic Plus Family Pack', supplier: 'HUL Wholesale Connect', status: 'Pending', eta: 'MOQ check pending', units: 30, value: 16400 },
]

const RETAILER_INVENTORY = [
  { sku: 'Aashirvaad Atta 10kg', stock: 14, reorderAt: 18, reorderQty: 20 },
  { sku: 'Good Day Biscuit Carton', stock: 42, reorderAt: 30, reorderQty: 12 },
  { sku: 'Tata Tea Gold 1kg', stock: 9, reorderAt: 16, reorderQty: 18 },
]

const RETAILER_QUOTES = [
  { id: 'quote-1', supplier: 'ITC Foods Direct', item: 'Aashirvaad Atta 10kg', moq: '20 bags', price: 548, marginLift: 11, selected: true },
  { id: 'quote-2', supplier: 'Regional FMCG Hub', item: 'Aashirvaad Atta 10kg', moq: '10 bags', price: 572, marginLift: 7, selected: false },
  { id: 'quote-3', supplier: 'Metro Brand Source', item: 'Tata Tea Gold 1kg', moq: '18 packs', price: 608, marginLift: 9, selected: false },
]

const RETAILER_ACTIVITY = [
  'Morning demand snapshot refreshed for Patel Mart.',
  'Lizol order #DT-2035 was delivered successfully.',
  'A new direct brand quote arrived from ITC Foods Direct.',
]

const BRAND_REQUESTS = [
  { id: 'BR-102', retailer: 'Patel Mart', city: 'Ahmedabad', sku: 'Aashirvaad Atta 10kg', cases: 20, status: 'New', eta: 'Need dispatch by tomorrow' },
  { id: 'BR-099', retailer: 'Modern Needs Store', city: 'Surat', sku: 'Sunfeast Biscuit Combo', cases: 32, status: 'Approved', eta: 'Loading slot at 4 PM' },
  { id: 'BR-094', retailer: 'Shree Balaji Retail', city: 'Vadodara', sku: 'Bingo Snack Mix', cases: 18, status: 'Scheduled', eta: 'Truck departs 7 PM' },
]

const BRAND_CATALOG = [
  { id: 'sku-1', sku: 'Aashirvaad Atta 10kg', price: 548, promo: 12, live: true, demand: 'High' },
  { id: 'sku-2', sku: 'Sunfeast Biscuit Combo', price: 392, promo: 8, live: true, demand: 'Medium' },
  { id: 'sku-3', sku: 'Bingo Snack Mix', price: 275, promo: 6, live: false, demand: 'High' },
]

const BRAND_ACTIVITY = [
  'Patel Mart sent a fresh bulk request for Aashirvaad Atta.',
  'Sunfeast promo budget was increased for west zone retailers.',
  'Bingo Snack Mix was paused for one low-margin route.',
]

function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value)
}

function normalizeRole(role) {
  return role === 'brand' ? 'brand' : 'retailer'
}

function getUserProfile(session) {
  const metadata = session?.user?.user_metadata || {}
  const fallbackName = session?.user?.email
    ? session.user.email.split('@')[0].replace(/[._-]+/g, ' ')
    : 'DirectTrade User'

  return {
    email: session?.user?.email || '',
    storeName: metadata.store_name || fallbackName,
    role: normalizeRole(metadata.role),
  }
}

function getNextStatus(status, flow) {
  const currentIndex = flow.indexOf(status)
  if (currentIndex === -1 || currentIndex === flow.length - 1) return flow[0]
  return flow[currentIndex + 1]
}

function getOrderStatusStyle(status) {
  if (status === 'Delivered') return 'bg-emerald/15 text-emerald border-emerald/20'
  if (status === 'In Transit') return 'bg-blue/15 text-blue border-blue/20'
  return 'bg-gold/15 text-gold border-gold/20'
}

function getRequestStatusStyle(status) {
  if (status === 'Scheduled') return 'bg-emerald/15 text-emerald border-emerald/20'
  if (status === 'Approved') return 'bg-blue/15 text-blue border-blue/20'
  return 'bg-gold/15 text-gold border-gold/20'
}

function MetricCard({ icon: Icon, label, value, detail, tone }) {
  return (
    <div className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-5 shadow-[0_20px_60px_rgba(0,0,0,0.28)]">
      <div className="flex items-center justify-between mb-5">
        <div className={`h-12 w-12 rounded-2xl grid place-items-center ${tone}`}>
          <Icon size={20} />
        </div>
        <span className="text-[0.72rem] uppercase tracking-[0.18em] text-white/35">Live demo</span>
      </div>
      <p className="text-white/45 text-xs uppercase tracking-[0.18em] mb-2">{label}</p>
      <p className="font-syne text-3xl font-extrabold text-white mb-1">{value}</p>
      <p className="text-sm text-white/50">{detail}</p>
    </div>
  )
}

function ActivityPanel({ title, activity, highlightTitle, highlightBody, highlightTone = 'emerald' }) {
  const highlightStyles = {
    emerald: 'border-emerald/20 bg-emerald/8 text-emerald',
    blue: 'border-blue/20 bg-blue/[0.08] text-blue',
  }

  return (
    <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl">
      <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-1">Activity feed</p>
      <h2 className="font-syne text-2xl font-bold text-white mb-5">{title}</h2>

      <div className="space-y-3 mb-5">
        {activity.map((item, index) => (
          <div key={`${item}-${index}`} className="rounded-2xl bg-[#0d1220]/80 border border-white/[0.06] p-4">
            <div className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue" />
              <p className="text-sm leading-6 text-white/80">{item}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={`rounded-2xl border p-4 ${highlightStyles[highlightTone]}`}>
        <p className="text-sm font-semibold mb-1">{highlightTitle}</p>
        <p className="text-white/85 text-sm leading-6">{highlightBody}</p>
      </div>
    </div>
  )
}

function RetailerDashboardView({
  orders,
  inventory,
  quotes,
  activity,
  filter,
  setFilter,
  onAdvanceOrder,
  onAdjustInventory,
  onSelectQuote,
}) {
  const filteredOrders = filter === 'All'
    ? orders
    : orders.filter((order) => order.status === filter)

  const deliveredOrders = orders.filter((order) => order.status === 'Delivered').length
  const pendingOrders = orders.filter((order) => order.status === 'Pending').length
  const recoveredMargin = orders.reduce((total, order) => {
    if (order.status !== 'Delivered') return total
    return total + Math.round(order.value * 0.12)
  }, 0)
  const lowStockItems = inventory.filter((item) => item.stock <= item.reorderAt).length
  const selectedQuote = quotes.find((quote) => quote.selected) || quotes[0]

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <MetricCard
          icon={BadgeIndianRupee}
          label="Recovered Margin"
          value={formatCurrency(recoveredMargin || 21800)}
          detail="Based on delivered demo orders this week"
          tone="bg-emerald/15 text-emerald"
        />
        <MetricCard
          icon={ShoppingCart}
          label="Pending Orders"
          value={String(pendingOrders)}
          detail="Orders still waiting for confirmation"
          tone="bg-gold/15 text-gold"
        />
        <MetricCard
          icon={Truck}
          label="Delivered Orders"
          value={String(deliveredOrders)}
          detail="Completed direct purchases so far"
          tone="bg-blue/15 text-blue"
        />
        <MetricCard
          icon={Boxes}
          label="Low Stock Alerts"
          value={String(lowStockItems)}
          detail="SKUs that should be reordered today"
          tone="bg-violet/15 text-violet"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.5fr_0.9fr] gap-6">
        <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-1">Retailer order workspace</p>
              <h2 className="font-syne text-2xl font-bold text-white">Manage direct purchase orders</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', ...ORDER_STATUS_FLOW].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`px-3 py-2 rounded-xl text-sm border transition-colors ${
                    filter === status
                      ? 'bg-blue text-white border-blue'
                      : 'bg-white/[0.03] text-white/60 border-white/[0.08] hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className="rounded-2xl border border-white/[0.06] bg-[#0d1220]/80 p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <p className="text-white font-semibold">{order.item}</p>
                    <span className={`px-3 py-1 rounded-full border text-xs font-semibold ${getOrderStatusStyle(order.status)}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-white/45 mb-1">{order.id} • {order.supplier}</p>
                  <p className="text-sm text-white/35">
                    {order.units} cases • {formatCurrency(order.value)} • {order.eta}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/35">Workflow action</span>
                  <Button variant="secondary" onClick={() => onAdvanceOrder(order.id)}>
                    {order.status === 'Delivered' ? 'Restart Demo Flow' : 'Advance Status'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ActivityPanel
          title="Recent retailer events"
          activity={activity}
          highlightTitle="Top quote selected"
          highlightBody={`${selectedQuote.supplier} at ${formatCurrency(selectedQuote.price)} per unit with ${selectedQuote.marginLift}% margin lift for ${selectedQuote.item}.`}
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-6">
        <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-1">Inventory planner</p>
              <h2 className="font-syne text-2xl font-bold text-white">Adjust reorder suggestions</h2>
            </div>
            <Package className="text-white/35" size={18} />
          </div>

          <div className="space-y-4">
            {inventory.map((item) => {
              const needsAttention = item.stock <= item.reorderAt

              return (
                <div key={item.sku} className="rounded-2xl border border-white/[0.06] bg-[#0d1220]/80 p-4">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-white font-semibold">{item.sku}</p>
                      <p className="text-sm text-white/45 mt-1">
                        On shelf: {item.stock} units • Reorder point: {item.reorderAt} units
                      </p>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      needsAttention
                        ? 'bg-crimson/12 text-crimson border-crimson/20'
                        : 'bg-emerald/12 text-emerald border-emerald/20'
                    }`}>
                      {needsAttention ? 'Needs reorder' : 'Healthy stock'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => onAdjustInventory(item.sku, -1)}
                      className="h-10 w-10 rounded-xl border border-white/[0.08] bg-white/[0.03] text-white text-lg"
                    >
                      -
                    </button>
                    <div className="min-w-[120px] px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-center">
                      <p className="text-xs text-white/35 uppercase tracking-[0.18em]">Reorder qty</p>
                      <p className="text-white font-semibold">{item.reorderQty} units</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAdjustInventory(item.sku, 1)}
                      className="h-10 w-10 rounded-xl border border-white/[0.08] bg-white/[0.03] text-white text-lg"
                    >
                      +
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-1">Supplier desk</p>
              <h2 className="font-syne text-2xl font-bold text-white">Compare direct brand quotes</h2>
            </div>
            <Building2 className="text-white/35" size={18} />
          </div>

          <div className="space-y-4">
            {quotes.map((quote) => (
              <button
                key={quote.id}
                type="button"
                onClick={() => onSelectQuote(quote.id)}
                className={`w-full text-left rounded-2xl border p-4 transition-all ${
                  quote.selected
                    ? 'border-blue/40 bg-blue/[0.08] shadow-[0_16px_50px_rgba(37,99,235,0.12)]'
                    : 'border-white/[0.06] bg-[#0d1220]/80 hover:border-white/[0.14]'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-white font-semibold">{quote.supplier}</p>
                    <p className="text-sm text-white/45 mt-1">{quote.item}</p>
                  </div>
                  {quote.selected && <CheckCircle2 className="text-blue" size={18} />}
                </div>

                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                    <p className="text-white/35 text-[0.68rem] uppercase tracking-[0.18em] mb-1">MOQ</p>
                    <p className="text-white font-semibold">{quote.moq}</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                    <p className="text-white/35 text-[0.68rem] uppercase tracking-[0.18em] mb-1">Price</p>
                    <p className="text-white font-semibold">{formatCurrency(quote.price)}</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                    <p className="text-white/35 text-[0.68rem] uppercase tracking-[0.18em] mb-1">Margin Lift</p>
                    <p className="text-emerald font-semibold">+{quote.marginLift}%</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

function BrandDashboardView({
  requests,
  catalog,
  activity,
  filter,
  setFilter,
  onAdvanceRequest,
  onAdjustPromo,
  onToggleCatalog,
}) {
  const filteredRequests = filter === 'All'
    ? requests
    : requests.filter((request) => request.status === filter)

  const approvedRequests = requests.filter((request) => request.status === 'Approved').length
  const scheduledRequests = requests.filter((request) => request.status === 'Scheduled').length
  const activeSkus = catalog.filter((item) => item.live).length
  const promoBudget = catalog.reduce((total, item) => total + item.promo, 0)
  const featuredSku = catalog.reduce((best, item) => (
    item.live && item.promo > best.promo ? item : best
  ), catalog[0])

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <MetricCard
          icon={Store}
          label="Retailer Requests"
          value={String(requests.length)}
          detail="Direct buyer requests in the current queue"
          tone="bg-gold/15 text-gold"
        />
        <MetricCard
          icon={Truck}
          label="Scheduled Dispatches"
          value={String(scheduledRequests)}
          detail="Approved loads already moved into shipping"
          tone="bg-emerald/15 text-emerald"
        />
        <MetricCard
          icon={Boxes}
          label="Active SKU Listings"
          value={String(activeSkus)}
          detail="Products currently live for retailer ordering"
          tone="bg-blue/15 text-blue"
        />
        <MetricCard
          icon={Megaphone}
          label="Promo Budget"
          value={`${promoBudget}%`}
          detail="Combined retailer incentive budget across listed SKUs"
          tone="bg-violet/15 text-violet"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.5fr_0.9fr] gap-6">
        <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-1">Brand demand desk</p>
              <h2 className="font-syne text-2xl font-bold text-white">Approve retailer buying requests</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', ...REQUEST_STATUS_FLOW].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`px-3 py-2 rounded-xl text-sm border transition-colors ${
                    filter === status
                      ? 'bg-blue text-white border-blue'
                      : 'bg-white/[0.03] text-white/60 border-white/[0.08] hover:text-white'
                  }`}
                >
                  {status}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredRequests.map((request) => (
              <div
                key={request.id}
                className="rounded-2xl border border-white/[0.06] bg-[#0d1220]/80 p-4 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <p className="text-white font-semibold">{request.retailer}</p>
                    <span className={`px-3 py-1 rounded-full border text-xs font-semibold ${getRequestStatusStyle(request.status)}`}>
                      {request.status}
                    </span>
                  </div>
                  <p className="text-sm text-white/45 mb-1">{request.id} • {request.city} • {request.sku}</p>
                  <p className="text-sm text-white/35">
                    {request.cases} cases • {request.eta}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/35">Brand action</span>
                  <Button variant="secondary" onClick={() => onAdvanceRequest(request.id)}>
                    {request.status === 'Scheduled' ? 'Restart Request Flow' : 'Advance Request'}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ActivityPanel
          title="Recent brand events"
          activity={activity}
          highlightTitle="Featured live SKU"
          highlightBody={`${featuredSku.sku} is live at ${formatCurrency(featuredSku.price)} with a ${featuredSku.promo}% promo push. ${approvedRequests} requests are already approved this cycle.`}
          highlightTone="blue"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-6">
        <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-1">Catalog control</p>
              <h2 className="font-syne text-2xl font-bold text-white">Manage live SKU listings</h2>
            </div>
            <Package className="text-white/35" size={18} />
          </div>

          <div className="space-y-4">
            {catalog.map((item) => (
              <div key={item.id} className="rounded-2xl border border-white/[0.06] bg-[#0d1220]/80 p-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-white font-semibold">{item.sku}</p>
                    <p className="text-sm text-white/45 mt-1">
                      Base price {formatCurrency(item.price)} • Demand signal {item.demand}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleCatalog(item.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      item.live
                        ? 'bg-emerald/12 text-emerald border-emerald/20'
                        : 'bg-white/[0.04] text-white/55 border-white/[0.08]'
                    }`}
                  >
                    {item.live ? 'Live for retailers' : 'Paused listing'}
                  </button>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => onAdjustPromo(item.id, -1)}
                    className="h-10 w-10 rounded-xl border border-white/[0.08] bg-white/[0.03] text-white text-lg"
                  >
                    -
                  </button>
                  <div className="min-w-[120px] px-4 py-2.5 rounded-xl bg-white/[0.04] border border-white/[0.08] text-center">
                    <p className="text-xs text-white/35 uppercase tracking-[0.18em]">Promo push</p>
                    <p className="text-white font-semibold">{item.promo}%</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAdjustPromo(item.id, 1)}
                    className="h-10 w-10 rounded-xl border border-white/[0.08] bg-white/[0.03] text-white text-lg"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-white/[0.08] bg-white/[0.03] p-6 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-1">Fulfillment planner</p>
              <h2 className="font-syne text-2xl font-bold text-white">Retailer dispatch readiness</h2>
            </div>
            <Building2 className="text-white/35" size={18} />
          </div>

          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className="rounded-2xl border border-white/[0.06] bg-[#0d1220]/80 p-4">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-white font-semibold">{request.sku}</p>
                    <p className="text-sm text-white/45 mt-1">{request.retailer} • {request.city}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full border text-xs font-semibold ${getRequestStatusStyle(request.status)}`}>
                    {request.status}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                    <p className="text-white/35 text-[0.68rem] uppercase tracking-[0.18em] mb-1">Cases</p>
                    <p className="text-white font-semibold">{request.cases}</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                    <p className="text-white/35 text-[0.68rem] uppercase tracking-[0.18em] mb-1">Status</p>
                    <p className="text-white font-semibold">{request.status}</p>
                  </div>
                  <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] px-3 py-2">
                    <p className="text-white/35 text-[0.68rem] uppercase tracking-[0.18em] mb-1">Next step</p>
                    <p className="text-white font-semibold">{request.eta}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export function DashboardPage() {
  const [email, setEmail] = useState('')
  const [storeName, setStoreName] = useState('Patel Mart')
  const [role, setRole] = useState('retailer')
  const [session, setSession] = useState(null)
  const [password, setPassword] = useState('')
  const [authMode, setAuthMode] = useState('sign-in')
  const [authLoading, setAuthLoading] = useState(true)
  const [authPending, setAuthPending] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authMessage, setAuthMessage] = useState('')

  const [orders, setOrders] = useState(RETAILER_ORDERS)
  const [inventory, setInventory] = useState(RETAILER_INVENTORY)
  const [quotes, setQuotes] = useState(RETAILER_QUOTES)
  const [retailerActivity, setRetailerActivity] = useState(RETAILER_ACTIVITY)
  const [retailerFilter, setRetailerFilter] = useState('All')

  const [brandRequests, setBrandRequests] = useState(BRAND_REQUESTS)
  const [brandCatalog, setBrandCatalog] = useState(BRAND_CATALOG)
  const [brandActivity, setBrandActivity] = useState(BRAND_ACTIVITY)
  const [brandFilter, setBrandFilter] = useState('All')

  useEffect(() => {
    let isMounted = true

    const syncFromSession = (nextSession) => {
      if (!isMounted) return

      setSession(nextSession)

      if (nextSession) {
        const profile = getUserProfile(nextSession)
        setEmail(profile.email)
        setStoreName(profile.storeName)
        setRole(profile.role)
      }
    }

    const loadSession = async () => {
      const { data } = await supabase.auth.getSession()
      syncFromSession(data.session)
      if (isMounted) {
        setAuthLoading(false)
      }
    }

    loadSession()

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      syncFromSession(nextSession)
      setAuthLoading(false)
    })

    return () => {
      isMounted = false
      subscription.unsubscribe()
    }
  }, [])

  const saveRetailerActivity = (message) => {
    setRetailerActivity((current) => [message, ...current].slice(0, 6))
  }

  const saveBrandActivity = (message) => {
    setBrandActivity((current) => [message, ...current].slice(0, 6))
  }

  const updateSessionRole = async (nextRole) => {
    if (!session) return

    const normalizedRole = normalizeRole(nextRole)
    setAuthError('')
    setAuthMessage('')

    const { error } = await supabase.auth.updateUser({
      data: {
        role: normalizedRole,
        store_name: storeName,
      },
    })

    if (error) {
      setAuthError(error.message || 'Could not update dashboard type.')
      return
    }

    setRole(normalizedRole)
    setAuthMessage(`Switched to ${normalizedRole} dashboard.`)
  }

  const handleAuthSubmit = async (e) => {
    e.preventDefault()
    setAuthPending(true)
    setAuthError('')
    setAuthMessage('')

    try {
      if (!email || !password) {
        throw new Error('Email and password are required.')
      }

      if (authMode === 'sign-up') {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: {
              store_name: storeName || 'DirectTrade Workspace',
              role: normalizeRole(role),
            },
          },
        })

        if (error) {
          throw error
        }

        if (data.session) {
          const profile = getUserProfile(data.session)
          if (profile.role === 'brand') {
            saveBrandActivity(`Brand workspace created for ${profile.storeName}.`)
          } else {
            saveRetailerActivity(`Retailer workspace created for ${profile.storeName}.`)
          }
          setAuthMessage('Account created and signed in successfully.')
        } else {
          setAuthMessage('Account created. Check your inbox to verify your email, then sign in.')
          setAuthMode('sign-in')
        }
      } else {
        const { data, error } = await supabase.auth.signInWithPassword({
          email,
          password,
        })

        if (error) {
          throw error
        }

        const profile = getUserProfile(data.session)
        if (profile.role === 'brand') {
          saveBrandActivity(`Brand workspace opened for ${profile.storeName}.`)
        } else {
          saveRetailerActivity(`Retailer workspace opened for ${profile.storeName}.`)
        }
        setAuthMessage(isDemoMode ? 'Signed in using demo auth mode.' : 'Signed in successfully.')
      }
    } catch (error) {
      setAuthError(error.message || 'Authentication failed. Please try again.')
    } finally {
      setAuthPending(false)
    }
  }

  const handleOrderAdvance = (orderId) => {
    const currentOrder = orders.find((order) => order.id === orderId)
    if (!currentOrder) return

    const nextStatus = getNextStatus(currentOrder.status, ORDER_STATUS_FLOW)
    setOrders((current) => current.map((order) => (
      order.id === orderId ? { ...order, status: nextStatus } : order
    )))
    saveRetailerActivity(`${currentOrder.id} moved to ${nextStatus.toLowerCase()}.`)
  }

  const handleInventoryAdjust = (sku, delta) => {
    setInventory((current) => current.map((item) => {
      if (item.sku !== sku) return item
      return { ...item, reorderQty: Math.max(1, item.reorderQty + delta) }
    }))
    saveRetailerActivity(`Updated reorder plan for ${sku}.`)
  }

  const handleQuoteSelect = (quoteId) => {
    const chosenQuote = quotes.find((quote) => quote.id === quoteId)
    if (!chosenQuote) return

    setQuotes((current) => current.map((quote) => ({
      ...quote,
      selected: quote.id === quoteId,
    })))
    saveRetailerActivity(`Selected direct quote from ${chosenQuote.supplier}.`)
  }

  const handleRequestAdvance = (requestId) => {
    const currentRequest = brandRequests.find((request) => request.id === requestId)
    if (!currentRequest) return

    const nextStatus = getNextStatus(currentRequest.status, REQUEST_STATUS_FLOW)
    setBrandRequests((current) => current.map((request) => (
      request.id === requestId ? { ...request, status: nextStatus } : request
    )))
    saveBrandActivity(`${currentRequest.retailer} request moved to ${nextStatus.toLowerCase()}.`)
  }

  const handlePromoAdjust = (catalogId, delta) => {
    const currentItem = brandCatalog.find((item) => item.id === catalogId)
    if (!currentItem) return

    setBrandCatalog((current) => current.map((item) => (
      item.id === catalogId
        ? { ...item, promo: Math.max(0, item.promo + delta) }
        : item
    )))
    saveBrandActivity(`Adjusted promo push for ${currentItem.sku}.`)
  }

  const handleCatalogToggle = (catalogId) => {
    const currentItem = brandCatalog.find((item) => item.id === catalogId)
    if (!currentItem) return

    setBrandCatalog((current) => current.map((item) => (
      item.id === catalogId
        ? { ...item, live: !item.live }
        : item
    )))
    saveBrandActivity(`${currentItem.sku} is now ${currentItem.live ? 'paused' : 'live'} for retailers.`)
  }

  const handleSignOut = async () => {
    setAuthError('')
    setAuthMessage('')
    const { error } = await supabase.auth.signOut()
    if (error) {
      setAuthError(error.message || 'Could not sign out.')
      return
    }
    setSession(null)
    setPassword('')
  }

  const userProfile = getUserProfile(session)
  const isBrand = userProfile.role === 'brand'
  const loginTitle = role === 'brand' ? 'brand dashboard.' : 'retailer dashboard.'
  const loginFeatures = role === 'brand'
    ? [
        { title: 'Approve demand', detail: 'Move retailer requests from new to scheduled.' },
        { title: 'Manage catalog', detail: 'Pause or relist SKUs for retailer ordering.' },
        { title: 'Tune promos', detail: 'Increase or reduce promo push by product.' },
      ]
    : [
        { title: 'Track orders', detail: 'Move live sample orders from pending to delivered.' },
        { title: 'Plan inventory', detail: 'Adjust suggested reorder quantities by SKU.' },
        { title: 'Choose quotes', detail: 'Pick the best supplier offer and margin lift.' },
      ]

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white grid place-items-center px-6">
        <div className="text-center space-y-4">
          <LoaderCircle className="mx-auto animate-spin text-blue" size={36} />
          <div>
            <p className="font-syne text-2xl font-bold">Loading dashboard access</p>
            <p className="text-white/45 mt-2">Checking your Supabase session and workspace.</p>
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen bg-[#080c14] text-white px-[5%] py-10 relative overflow-hidden">
        <div className="grid-bg" />
        <div className="orb bg-blue/[0.16]" style={{ width: 540, height: 540, top: '-120px', right: '-120px' }} />
        <div className="orb bg-emerald/[0.14]" style={{ width: 420, height: 420, bottom: '-120px', left: '-80px' }} />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-12">
            <a href="/" className="font-syne font-extrabold text-[1.4rem] tracking-tight text-white">
              Direct<span className="text-blue">Trade</span>
            </a>
            <span className="text-xs uppercase tracking-[0.22em] text-white/35">Demo sandbox access</span>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div className="pt-4">
              <p className="section-tag">Interactive Product Demo</p>
              <h1 className="font-syne font-extrabold text-5xl md:text-6xl leading-[0.96] tracking-[-0.04em] mb-5">
                Sign in to your
                <span className="gradient-text"> {loginTitle}</span>
              </h1>
              <p className="max-w-xl text-white/55 text-lg leading-8 mb-8">
                This is a working sandbox with separate views for retailers and brands, so each side sees
                the workflows that actually matter to them.
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                {loginFeatures.map((feature) => (
                  <div key={feature.title} className="rounded-2xl border border-white/[0.08] bg-white/[0.04] p-5">
                    <p className="text-white font-semibold mb-2">{feature.title}</p>
                    <p className="text-sm text-white/50">{feature.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-white/[0.08] bg-[#0d1220]/88 backdrop-blur-2xl p-7 shadow-[0_20px_80px_rgba(0,0,0,0.45)]">
              <p className="text-xs uppercase tracking-[0.22em] text-blue mb-3">
                {isDemoMode ? 'Demo auth mode' : 'Supabase authentication'}
              </p>
              <h2 className="font-syne text-3xl font-bold text-white mb-2">
                {authMode === 'sign-up' ? 'Create your account' : 'Sign in to your workspace'}
              </h2>
              <p className="text-white/50 text-sm mb-6">
                {authMode === 'sign-up'
                  ? 'Create a Supabase account and save your retailer or brand dashboard type.'
                  : 'Use your Supabase credentials to access the dashboard.'}
              </p>

              <div className="grid grid-cols-2 gap-3 mb-5">
                {[
                  { id: 'sign-in', label: 'Sign In' },
                  { id: 'sign-up', label: 'Create Account' },
                ].map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => {
                      setAuthMode(mode.id)
                      setAuthError('')
                      setAuthMessage('')
                    }}
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-colors ${
                      authMode === mode.id
                        ? 'bg-blue text-white border-blue'
                        : 'bg-white/[0.04] text-white/65 border-white/[0.08] hover:text-white'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-white/60 mb-2">Work email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={role === 'brand' ? 'brand@company.com' : 'retailer@store.com'}
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.12] text-white placeholder:text-white/25 focus:outline-none focus:border-blue/60"
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-4 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.12] text-white placeholder:text-white/25 focus:outline-none focus:border-blue/60"
                  />
                </div>

                {authMode === 'sign-up' && (
                  <>
                    <div>
                      <label className="block text-sm text-white/60 mb-2">{role === 'brand' ? 'Brand name' : 'Store name'}</label>
                      <input
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        placeholder={role === 'brand' ? 'ITC Foods West Zone' : 'Patel Mart'}
                        className="w-full px-4 py-3 rounded-2xl bg-white/[0.05] border border-white/[0.12] text-white placeholder:text-white/25 focus:outline-none focus:border-blue/60"
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-white/60 mb-2">Dashboard type</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['retailer', 'brand'].map((roleOption) => (
                          <button
                            key={roleOption}
                            type="button"
                            onClick={() => setRole(roleOption)}
                            className={`rounded-2xl border px-4 py-3 text-sm font-semibold capitalize transition-colors ${
                              role === roleOption
                                ? 'bg-blue text-white border-blue'
                                : 'bg-white/[0.04] text-white/65 border-white/[0.08] hover:text-white'
                            }`}
                          >
                            {roleOption}
                          </button>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                <Button type="submit" variant="primary" disabled={authPending} className="w-full justify-center !py-3.5">
                  {authPending
                    ? 'Please wait...'
                    : authMode === 'sign-up'
                      ? `Create ${role === 'brand' ? 'Brand' : 'Retailer'} Account`
                      : 'Sign In'}
                  <ArrowRight size={16} />
                </Button>
              </form>

              {authError && <p className="text-crimson text-sm mt-4">{authError}</p>}
              {authMessage && <p className="text-emerald text-sm mt-4">{authMessage}</p>}

              <p className="text-xs text-white/30 mt-4">
                {isDemoMode
                  ? 'Supabase env is missing, so auth is running in local demo mode.'
                  : 'If email confirmation is enabled in Supabase, verify your email before signing in.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#080c14] text-white relative overflow-hidden">
      <div className="grid-bg" />
      <div className="orb bg-blue/[0.16]" style={{ width: 700, height: 700, top: '-260px', right: '-200px' }} />
      <div className="orb bg-violet/[0.12]" style={{ width: 520, height: 520, bottom: '-180px', left: '-120px' }} />

      <div className="relative z-10">
        <header className="px-[5%] pt-8 pb-5 border-b border-white/[0.06] bg-[#060912]/75 backdrop-blur-xl">
          <div className="max-w-7xl mx-auto flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <a href="/" className="font-syne font-extrabold text-[1.4rem] tracking-tight text-white">
                  Direct<span className="text-blue">Trade</span>
                </a>
                <span className="px-3 py-1 rounded-full bg-emerald/10 border border-emerald/20 text-emerald text-xs font-semibold">
                  Sandbox active
                </span>
                <div className="flex items-center gap-2">
                  {['retailer', 'brand'].map((roleOption) => (
                    <button
                      key={roleOption}
                      type="button"
                      onClick={() => updateSessionRole(roleOption)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border transition-colors ${
                        userProfile.role === roleOption
                          ? 'bg-blue text-white border-blue'
                          : 'bg-white/[0.04] text-white/55 border-white/[0.08] hover:text-white'
                      }`}
                    >
                      {roleOption}
                    </button>
                  ))}
                </div>
              </div>
              <h1 className="font-syne text-4xl md:text-5xl font-extrabold tracking-[-0.04em]">
                Welcome back, {userProfile.storeName}
              </h1>
              <p className="text-white/50 mt-2 max-w-2xl">
                {isBrand
                  ? 'You are viewing the brand workspace with retailer demand, catalog controls, and promo planning.'
                  : 'You are viewing the retailer workspace with buying activity, inventory planning, and quote comparison.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-3 rounded-2xl border border-white/[0.08] bg-white/[0.04]">
                <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-1">Signed in as</p>
                <p className="text-sm font-semibold text-white">{userProfile.email}</p>
              </div>
              <Button as="a" href="/" variant="secondary">
                Back to Landing
              </Button>
              <Button variant="ghost" onClick={handleSignOut}>
                <LogOut size={16} />
                Sign Out
              </Button>
            </div>
          </div>

          {(authError || authMessage) && (
            <div className="max-w-7xl mx-auto mt-4">
              {authError && (
                <p className="text-crimson text-sm">{authError}</p>
              )}
              {!authError && authMessage && (
                <p className="text-emerald text-sm">{authMessage}</p>
              )}
            </div>
          )}
        </header>

        <main className="px-[5%] py-8">
          {isBrand ? (
            <BrandDashboardView
              requests={brandRequests}
              catalog={brandCatalog}
              activity={brandActivity}
              filter={brandFilter}
              setFilter={setBrandFilter}
              onAdvanceRequest={handleRequestAdvance}
              onAdjustPromo={handlePromoAdjust}
              onToggleCatalog={handleCatalogToggle}
            />
          ) : (
            <RetailerDashboardView
              orders={orders}
              inventory={inventory}
              quotes={quotes}
              activity={retailerActivity}
              filter={retailerFilter}
              setFilter={setRetailerFilter}
              onAdvanceOrder={handleOrderAdvance}
              onAdjustInventory={handleInventoryAdjust}
              onSelectQuote={handleQuoteSelect}
            />
          )}
        </main>
      </div>
    </div>
  )
}
