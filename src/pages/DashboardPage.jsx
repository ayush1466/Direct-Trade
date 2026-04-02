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
  { id: '#DT-2041', item: 'Fortune Sunflower Oil 5L', supplier: 'Adani Wilmar Direct', status: 'Pending', eta: 'Confirming in 20 min', qtyLabel: '24 cans', value: 18600, profit: 2232 },
  { id: '#DT-2038', item: 'India Gate Basmati Rice 25kg', supplier: 'KRBL Foods', status: 'In Transit', eta: 'Arrives by 6:30 PM', qtyLabel: '18 bags', value: 22800, profit: 2736 },
  { id: '#DT-2035', item: 'Lizol Floor Cleaner 5L', supplier: 'Reckitt Pro Hub', status: 'Delivered', eta: 'Delivered at 11:45 AM', qtyLabel: '12 cans', value: 7200, profit: 864 },
  { id: '#DT-2032', item: 'Clinic Plus Family Pack', supplier: 'HUL Wholesale Connect', status: 'Pending', eta: 'Minimum order check pending', qtyLabel: '30 packs', value: 16400, profit: 1968 },
]

const RETAILER_INVENTORY = [
  { sku: 'Aashirvaad Atta 10kg', stock: 14, reorderAt: 18, reorderQty: 20 },
  { sku: 'Good Day Biscuit Carton', stock: 42, reorderAt: 30, reorderQty: 12 },
  { sku: 'Tata Tea Gold 1kg', stock: 9, reorderAt: 16, reorderQty: 18 },
]

const RETAILER_PRODUCTS = [
  {
    id: 'product-1',
    supplier: 'ITC Foods Direct',
    item: 'Aashirvaad Atta 10kg',
    minOrder: '20 bags',
    directPrice: 548,
    oldPrice: 612,
    marginLift: 11,
    selected: true,
  },
  {
    id: 'product-2',
    supplier: 'Regional FMCG Hub',
    item: 'Aashirvaad Atta 10kg',
    minOrder: '10 bags',
    directPrice: 572,
    oldPrice: 615,
    marginLift: 7,
    selected: false,
  },
  {
    id: 'product-3',
    supplier: 'Metro Brand Source',
    item: 'Tata Tea Gold 1kg',
    minOrder: '18 packs',
    directPrice: 608,
    oldPrice: 665,
    marginLift: 9,
    selected: false,
  },
  {
    id: 'product-4',
    supplier: 'HUL Wholesale Connect',
    item: 'Clinic Plus Family Pack',
    minOrder: '30 packs',
    directPrice: 547,
    oldPrice: 612,
    marginLift: 10,
    selected: false,
  },
]

const RETAILER_ACTIVITY = [
  'Today price check was refreshed for Patel Mart.',
  'Lizol order #DT-2035 was delivered successfully.',
  'A new direct price offer came from ITC Foods Direct.',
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
  'Patel Mart sent a fresh store order for Aashirvaad Atta.',
  'Sunfeast retailer support was increased for west zone stores.',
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

function getRoleLabel(role) {
  return role === 'brand' ? 'Brand / manufacturer' : 'Shop owner'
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
  if (status === 'Delivered') return 'border-emerald-200 bg-emerald-50 text-emerald-700'
  if (status === 'In Transit') return 'border-blue-200 bg-blue-50 text-blue-700'
  return 'border-amber-200 bg-amber-50 text-amber-700'
}

function getRequestStatusStyle(status) {
  if (status === 'Scheduled') return 'border-emerald-200 bg-emerald-50 text-emerald-700'
  if (status === 'Approved') return 'border-blue-200 bg-blue-50 text-blue-700'
  return 'border-amber-200 bg-amber-50 text-amber-700'
}

function getRetailerStatusLabel(status) {
  if (status === 'Pending') return 'Waiting for brand'
  if (status === 'In Transit') return 'On the way'
  if (status === 'Delivered') return 'Delivered'
  return status
}

function getBrandStatusLabel(status) {
  if (status === 'New') return 'New order'
  if (status === 'Approved') return 'Approved'
  if (status === 'Scheduled') return 'Ready to send'
  return status
}

function getOrderActionLabel(status) {
  if (status === 'Pending') return 'Mark as on the way'
  if (status === 'In Transit') return 'Mark as delivered'
  return 'Start demo again'
}

function getRequestActionLabel(status) {
  if (status === 'New') return 'Approve order'
  if (status === 'Approved') return 'Mark ready to send'
  return 'Start demo again'
}

function getDemandLabel(level) {
  if (level === 'High') return 'High shop demand'
  if (level === 'Medium') return 'Steady shop demand'
  return level
}

function parseMinOrderQuantity(value) {
  const match = value.match(/\d+/)
  return match ? Number(match[0]) : 1
}

function getNextOrderId(orders) {
  const maxId = orders.reduce((max, order) => {
    const numeric = Number(order.id.replace(/[^0-9]/g, ''))
    return Number.isFinite(numeric) ? Math.max(max, numeric) : max
  }, 2040)

  return `#DT-${maxId + 1}`
}

const dashboardPanelClass = 'rounded-[28px] border border-[#d5dfec] bg-[rgba(249,247,247,0.88)] p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(17,45,78,0.08)]'
const dashboardItemClass = 'rounded-2xl border border-[#d7dfeb] bg-white/95 p-4 shadow-[0_12px_32px_rgba(17,45,78,0.05)]'
const dashboardStatClass = 'rounded-xl border border-[#d7dfeb] bg-[#f3f6fb] px-3 py-2'
const dashboardInputClass = 'w-full px-4 py-3 rounded-2xl bg-white/90 border border-[#d5dfec] text-navy placeholder:text-[#8ca0bb] focus:outline-none focus:border-blue/50 focus:ring-2 focus:ring-blue/10'

function getFilterButtonClass(isActive) {
  return isActive
    ? 'bg-gradient-to-br from-blue via-[#4c7bb3] to-navy text-white border-blue shadow-[0_14px_34px_rgba(17,45,78,0.14)]'
    : 'bg-[#f3f6fb] text-[#5a708d] border-[#d5dfec] hover:text-navy hover:border-blue/35'
}

function MetricCard({ icon, label, value, detail, tone }) {
  const Icon = icon

  return (
    <div className="rounded-3xl border border-[#d5dfec] bg-white/92 p-5 shadow-[0_20px_60px_rgba(17,45,78,0.08)]">
      <div className="flex items-center justify-between mb-5">
        <div className={`h-12 w-12 rounded-2xl grid place-items-center ${tone}`}>
          <Icon size={20} />
        </div>
        <span className="text-[0.72rem] uppercase tracking-[0.18em] text-[#7890ae]">Live demo</span>
      </div>
      <p className="text-[#607593] text-xs uppercase tracking-[0.18em] mb-2">{label}</p>
      <p className="font-syne text-3xl font-extrabold text-navy mb-1">{value}</p>
      <p className="text-sm text-[#5a708d]">{detail}</p>
    </div>
  )
}

function ActivityPanel({ title, activity, highlightTitle, highlightBody, highlightTone = 'emerald' }) {
  const highlightStyles = {
    emerald: 'border-emerald-200 bg-emerald-50',
    blue: 'border-blue-200 bg-blue-50',
  }

  return (
    <div className={dashboardPanelClass}>
      <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Activity feed</p>
      <h2 className="font-syne text-2xl font-bold text-navy mb-5">{title}</h2>

      <div className="space-y-3 mb-5">
        {activity.map((item, index) => (
          <div key={`${item}-${index}`} className={dashboardItemClass}>
            <div className="flex items-start gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-blue" />
              <p className="text-sm leading-6 text-[#294567]">{item}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={`rounded-2xl border p-4 ${highlightStyles[highlightTone]}`}>
        <p className="text-sm font-semibold text-navy mb-1">{highlightTitle}</p>
        <p className="text-sm leading-6 text-[#294567]">{highlightBody}</p>
      </div>
    </div>
  )
}

function FriendlyGuide({ eyebrow, title, description, steps, highlightTitle, highlightBody, highlightTone = 'blue' }) {
  const highlightStyles = {
    emerald: 'border-emerald-200 bg-emerald-50',
    blue: 'border-blue-200 bg-[#eef4fb]',
    amber: 'border-amber-200 bg-amber-50',
  }

  return (
    <section className="grid grid-cols-1 xl:grid-cols-[1.4fr_0.9fr] gap-6">
      <div className={dashboardPanelClass}>
        <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">{eyebrow}</p>
        <h2 className="font-syne text-3xl font-bold text-navy mb-3">{title}</h2>
        <p className="max-w-3xl text-[1rem] leading-7 text-[#4f6582] mb-6">{description}</p>

        <div className="grid gap-3 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-2xl border border-[#d7dfeb] bg-white/95 p-4 shadow-[0_12px_28px_rgba(17,45,78,0.04)]">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#eef4fb] font-syne text-sm font-bold text-blue">
                0{index + 1}
              </div>
              <p className="mb-2 text-base font-semibold text-navy">{step.title}</p>
              <p className="text-sm leading-6 text-[#5a708d]">{step.detail}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={`${dashboardPanelClass} ${highlightStyles[highlightTone]}`}>
        <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Quick summary</p>
        <h3 className="font-syne text-2xl font-bold text-navy mb-3">{highlightTitle}</h3>
        <p className="text-sm leading-7 text-[#294567]">{highlightBody}</p>
      </div>
    </section>
  )
}

function RetailerDashboardView({
  orders,
  inventory,
  products,
  activity,
  filter,
  setFilter,
  onAdvanceOrder,
  onAdjustInventory,
  onSelectProduct,
  onDemoOrder,
}) {
  const filteredOrders = filter === 'All'
    ? orders
    : orders.filter((order) => order.status === filter)

  const deliveredOrders = orders.filter((order) => order.status === 'Delivered').length
  const pendingOrders = orders.filter((order) => order.status === 'Pending').length
  const recoveredMargin = orders.reduce((total, order) => {
    if (order.status !== 'Delivered') return total
    return total + order.profit
  }, 0)
  const lowStockItems = inventory.filter((item) => item.stock <= item.reorderAt).length
  const selectedProduct = products.find((product) => product.selected) || products[0]
  const retailerGuideSteps = [
    {
      title: 'See today\'s direct price',
      detail: 'Check product price, minimum order, and supplier name without calling multiple middlemen.',
    },
    {
      title: 'Pick the best deal',
      detail: 'Choose the brand offer that gives you a better buying price and better profit.',
    },
    {
      title: 'Track order and profit',
      detail: 'See if your order is waiting, on the way, or delivered and watch your extra profit grow.',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <FriendlyGuide
        eyebrow="Retail shop helper"
        title="Buy fast, see clear prices, and know your extra profit."
        description="This page is built for shop owners who want simple buying. First compare direct brand prices, then choose the best order, and keep an eye on how much extra profit you are making by buying without middlemen."
        steps={retailerGuideSteps}
        highlightTitle="What matters most today"
        highlightBody={`Best live deal: ${selectedProduct.item} from ${selectedProduct.supplier} at ${formatCurrency(selectedProduct.directPrice)}. Minimum order is ${selectedProduct.minOrder}, and the expected extra profit is +${selectedProduct.marginLift}%.`}
        highlightTone="emerald"
      />

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <MetricCard
          icon={BadgeIndianRupee}
          label="Extra profit made"
          value={formatCurrency(recoveredMargin || 21800)}
          detail="Profit kept by buying direct from brands this week"
          tone="border border-emerald-100 bg-emerald-50 text-emerald-700"
        />
        <MetricCard
          icon={ShoppingCart}
          label="Orders waiting"
          value={String(pendingOrders)}
          detail="Orders still waiting for brand confirmation"
          tone="border border-amber-100 bg-amber-50 text-amber-700"
        />
        <MetricCard
          icon={Truck}
          label="Orders delivered"
          value={String(deliveredOrders)}
          detail="Direct brand orders completed so far"
          tone="border border-blue-100 bg-blue-50 text-blue-700"
        />
        <MetricCard
          icon={Boxes}
          label="Products to restock"
          value={String(lowStockItems)}
          detail="Products that may run short in the shop"
          tone="border border-violet-100 bg-violet-50 text-violet-700"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.5fr_0.9fr] gap-6">
        <div className={dashboardPanelClass}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Orders from brands</p>
              <h2 className="font-syne text-2xl font-bold text-navy">See what you ordered and what happens next</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', ...ORDER_STATUS_FLOW].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`px-3 py-2 rounded-xl text-sm border transition-all ${getFilterButtonClass(filter === status)}`}
                >
                  {status === 'All' ? 'All orders' : getRetailerStatusLabel(status)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredOrders.map((order) => (
              <div
                key={order.id}
                className={`${dashboardItemClass} flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <p className="text-navy font-semibold">{order.item}</p>
                    <span className={`px-3 py-1 rounded-full border text-xs font-semibold ${getOrderStatusStyle(order.status)}`}>
                      {getRetailerStatusLabel(order.status)}
                    </span>
                  </div>
                  <p className="text-sm text-[#5a708d] mb-1">{order.id} - Brand: {order.supplier}</p>
                  <p className="text-sm text-[#607593]">
                    {order.qtyLabel} - Total price {formatCurrency(order.value)} - Extra profit {formatCurrency(order.profit)} - {order.eta}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#607593]">Next step</span>
                  <Button variant="secondary" onClick={() => onAdvanceOrder(order.id)}>
                    {getOrderActionLabel(order.status)}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ActivityPanel
          title="Simple updates for your shop"
          activity={activity}
          highlightTitle="Best deal selected today"
          highlightBody={`${selectedProduct.item} is currently best from ${selectedProduct.supplier}. Your buying price is ${formatCurrency(selectedProduct.directPrice)} per unit, minimum order is ${selectedProduct.minOrder}, and expected extra profit is +${selectedProduct.marginLift}%.`}
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-6">
        <div className={dashboardPanelClass}>
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Restock helper</p>
              <h2 className="font-syne text-2xl font-bold text-navy">Products that may need buying soon</h2>
            </div>
            <Package className="text-[#7890ae]" size={18} />
          </div>

          <div className="space-y-4">
            {inventory.map((item) => {
              const needsAttention = item.stock <= item.reorderAt

              return (
                <div key={item.sku} className={dashboardItemClass}>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <p className="text-navy font-semibold">{item.sku}</p>
                      <p className="text-sm text-[#5a708d] mt-1">
                        In your shop: {item.stock} units - Restock when it goes below {item.reorderAt} units
                      </p>
                    </div>

                    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      needsAttention
                        ? 'border-rose-200 bg-rose-50 text-rose-700'
                        : 'border-emerald-200 bg-emerald-50 text-emerald-700'
                    }`}>
                      {needsAttention ? 'Buy again soon' : 'Stock looks fine'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 mt-4">
                    <button
                      type="button"
                      onClick={() => onAdjustInventory(item.sku, -1)}
                      className="h-10 w-10 rounded-xl border border-[#d5dfec] bg-[#f3f6fb] text-navy text-lg transition-colors hover:border-blue/35 hover:bg-white"
                    >
                      -
                    </button>
                    <div className="min-w-[120px] px-4 py-2.5 rounded-xl bg-[#f3f6fb] border border-[#d7dfeb] text-center">
                      <p className="text-xs text-[#607593] uppercase tracking-[0.18em]">Suggested buy qty</p>
                      <p className="text-navy font-semibold">{item.reorderQty} units</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onAdjustInventory(item.sku, 1)}
                      className="h-10 w-10 rounded-xl border border-[#d5dfec] bg-[#f3f6fb] text-navy text-lg transition-colors hover:border-blue/35 hover:bg-white"
                    >
                      +
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        <div className={dashboardPanelClass}>
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Items you can order now</p>
              <h2 className="font-syne text-2xl font-bold text-navy">See products, compare prices, and place a demo order</h2>
            </div>
            <Building2 className="text-[#7890ae]" size={18} />
          </div>

          <p className="mb-4 text-sm leading-6 text-[#5a708d]">
            Each card shows the direct brand price, the usual middleman price, and the extra profit you can keep. Use "Demo order now" to add it straight into your orders.
          </p>

          <div className="space-y-4">
            {products.map((product) => (
              <div
                key={product.id}
                className={`w-full text-left rounded-2xl border p-4 transition-all ${
                  product.selected
                    ? 'border-blue-300 bg-[#eef4fb] shadow-[0_16px_50px_rgba(63,114,175,0.14)]'
                    : 'border-[#d7dfeb] bg-white/95 hover:border-blue/35'
                }`}
              >
                <div className="mb-3 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-navy font-semibold">{product.item}</p>
                    <p className="text-sm text-[#5a708d] mt-1">Brand: {product.supplier}</p>
                  </div>
                  {product.selected && <CheckCircle2 className="text-blue" size={18} />}
                </div>

                <div className="grid grid-cols-2 gap-3 text-sm md:grid-cols-4">
                  <div className={dashboardStatClass}>
                    <p className="text-[#607593] text-[0.68rem] uppercase tracking-[0.18em] mb-1">Minimum order</p>
                    <p className="text-navy font-semibold">{product.minOrder}</p>
                  </div>
                  <div className={dashboardStatClass}>
                    <p className="text-[#607593] text-[0.68rem] uppercase tracking-[0.18em] mb-1">Your buying price</p>
                    <p className="text-navy font-semibold">{formatCurrency(product.directPrice)}</p>
                  </div>
                  <div className={dashboardStatClass}>
                    <p className="text-[#607593] text-[0.68rem] uppercase tracking-[0.18em] mb-1">Usual market price</p>
                    <p className="text-navy font-semibold">{formatCurrency(product.oldPrice)}</p>
                  </div>
                  <div className={dashboardStatClass}>
                    <p className="text-[#607593] text-[0.68rem] uppercase tracking-[0.18em] mb-1">Extra profit</p>
                    <p className="font-semibold text-emerald-600">+{product.marginLift}%</p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-3">
                  <Button variant="secondary" onClick={() => onSelectProduct(product.id)}>
                    {product.selected ? 'Best deal selected' : 'Select this deal'}
                  </Button>
                  <Button variant="primary" onClick={() => onDemoOrder(product.id)}>
                    Demo order now
                  </Button>
                </div>
              </div>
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
  const brandGuideSteps = [
    {
      title: 'See new store orders first',
      detail: 'Check which shop wants what product and how many cases are needed.',
    },
    {
      title: 'Keep product prices clear',
      detail: 'Show simple prices and minimum order so retailers can buy confidently.',
    },
    {
      title: 'Move orders to dispatch fast',
      detail: 'Approve the order, prepare stock, and mark it ready to send.',
    },
  ]

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <FriendlyGuide
        eyebrow="Brand and manufacturer helper"
        title="Make it easy for retailers to understand price, order size, and delivery."
        description="This view is designed for brands and manufacturers who want more direct orders from shops. Keep prices clear, approve store orders quickly, and give retailers a simple buying experience."
        steps={brandGuideSteps}
        highlightTitle="What retailers need from you"
        highlightBody={`${featuredSku.sku} is live at ${formatCurrency(featuredSku.price)}. Keep the minimum order easy to understand, keep the product available, and help stores feel confident buying directly from your team.`}
        highlightTone="blue"
      />

      <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
        <MetricCard
          icon={Store}
          label="Store orders waiting"
          value={String(requests.length)}
          detail="Store orders that need your team to check"
          tone="border border-amber-100 bg-amber-50 text-amber-700"
        />
        <MetricCard
          icon={Truck}
          label="Orders ready to send"
          value={String(scheduledRequests)}
          detail="Approved store orders moved into dispatch"
          tone="border border-emerald-100 bg-emerald-50 text-emerald-700"
        />
        <MetricCard
          icon={Boxes}
          label="Products live now"
          value={String(activeSkus)}
          detail="Products shops can currently order directly"
          tone="border border-blue-100 bg-blue-50 text-blue-700"
        />
        <MetricCard
          icon={Megaphone}
          label="Retailer support"
          value={`${promoBudget}%`}
          detail="Extra support given to help shops order faster"
          tone="border border-violet-100 bg-violet-50 text-violet-700"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1.5fr_0.9fr] gap-6">
        <div className={dashboardPanelClass}>
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Store orders</p>
              <h2 className="font-syne text-2xl font-bold text-navy">Approve shop orders and move them forward</h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', ...REQUEST_STATUS_FLOW].map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setFilter(status)}
                  className={`px-3 py-2 rounded-xl text-sm border transition-all ${getFilterButtonClass(filter === status)}`}
                >
                  {status === 'All' ? 'All store orders' : getBrandStatusLabel(status)}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filteredRequests.map((request) => (
              <div
                key={request.id}
                className={`${dashboardItemClass} flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-2">
                    <p className="text-navy font-semibold">{request.retailer}</p>
                    <span className={`px-3 py-1 rounded-full border text-xs font-semibold ${getRequestStatusStyle(request.status)}`}>
                      {getBrandStatusLabel(request.status)}
                    </span>
                  </div>
                  <p className="text-sm text-[#5a708d] mb-1">{request.id} - {request.city} - Product: {request.sku}</p>
                  <p className="text-sm text-[#607593]">
                    {request.cases} cases - {request.eta}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.2em] text-[#607593]">Next step</span>
                  <Button variant="secondary" onClick={() => onAdvanceRequest(request.id)}>
                    {getRequestActionLabel(request.status)}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <ActivityPanel
          title="Latest updates for your team"
          activity={activity}
          highlightTitle="Product getting strong retailer interest"
          highlightBody={`${featuredSku.sku} is live at ${formatCurrency(featuredSku.price)} with ${featuredSku.promo}% retailer support. ${approvedRequests} store orders are already approved in this cycle.`}
          highlightTone="blue"
        />
      </section>

      <section className="grid grid-cols-1 xl:grid-cols-[1fr_1fr] gap-6">
        <div className={dashboardPanelClass}>
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Product list for shops</p>
              <h2 className="font-syne text-2xl font-bold text-navy">Keep prices simple and products live</h2>
            </div>
            <Package className="text-[#7890ae]" size={18} />
          </div>

          <p className="mb-4 text-sm leading-6 text-[#5a708d]">
            Retailers buy faster when your price is clear and the order size is easy to understand. Keep your important products live here.
          </p>

          <div className="space-y-4">
            {catalog.map((item) => (
              <div key={item.id} className={dashboardItemClass}>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <p className="text-navy font-semibold">{item.sku}</p>
                    <p className="text-sm text-[#5a708d] mt-1">
                      Direct selling price {formatCurrency(item.price)} - {getDemandLabel(item.demand)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleCatalog(item.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                      item.live
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                        : 'bg-[#f3f6fb] text-[#607593] border-[#d5dfec]'
                    }`}
                  >
                    {item.live ? 'Visible to retailers' : 'Not visible right now'}
                  </button>
                </div>

                <div className="flex items-center gap-3 mt-4">
                  <button
                    type="button"
                    onClick={() => onAdjustPromo(item.id, -1)}
                    className="h-10 w-10 rounded-xl border border-[#d5dfec] bg-[#f3f6fb] text-navy text-lg transition-colors hover:border-blue/35 hover:bg-white"
                    >
                      -
                    </button>
                  <div className="min-w-[120px] px-4 py-2.5 rounded-xl bg-[#f3f6fb] border border-[#d7dfeb] text-center">
                    <p className="text-xs text-[#607593] uppercase tracking-[0.18em]">Retailer support</p>
                    <p className="text-navy font-semibold">{item.promo}%</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onAdjustPromo(item.id, 1)}
                    className="h-10 w-10 rounded-xl border border-[#d5dfec] bg-[#f3f6fb] text-navy text-lg transition-colors hover:border-blue/35 hover:bg-white"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={dashboardPanelClass}>
          <div className="flex items-center justify-between gap-4 mb-5">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Dispatch summary</p>
              <h2 className="font-syne text-2xl font-bold text-navy">What your team needs to send next</h2>
            </div>
            <Building2 className="text-[#7890ae]" size={18} />
          </div>

          <div className="space-y-4">
            {requests.map((request) => (
              <div key={request.id} className={dashboardItemClass}>
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <p className="text-navy font-semibold">{request.sku}</p>
                    <p className="text-sm text-[#5a708d] mt-1">Store: {request.retailer} - {request.city}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full border text-xs font-semibold ${getRequestStatusStyle(request.status)}`}>
                    {getBrandStatusLabel(request.status)}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-sm">
                  <div className={dashboardStatClass}>
                    <p className="text-[#607593] text-[0.68rem] uppercase tracking-[0.18em] mb-1">Cases</p>
                    <p className="text-navy font-semibold">{request.cases}</p>
                  </div>
                  <div className={dashboardStatClass}>
                    <p className="text-[#607593] text-[0.68rem] uppercase tracking-[0.18em] mb-1">Order stage</p>
                    <p className="text-navy font-semibold">{getBrandStatusLabel(request.status)}</p>
                  </div>
                  <div className={dashboardStatClass}>
                    <p className="text-[#607593] text-[0.68rem] uppercase tracking-[0.18em] mb-1">Dispatch note</p>
                    <p className="text-navy font-semibold">{request.eta}</p>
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
  const [products, setProducts] = useState(RETAILER_PRODUCTS)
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
    setAuthMessage(`Switched to ${getRoleLabel(normalizedRole)} view.`)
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
            saveBrandActivity(`Brand account created for ${profile.storeName}.`)
          } else {
            saveRetailerActivity(`Shop account created for ${profile.storeName}.`)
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
          saveBrandActivity(`Brand account opened for ${profile.storeName}.`)
        } else {
          saveRetailerActivity(`Shop account opened for ${profile.storeName}.`)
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
    saveRetailerActivity(`${currentOrder.item} moved to ${getRetailerStatusLabel(nextStatus).toLowerCase()}.`)
  }

  const handleInventoryAdjust = (sku, delta) => {
    setInventory((current) => current.map((item) => {
      if (item.sku !== sku) return item
      return { ...item, reorderQty: Math.max(1, item.reorderQty + delta) }
    }))
    saveRetailerActivity(`Updated buy-again plan for ${sku}.`)
  }

  const handleProductSelect = (productId) => {
    const chosenProduct = products.find((product) => product.id === productId)
    if (!chosenProduct) return

    setProducts((current) => current.map((product) => ({
      ...product,
      selected: product.id === productId,
    })))
    saveRetailerActivity(`Selected the best direct deal from ${chosenProduct.supplier}.`)
  }

  const handleDemoOrder = (productId) => {
    const chosenProduct = products.find((product) => product.id === productId)
    if (!chosenProduct) return

    const orderQuantity = parseMinOrderQuantity(chosenProduct.minOrder)
    const orderValue = chosenProduct.directPrice * orderQuantity
    const expectedProfit = Math.round(orderValue * (chosenProduct.marginLift / 100))

    setProducts((current) => current.map((product) => ({
      ...product,
      selected: product.id === productId,
    })))

    setOrders((current) => ([
      {
        id: getNextOrderId(current),
        item: chosenProduct.item,
        supplier: chosenProduct.supplier,
        status: 'Pending',
        eta: 'Demo order placed just now',
        qtyLabel: chosenProduct.minOrder,
        value: orderValue,
        profit: expectedProfit,
      },
      ...current,
    ]))

    saveRetailerActivity(`Demo order placed for ${chosenProduct.item} from ${chosenProduct.supplier}.`)
  }

  const handleRequestAdvance = (requestId) => {
    const currentRequest = brandRequests.find((request) => request.id === requestId)
    if (!currentRequest) return

    const nextStatus = getNextStatus(currentRequest.status, REQUEST_STATUS_FLOW)
    setBrandRequests((current) => current.map((request) => (
      request.id === requestId ? { ...request, status: nextStatus } : request
    )))
    saveBrandActivity(`${currentRequest.retailer} order moved to ${getBrandStatusLabel(nextStatus).toLowerCase()}.`)
  }

  const handlePromoAdjust = (catalogId, delta) => {
    const currentItem = brandCatalog.find((item) => item.id === catalogId)
    if (!currentItem) return

    setBrandCatalog((current) => current.map((item) => (
      item.id === catalogId
        ? { ...item, promo: Math.max(0, item.promo + delta) }
        : item
    )))
    saveBrandActivity(`Adjusted retailer support for ${currentItem.sku}.`)
  }

  const handleCatalogToggle = (catalogId) => {
    const currentItem = brandCatalog.find((item) => item.id === catalogId)
    if (!currentItem) return

    setBrandCatalog((current) => current.map((item) => (
      item.id === catalogId
        ? { ...item, live: !item.live }
        : item
    )))
    saveBrandActivity(`${currentItem.sku} is now ${currentItem.live ? 'hidden from retailers' : 'visible to retailers'}.`)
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
  const loginTitle = role === 'brand' ? 'brand dashboard.' : 'shop owner dashboard.'
  const loginFeatures = role === 'brand'
    ? [
        { title: 'Check shop orders', detail: 'See what stores want and approve orders quickly.' },
        { title: 'Keep prices simple', detail: 'Show products clearly so retailers can buy faster.' },
        { title: 'Support retailers', detail: 'Increase or reduce retailer support by product.' },
      ]
    : [
        { title: 'See direct prices', detail: 'Compare brand prices and order size in one place.' },
        { title: 'Track extra profit', detail: 'See how much more you keep by buying direct.' },
        { title: 'Buy again easily', detail: 'Use simple restock suggestions for your shop.' },
      ]

  if (authLoading) {
    return (
      <div className="min-h-screen grid place-items-center px-6 text-navy">
        <div className="text-center space-y-4">
          <LoaderCircle className="mx-auto animate-spin text-blue" size={36} />
          <div>
            <p className="font-syne text-2xl font-bold">Loading dashboard access</p>
            <p className="text-[#5a708d] mt-2">Checking your sign-in and opening your dashboard.</p>
          </div>
        </div>
      </div>
    )
  }

  if (!session) {
    return (
      <div className="min-h-screen px-[5%] py-10 relative overflow-hidden text-navy">
        <div className="grid-bg" />
        <div className="orb bg-blue/10" style={{ width: 540, height: 540, top: '-120px', right: '-120px' }} />
        <div className="orb bg-mist/80" style={{ width: 420, height: 420, bottom: '-120px', left: '-80px' }} />

        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="flex items-center justify-between gap-4 mb-12">
            <a href="/" className="font-syne font-extrabold text-[1.4rem] tracking-tight text-navy">
              Direct<span className="text-blue">Trade</span>
            </a>
            <span className="text-xs uppercase tracking-[0.22em] text-[#607593]">Demo sandbox access</span>
          </div>

          <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
            <div className="pt-4">
              <p className="section-tag">Interactive Product Demo</p>
              <h1 className="font-syne font-extrabold text-5xl md:text-6xl leading-[0.96] tracking-[-0.04em] mb-5">
                Sign in to your
                <span className="gradient-text"> {loginTitle}</span>
              </h1>
              <p className="max-w-xl text-[#5a708d] text-lg leading-8 mb-8">
                This demo keeps things simple. Retailers can see product prices, order directly, and track extra profit.
                Brands can see store orders, keep products live, and send stock faster.
              </p>

              <div className="grid sm:grid-cols-3 gap-4">
                {loginFeatures.map((feature) => (
                  <div key={feature.title} className="rounded-2xl border border-[#d5dfec] bg-white/85 p-5 shadow-[0_12px_32px_rgba(17,45,78,0.05)]">
                    <p className="text-navy font-semibold mb-2">{feature.title}</p>
                    <p className="text-sm text-[#5a708d]">{feature.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[28px] border border-[#d5dfec] bg-[rgba(249,247,247,0.92)] backdrop-blur-2xl p-7 shadow-[0_24px_80px_rgba(17,45,78,0.12)]">
              <p className="text-xs uppercase tracking-[0.22em] text-blue mb-3">
                {isDemoMode ? 'Demo auth mode' : 'Supabase authentication'}
              </p>
              <h2 className="font-syne text-3xl font-bold text-navy mb-2">
                {authMode === 'sign-up' ? 'Create your account' : 'Sign in to continue'}
              </h2>
              <p className="text-[#5a708d] text-sm mb-6">
                {authMode === 'sign-up'
                  ? 'Create an account and choose whether you are a shop owner or a brand.'
                  : 'Use your email and password to open your dashboard.'}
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
                    className={`rounded-2xl border px-4 py-3 text-sm font-semibold transition-all ${getFilterButtonClass(authMode === mode.id)}`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm text-[#5a708d] mb-2">Work email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={role === 'brand' ? 'brand@company.com' : 'retailer@store.com'}
                    className={dashboardInputClass}
                  />
                </div>

                <div>
                  <label className="block text-sm text-[#5a708d] mb-2">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className={dashboardInputClass}
                  />
                </div>

                {authMode === 'sign-up' && (
                  <>
                    <div>
                      <label className="block text-sm text-[#5a708d] mb-2">{role === 'brand' ? 'Brand name' : 'Store name'}</label>
                      <input
                        value={storeName}
                        onChange={(e) => setStoreName(e.target.value)}
                        placeholder={role === 'brand' ? 'ITC Foods West Zone' : 'Patel Mart'}
                        className={dashboardInputClass}
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-[#5a708d] mb-2">I am signing up as</label>
                      <div className="grid grid-cols-2 gap-3">
                        {['retailer', 'brand'].map((roleOption) => (
                          <button
                            key={roleOption}
                            type="button"
                            onClick={() => setRole(roleOption)}
                            className={`rounded-2xl border px-4 py-3 text-sm font-semibold capitalize transition-all ${getFilterButtonClass(role === roleOption)}`}
                          >
                            {getRoleLabel(roleOption)}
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
                      ? `Create ${role === 'brand' ? 'Brand' : 'Shop'} Account`
                      : 'Sign In'}
                  <ArrowRight size={16} />
                </Button>
              </form>

              {authError && <p className="text-crimson text-sm mt-4">{authError}</p>}
              {authMessage && <p className="text-emerald-700 text-sm mt-4">{authMessage}</p>}

              <p className="text-xs text-[#7890ae] mt-4">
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
    <div className="min-h-screen relative overflow-hidden text-navy">
      <div className="grid-bg" />
      <div className="orb bg-blue/10" style={{ width: 700, height: 700, top: '-260px', right: '-200px' }} />
      <div className="orb bg-mist/80" style={{ width: 520, height: 520, bottom: '-180px', left: '-120px' }} />

      <div className="relative z-10">
        <header className="px-[5%] pt-8 pb-5 border-b border-[#d5dfec] bg-[rgba(249,247,247,0.72)] backdrop-blur-xl">
          <div className="max-w-7xl mx-auto flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-3">
                <a href="/" className="font-syne font-extrabold text-[1.4rem] tracking-tight text-navy">
                  Direct<span className="text-blue">Trade</span>
                </a>
                <span className="px-3 py-1 rounded-full border border-emerald-200 bg-emerald-50 text-emerald-700 text-xs font-semibold">
                  Demo active
                </span>
                <div className="flex items-center gap-2">
                  {['retailer', 'brand'].map((roleOption) => (
                    <button
                      key={roleOption}
                      type="button"
                      onClick={() => updateSessionRole(roleOption)}
                      className={`px-3 py-1 rounded-full text-xs font-semibold capitalize border transition-all ${getFilterButtonClass(userProfile.role === roleOption)}`}
                    >
                      {getRoleLabel(roleOption)}
                    </button>
                  ))}
                </div>
              </div>
              <h1 className="font-syne text-4xl md:text-5xl font-extrabold tracking-[-0.04em] text-navy">
                Welcome back, {userProfile.storeName}
              </h1>
              <p className="text-[#5a708d] mt-2 max-w-2xl">
                {isBrand
                  ? 'You can now review store orders, keep product prices easy to understand, and move dispatch faster.'
                  : 'You can now compare direct prices, order from brands, and see how much extra profit you keep.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="px-4 py-3 rounded-2xl border border-[#d5dfec] bg-white/85 shadow-[0_10px_28px_rgba(17,45,78,0.05)]">
                <p className="text-xs uppercase tracking-[0.2em] text-[#607593] mb-1">Signed in as</p>
                <p className="text-sm font-semibold text-navy">{userProfile.email}</p>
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
                <p className="text-emerald-700 text-sm">{authMessage}</p>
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
              products={products}
              activity={retailerActivity}
              filter={retailerFilter}
              setFilter={setRetailerFilter}
              onAdvanceOrder={handleOrderAdvance}
              onAdjustInventory={handleInventoryAdjust}
              onSelectProduct={handleProductSelect}
              onDemoOrder={handleDemoOrder}
            />
          )}
        </main>
      </div>
    </div>
  )
}
