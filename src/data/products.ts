export type ProductStatus = 'Published' | 'Draft' | 'Archived'

export type Product = {
  id: string
  name: string
  category: string
  price: number
  stock: number
  sku: string
  status: ProductStatus
  imageUrl: string
  description: string
  updatedAt: string
}

const STORAGE_KEY = 'travelx-admin-products'

const seedProducts: Product[] = [
  {
    id: 'prd-1001',
    name: 'Alpine Explorer Backpack',
    category: 'Travel Gear',
    price: 129,
    stock: 18,
    sku: 'TX-1001',
    status: 'Published',
    imageUrl: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80',
    description: 'Water-resistant daypack designed for city breaks, mountain hikes, and carry-on travel.',
    updatedAt: '2026-08-24T10:30:00.000Z',
  },
  {
    id: 'prd-1002',
    name: 'Cloudlight Travel Pillow',
    category: 'Accessories',
    price: 39,
    stock: 42,
    sku: 'TX-1002',
    status: 'Published',
    imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    description: 'Compact memory foam neck pillow with a breathable cover and snap closure.',
    updatedAt: '2026-08-23T16:45:00.000Z',
  },
  {
    id: 'prd-1003',
    name: 'Nomad Carry-On Suitcase',
    category: 'Luggage',
    price: 249,
    stock: 9,
    sku: 'TX-1003',
    status: 'Draft',
    imageUrl: 'https://images.unsplash.com/photo-1544198365-f5d60b6d8190?auto=format&fit=crop&w=1200&q=80',
    description: 'Hard-shell carry-on with spinner wheels, TSA lock, and laptop compartment.',
    updatedAt: '2026-08-20T08:15:00.000Z',
  },
  {
    id: 'prd-1004',
    name: 'Route Finder Power Bank',
    category: 'Electronics',
    price: 59,
    stock: 27,
    sku: 'TX-1004',
    status: 'Archived',
    imageUrl: 'https://images.unsplash.com/photo-1609592806596-4d5c5a3b1d3b?auto=format&fit=crop&w=1200&q=80',
    description: 'Fast-charging battery pack with dual USB-C output and travel-ready size.',
    updatedAt: '2026-08-18T12:00:00.000Z',
  },
]

function isBrowser() {
  return typeof window !== 'undefined'
}

function cloneProducts(products: Product[]) {
  return products.map((product) => ({ ...product }))
}

export function getSeedProducts() {
  return cloneProducts(seedProducts)
}

export function loadProducts() {
  if (!isBrowser()) {
    return getSeedProducts()
  }

  const raw = window.localStorage.getItem(STORAGE_KEY)

  if (!raw) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts))
    return getSeedProducts()
  }

  try {
    const parsed = JSON.parse(raw) as Product[]

    if (!Array.isArray(parsed)) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts))
      return getSeedProducts()
    }

    return parsed
  } catch {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(seedProducts))
    return getSeedProducts()
  }
}

export function saveProducts(products: Product[]) {
  if (isBrowser()) {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(products))
  }
}

export function findProductById(productId: string) {
  return loadProducts().find((product) => product.id === productId)
}

export function createProductId() {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return `prd-${crypto.randomUUID()}`
  }

  return `prd-${Date.now()}`
}

export function formatProductDate(value: string) {
  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value))
}
