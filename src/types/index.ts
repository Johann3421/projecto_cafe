// ==================== ENUMS ====================
export type Role = "CUSTOMER" | "BARISTA" | "ADMIN"
export type ProductType = "HOT_DRINK" | "COLD_DRINK" | "FOOD" | "MERCHANDISE"
export type OrderType = "DINE_IN" | "PICKUP" | "DELIVERY"
export type OrderStatus = "PENDING" | "PREPARING" | "READY" | "COMPLETED" | "CANCELLED"
export type ItemStatus = "QUEUED" | "PREPARING" | "READY" | "COMPLETED"
export type PayMethod = "CASH" | "CARD" | "YAPE" | "PLIN" | "LOYALTY_POINTS"
export type PayStatus = "UNPAID" | "PAID" | "REFUNDED"
export type InventoryCategory = "COFFEE" | "DAIRY" | "ALTERNATIVE_MILK" | "INGREDIENT" | "FOOD" | "PACKAGING" | "SUPPLIES"
export type LoyaltyTransactionType = "EARN" | "REDEEM" | "EXPIRE" | "BONUS" | "ADJUSTMENT"

// ==================== PRODUCT & MODIFIERS ====================
export interface Category {
  id: string
  name: string
  slug: string
  description: string | null
  icon: string | null
  type: ProductType
  position: number
  products: Product[]
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDesc: string | null
  basePrice: number
  image: string | null
  available: boolean
  featured: boolean
  isVegan: boolean
  isGlutenFree: boolean
  calories: number | null
  prepTimeSecs: number
  origin: string | null
  position: number
  categoryId: string
  category?: Category
  modifierGroups: ModifierGroup[]
}

export interface ModifierGroup {
  id: string
  name: string
  slug: string
  required: boolean
  multiSelect: boolean
  minSelect: number
  maxSelect: number
  position: number
  productId: string
  modifiers: Modifier[]
}

export interface Modifier {
  id: string
  name: string
  priceAdjustment: number
  available: boolean
  position: number
  isDefault: boolean
  groupId: string
}

// ==================== CART ====================
export interface SelectedModifier {
  modifierId: string
  name: string
  groupName: string
  priceAdjustment: number
}

export interface CartItemConfig {
  id: string
  productId: string
  name: string
  image: string
  basePrice: number
  selectedModifiers: SelectedModifier[]
  unitPrice: number
  quantity: number
  notes: string
}

// ==================== ORDER ====================
export interface OrderWithItems {
  id: string
  orderCode: string
  orderType: OrderType
  status: OrderStatus
  customerName: string | null
  customerPhone: string | null
  customerEmail: string | null
  subtotal: number
  igv: number
  total: number
  payMethod: PayMethod
  payStatus: PayStatus
  pickupTime: string | null
  notes: string | null
  pointsEarned: number
  pointsUsed: number
  userId: string | null
  items: OrderItemWithMods[]
  createdAt: string
  updatedAt: string
}

export interface OrderItemWithMods {
  id: string
  quantity: number
  unitPrice: number
  totalPrice: number
  notes: string | null
  status: ItemStatus
  productId: string
  product: { name: string; image: string | null; category: { type: ProductType } }
  modifiers: { id: string; name: string; modifier: { name: string }; priceAdjustment: number }[]
  startedAt: string | null
  completedAt: string | null
  createdAt: string
}

// ==================== BARISTA ====================
export interface BaristaItem {
  itemId: string
  productName: string
  productType: ProductType
  quantity: number
  modifiers: string[]
  notes: string | null
  status: ItemStatus
}

export interface BaristaTicket {
  orderId: string
  code: string
  items: BaristaItem[]
  createdAt: string
  type: OrderType
}

export interface BaristaEvent {
  type: "NEW_ORDER" | "ITEM_STATUS_CHANGED" | "ORDER_COMPLETED"
  ticket?: BaristaTicket
  orderId?: string
  itemId?: string
  status?: ItemStatus
}

// ==================== INVENTORY ====================
export interface InventoryItemType {
  id: string
  name: string
  sku: string | null
  unit: string
  currentStock: number
  minStock: number
  maxStock: number | null
  costPerUnit: number
  category: InventoryCategory
  lastRestocked: string | null
}

// ==================== LOYALTY ====================
export interface LoyaltyPointsType {
  id: string
  points: number
  stamps: number
  totalEarned: number
  totalRedeemed: number
  userId: string
}

export interface LoyaltyTransactionItem {
  id: string
  type: LoyaltyTransactionType
  points: number
  description: string
  orderId: string | null
  createdAt: string
}

// ==================== AUTH ====================
export interface SessionUser {
  id: string
  name: string | null
  email: string
  image: string | null
  role: Role
}

// ==================== DASHBOARD ====================
export interface DashboardKPIs {
  salesToday: number
  salesYesterday: number
  ordersToday: number
  ordersInQueue: number
  ordersPreparing: number
  ordersCompleted: number
  avgPrepTime: number
  loyaltyPointsToday: number
}

export interface SalesDataPoint {
  date: string
  sales: number
  orders: number
}

export interface TopProduct {
  name: string
  count: number
  revenue: number
}

// ==================== SERVER ACTION RESPONSE ====================
export interface ActionResponse<T = unknown> {
  success: boolean
  error?: string
  data?: T
}

// ==================== TIME SLOTS ====================
export interface TimeSlot {
  time: string
  display: string
  available: boolean
  ordersBooked: number
}
