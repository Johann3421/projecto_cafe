import { PrismaClient } from "@prisma/client"
import { PrismaPg } from "@prisma/adapter-pg" // Importamos el adaptador
import { Pool } from "pg" // Importamos el driver nativo de Postgres
import bcrypt from "bcryptjs"
import * as dotenv from "dotenv"

// 1. Cargamos el .env
dotenv.config()

if (!process.env.DATABASE_URL) {
  throw new Error("Falta DATABASE_URL en el .env")
}

// 2. Creamos un Pool de conexiones nativo de Postgres
const pool = new Pool({ connectionString: process.env.DATABASE_URL })

// 3. Envolvemos el pool en el adaptador de Prisma
const adapter = new PrismaPg(pool)

// 4. Instanciamos PrismaClient pasándole el adaptador. 
// ¡Esto cumple con el requisito estricto de Prisma 7, no requiere 'any' y TS lo aprueba!
const prisma = new PrismaClient({ adapter })

async function main() {
  console.log("🌱 Seeding database...")

  // Clean existing data
  await prisma.orderItemModifier.deleteMany()
  await prisma.orderItem.deleteMany()
  await prisma.order.deleteMany()
  await prisma.inventoryUsage.deleteMany()
  await prisma.inventoryItem.deleteMany()
  await prisma.modifier.deleteMany()
  await prisma.modifierGroup.deleteMany()
  await prisma.product.deleteMany()
  await prisma.category.deleteMany()
  await prisma.loyaltyTransaction.deleteMany()
  await prisma.loyaltyPoints.deleteMany()
  await prisma.session.deleteMany()
  await prisma.account.deleteMany()
  await prisma.user.deleteMany()

  // --- USERS ---
  const adminPassword = await bcrypt.hash("admin123", 12)
  const baristaPassword = await bcrypt.hash("barista123", 12)
  const customerPassword = await bcrypt.hash("customer123", 12)

  const admin = await prisma.user.create({
    data: { name: "Admin Origen", email: "admin@origencoffee.pe", password: adminPassword, role: "ADMIN" },
  })
  const barista = await prisma.user.create({
    data: { name: "Carlos Barista", email: "barista@origencoffee.pe", password: baristaPassword, role: "BARISTA" },
  })
  const customer1 = await prisma.user.create({
    data: { name: "María López", email: "maria@email.com", password: customerPassword, role: "CUSTOMER" },
  })
  const customer2 = await prisma.user.create({
    data: { name: "Juan Pérez", email: "juan@email.com", password: customerPassword, role: "CUSTOMER" },
  })

  // Loyalty for customers
  await prisma.loyaltyPoints.createMany({
    data: [
      { userId: customer1.id, points: 450, stamps: 6, totalEarned: 500, totalRedeemed: 50 },
      { userId: customer2.id, points: 120, stamps: 3, totalEarned: 120, totalRedeemed: 0 },
      { userId: admin.id, points: 0, stamps: 0, totalEarned: 0, totalRedeemed: 0 },
      { userId: barista.id, points: 0, stamps: 0, totalEarned: 0, totalRedeemed: 0 },
    ],
  })

  console.log("✅ Users created")

  // --- CATEGORIES ---
  const categories = await Promise.all([
    prisma.category.create({
      data: { name: "Espresso", slug: "espresso", icon: "☕", description: "Bebidas a base de espresso", type: "HOT_DRINK", position: 1 },
    }),
    prisma.category.create({
      data: { name: "Filtrado", slug: "filtrado", icon: "🫗", description: "Métodos de filtrado manual", type: "HOT_DRINK", position: 2 },
    }),
    prisma.category.create({
      data: { name: "Frías", slug: "frias", icon: "🧊", description: "Bebidas frías y refrescantes", type: "COLD_DRINK", position: 3 },
    }),
    prisma.category.create({
      data: { name: "Especiales", slug: "especiales", icon: "✨", description: "Creaciones de temporada", type: "HOT_DRINK", position: 4 },
    }),
    prisma.category.create({
      data: { name: "Acompañamientos", slug: "acompanamientos", icon: "🥐", description: "Postres y bocadillos", type: "FOOD", position: 5 },
    }),
    prisma.category.create({
      data: { name: "Bebidas sin Café", slug: "sin-cafe", icon: "🍵", description: "Infusiones y más", type: "HOT_DRINK", position: 6 },
    }),
  ])

  const [espresso, filtrado, frias, especiales, acompañamientos, sinCafe] = categories

  console.log("✅ Categories created")

  // --- PRODUCTS ---
  // Helper
  const createProduct = (data: any) => prisma.product.create({ data })

  // Espresso category
  const americano = await createProduct({
    name: "Americano", slug: "americano", description: "Espresso doble con agua caliente. Cuerpo limpio y sabor intenso.", shortDesc: "Espresso + agua",
    basePrice: 8.0, categoryId: espresso.id, prepTimeSecs: 90, position: 1, available: true, featured: false,
    isVegan: true, isGlutenFree: true, calories: 5, origin: "Blend Huánuco, 1800 msnm",
  })

  const latte = await createProduct({
    name: "Latte", slug: "latte", description: "Espresso con leche texturizada. Cremoso, suave y reconfortante.", shortDesc: "Espresso + leche",
    basePrice: 12.0, categoryId: espresso.id, prepTimeSecs: 120, position: 2, available: true, featured: true,
    isVegan: false, isGlutenFree: true, calories: 150, origin: "Finca El Amanecer, Huánuco",
  })

  const cappuccino = await createProduct({
    name: "Cappuccino", slug: "cappuccino", description: "Espresso con leche y espuma densa. El clásico italiano perfeccionado.", shortDesc: "Espresso + espuma",
    basePrice: 12.0, categoryId: espresso.id, prepTimeSecs: 120, position: 3, available: true, featured: true,
    isVegan: false, isGlutenFree: true, calories: 120,
  })

  const flatWhite = await createProduct({
    name: "Flat White", slug: "flat-white", description: "Doble ristretto con microespuma sedosa. Intenso y aterciopelado.", shortDesc: "Ristretto + microespuma",
    basePrice: 14.0, categoryId: espresso.id, prepTimeSecs: 120, position: 4, available: true, featured: false,
    isVegan: false, isGlutenFree: true, calories: 110,
  })

  const macchiato = await createProduct({
    name: "Macchiato", slug: "macchiato", description: "Espresso manchado con un toque de espuma de leche.", shortDesc: "Espresso manchado",
    basePrice: 9.0, categoryId: espresso.id, prepTimeSecs: 60, position: 5, available: true, featured: false,
    isVegan: false, isGlutenFree: true, calories: 30,
  })

  const mocha = await createProduct({
    name: "Mocha", slug: "mocha", description: "Espresso con chocolate artesanal y leche texturizada. Indulgencia en cada sorbo.", shortDesc: "Espresso + chocolate + leche",
    basePrice: 14.0, categoryId: espresso.id, prepTimeSecs: 150, position: 6, available: true, featured: true,
    isVegan: false, isGlutenFree: true, calories: 280,
  })

  // Filtrado category
  const v60 = await createProduct({
    name: "V60", slug: "v60", description: "Filtrado manual que resalta claridad y notas frutales del grano de Huánuco.", shortDesc: "Filtrado manual V60",
    basePrice: 14.0, categoryId: filtrado.id, prepTimeSecs: 240, position: 1, available: true, featured: true,
    isVegan: true, isGlutenFree: true, calories: 3, origin: "Finca Los Cedros, Huánuco, 1900 msnm",
  })

  const chemex = await createProduct({
    name: "Chemex", slug: "chemex", description: "Taza limpia y brillante. Ideal para apreciar las notas de origen.", shortDesc: "Filtrado Chemex",
    basePrice: 16.0, categoryId: filtrado.id, prepTimeSecs: 300, position: 2, available: true, featured: false,
    isVegan: true, isGlutenFree: true, calories: 3, origin: "Microlote Tingo María, 2000 msnm",
  })

  const aeropress = await createProduct({
    name: "Aeropress", slug: "aeropress", description: "Método versátil que combina inmersión y presión. Cuerpo completo.", shortDesc: "Filtrado Aeropress",
    basePrice: 14.0, categoryId: filtrado.id, prepTimeSecs: 180, position: 3, available: true, featured: false,
    isVegan: true, isGlutenFree: true, calories: 3,
  })

  const frenchPress = await createProduct({
    name: "French Press", slug: "french-press", description: "Inmersión total para un café con cuerpo y textura única.", shortDesc: "Prensa francesa",
    basePrice: 12.0, categoryId: filtrado.id, prepTimeSecs: 300, position: 4, available: true, featured: false,
    isVegan: true, isGlutenFree: true, calories: 5,
  })

  // Frías category
  const coldBrew = await createProduct({
    name: "Cold Brew", slug: "cold-brew", description: "Extraído en frío durante 18 horas. Suave, dulce y refrescante.", shortDesc: "Café frío 18hrs",
    basePrice: 14.0, categoryId: frias.id, prepTimeSecs: 30, position: 1, available: true, featured: true,
    isVegan: true, isGlutenFree: true, calories: 10, origin: "Blend Cold Huánuco",
  })

  const icedLatte = await createProduct({
    name: "Iced Latte", slug: "iced-latte", description: "Espresso doble con leche fría y hielo. Refrescante y cremoso.", shortDesc: "Latte frío",
    basePrice: 14.0, categoryId: frias.id, prepTimeSecs: 90, position: 2, available: true, featured: false,
    isVegan: false, isGlutenFree: true, calories: 140,
  })

  const frappe = await createProduct({
    name: "Frappé de Café", slug: "frappe", description: "Café helado mezclado con hielo y leche. Cremoso e indulgente.", shortDesc: "Café helado cremoso",
    basePrice: 16.0, categoryId: frias.id, prepTimeSecs: 120, position: 3, available: true, featured: false,
    isVegan: false, isGlutenFree: true, calories: 320,
  })

  // Especiales
  const lavenderLatte = await createProduct({
    name: "Lavender Latte", slug: "lavender-latte", description: "Latte con infusión de lavanda orgánica. Floral y aromático.", shortDesc: "Latte de lavanda",
    basePrice: 16.0, categoryId: especiales.id, prepTimeSecs: 150, position: 1, available: true, featured: true,
    isVegan: false, isGlutenFree: true, calories: 170,
  })

  const matchaLatte = await createProduct({
    name: "Matcha Latte", slug: "matcha-latte", description: "Matcha ceremonial japonés con leche texturizada.", shortDesc: "Matcha con leche",
    basePrice: 16.0, categoryId: especiales.id, prepTimeSecs: 120, position: 2, available: true, featured: false,
    isVegan: false, isGlutenFree: true, calories: 160,
  })

  const goldenLatte = await createProduct({
    name: "Golden Latte", slug: "golden-latte", description: "Leche dorada con cúrcuma, jengibre y especias. Reconfortante.", shortDesc: "Leche dorada con especias",
    basePrice: 14.0, categoryId: especiales.id, prepTimeSecs: 120, position: 3, available: true, featured: false,
    isVegan: false, isGlutenFree: true, calories: 140,
  })

  // Acompañamientos
  const croissant = await createProduct({
    name: "Croissant de Mantequilla", slug: "croissant", description: "Croissant artesanal de mantequilla francesa. Hojaldrado y dorado.", shortDesc: "Croissant artesanal",
    basePrice: 8.0, categoryId: acompañamientos.id, prepTimeSecs: 30, position: 1, available: true, featured: false,
    isVegan: false, isGlutenFree: false, calories: 280,
  })

  const bananaBread = await createProduct({
    name: "Banana Bread", slug: "banana-bread", description: "Pan de banana casero con nueces. Húmedo y especiado.", shortDesc: "Pan de banana",
    basePrice: 10.0, categoryId: acompañamientos.id, prepTimeSecs: 30, position: 2, available: true, featured: false,
    isVegan: false, isGlutenFree: false, calories: 350,
  })

  const cheesecake = await createProduct({
    name: "Cheesecake de Café", slug: "cheesecake-cafe", description: "Cheesecake horneado con infusión de espresso. Cremoso e irresistible.", shortDesc: "Cheesecake de café",
    basePrice: 14.0, categoryId: acompañamientos.id, prepTimeSecs: 30, position: 3, available: true, featured: true,
    isVegan: false, isGlutenFree: false, calories: 420,
  })

  const cookieChoco = await createProduct({
    name: "Cookie de Chocolate", slug: "cookie-chocolate", description: "Cookie XXL con chips de chocolate negro y sal marina.", shortDesc: "Cookie XXL chocolate",
    basePrice: 8.0, categoryId: acompañamientos.id, prepTimeSecs: 30, position: 4, available: true, featured: false,
    isVegan: false, isGlutenFree: false, calories: 380,
  })

  // Sin Café
  const chaiLatte = await createProduct({
    name: "Chai Latte", slug: "chai-latte", description: "Té chai con especias aromáticas y leche texturizada.", shortDesc: "Chai con leche",
    basePrice: 12.0, categoryId: sinCafe.id, prepTimeSecs: 120, position: 1, available: true, featured: false,
    isVegan: false, isGlutenFree: true, calories: 180,
  })

  const hotChocolate = await createProduct({
    name: "Chocolate Caliente", slug: "chocolate-caliente", description: "Chocolate artesanal con leche. Intenso y reconfortante.", shortDesc: "Chocolate caliente",
    basePrice: 12.0, categoryId: sinCafe.id, prepTimeSecs: 120, position: 2, available: true, featured: false,
    isVegan: false, isGlutenFree: true, calories: 320,
  })

  console.log("✅ Products created (24 total)")

  // --- MODIFIER GROUPS ---
  const allEspressoProducts = [americano, latte, cappuccino, flatWhite, macchiato, mocha, icedLatte]
  const allMilkProducts = [latte, cappuccino, flatWhite, mocha, icedLatte, lavenderLatte, matchaLatte, goldenLatte, chaiLatte, hotChocolate, frappe]

  // Size modifier for espresso drinks
  for (const product of allEspressoProducts) {
    await prisma.modifierGroup.create({
      data: {
        productId: product.id,
        name: "Tamaño",
        slug: "tamano",
        required: true,
        multiSelect: false,
        maxSelect: 1,
        position: 0,
        modifiers: {
          create: [
            { name: "Regular (8oz)", priceAdjustment: 0, isDefault: true, position: 0 },
            { name: "Grande (12oz)", priceAdjustment: 3, isDefault: false, position: 1 },
            { name: "XL (16oz)", priceAdjustment: 5, isDefault: false, position: 2 },
          ],
        },
      },
    })
  }

  // Milk type for milk-based drinks
  for (const product of allMilkProducts) {
    await prisma.modifierGroup.create({
      data: {
        productId: product.id,
        name: "Tipo de Leche",
        slug: "tipo-leche",
        required: true,
        multiSelect: false,
        maxSelect: 1,
        position: 1,
        modifiers: {
          create: [
            { name: "Leche Entera", priceAdjustment: 0, isDefault: true, position: 0 },
            { name: "Leche Deslactosada", priceAdjustment: 1, isDefault: false, position: 1 },
            { name: "Leche de Almendras", priceAdjustment: 2.5, isDefault: false, position: 2 },
            { name: "Leche de Avena", priceAdjustment: 2.5, isDefault: false, position: 3 },
            { name: "Leche de Soja", priceAdjustment: 2, isDefault: false, position: 4 },
          ],
        },
      },
    })
  }

  // Extra shots for espresso drinks
  for (const product of [americano, latte, cappuccino, flatWhite, mocha, icedLatte]) {
    await prisma.modifierGroup.create({
      data: {
        productId: product.id,
        name: "Shots Extra",
        slug: "shots-extra",
        required: false,
        multiSelect: false,
        maxSelect: 1,
        position: 2,
        modifiers: {
          create: [
            { name: "Sin extra", priceAdjustment: 0, isDefault: true, position: 0 },
            { name: "+1 Shot", priceAdjustment: 3, isDefault: false, position: 1 },
            { name: "+2 Shots", priceAdjustment: 5, isDefault: false, position: 2 },
          ],
        },
      },
    })
  }

  // Sweetener for all drinks
  const allDrinks = [americano, latte, cappuccino, flatWhite, macchiato, mocha, v60, chemex, aeropress, frenchPress, coldBrew, icedLatte, frappe, lavenderLatte, matchaLatte, goldenLatte, chaiLatte, hotChocolate]
  for (const product of allDrinks) {
    await prisma.modifierGroup.create({
      data: {
        productId: product.id,
        name: "Endulzante",
        slug: "endulzante",
        required: false,
        multiSelect: false,
        maxSelect: 1,
        position: 3,
        modifiers: {
          create: [
            { name: "Sin endulzante", priceAdjustment: 0, isDefault: true, position: 0 },
            { name: "Azúcar", priceAdjustment: 0, isDefault: false, position: 1 },
            { name: "Stevia", priceAdjustment: 0, isDefault: false, position: 2 },
            { name: "Miel", priceAdjustment: 1, isDefault: false, position: 3 },
            { name: "Jarabe de Vainilla", priceAdjustment: 2, isDefault: false, position: 4 },
            { name: "Jarabe de Caramelo", priceAdjustment: 2, isDefault: false, position: 5 },
          ],
        },
      },
    })
  }

  console.log("✅ Modifier groups created")

  // --- INVENTORY ---
  await prisma.inventoryItem.createMany({
    data: [
      { name: "Café en Grano - Huánuco Blend", sku: "CAFE-HUA-001", category: "INGREDIENT", currentStock: 25, minStock: 5, maxStock: 50, unit: "kg", costPerUnit: 60 },
      { name: "Café en Grano - Tingo María", sku: "CAFE-TM-001", category: "INGREDIENT", currentStock: 15, minStock: 3, maxStock: 30, unit: "kg", costPerUnit: 85 },
      { name: "Café en Grano - Los Cedros", sku: "CAFE-LC-001", category: "INGREDIENT", currentStock: 8, minStock: 2, maxStock: 20, unit: "kg", costPerUnit: 95 },
      { name: "Leche Entera", sku: "LEC-ENT-001", category: "INGREDIENT", currentStock: 40, minStock: 10, maxStock: 80, unit: "L", costPerUnit: 4.5 },
      { name: "Leche de Almendras", sku: "LEC-ALM-001", category: "INGREDIENT", currentStock: 15, minStock: 5, maxStock: 30, unit: "L", costPerUnit: 12 },
      { name: "Leche de Avena", sku: "LEC-AVE-001", category: "INGREDIENT", currentStock: 12, minStock: 5, maxStock: 30, unit: "L", costPerUnit: 11 },
      { name: "Chocolate Artesanal", sku: "CHO-ART-001", category: "INGREDIENT", currentStock: 10, minStock: 3, maxStock: 20, unit: "kg", costPerUnit: 35 },
      { name: "Matcha Ceremonial", sku: "MAT-CER-001", category: "INGREDIENT", currentStock: 3, minStock: 1, maxStock: 5, unit: "kg", costPerUnit: 120 },
      { name: "Jarabe de Vainilla", sku: "JAR-VAN-001", category: "INGREDIENT", currentStock: 8, minStock: 2, maxStock: 15, unit: "L", costPerUnit: 25 },
      { name: "Jarabe de Caramelo", sku: "JAR-CAR-001", category: "INGREDIENT", currentStock: 6, minStock: 2, maxStock: 15, unit: "L", costPerUnit: 25 },
      { name: "Vasos 8oz", sku: "VAS-8OZ-001", category: "PACKAGING", currentStock: 500, minStock: 100, maxStock: 1000, unit: "unidad", costPerUnit: 0.3 },
      { name: "Vasos 12oz", sku: "VAS-12OZ-001", category: "PACKAGING", currentStock: 400, minStock: 100, maxStock: 1000, unit: "unidad", costPerUnit: 0.4 },
      { name: "Vasos 16oz", sku: "VAS-16OZ-001", category: "PACKAGING", currentStock: 300, minStock: 100, maxStock: 800, unit: "unidad", costPerUnit: 0.5 },
      { name: "Tapas para Vasos", sku: "TAP-VAR-001", category: "PACKAGING", currentStock: 800, minStock: 200, maxStock: 2000, unit: "unidad", costPerUnit: 0.15 },
      { name: "Servilletas", sku: "SER-001", category: "PACKAGING", currentStock: 1500, minStock: 500, maxStock: 3000, unit: "unidad", costPerUnit: 0.02 },
      { name: "Croissants", sku: "CRO-001", category: "INGREDIENT", currentStock: 20, minStock: 5, maxStock: 40, unit: "unidad", costPerUnit: 3 },
      { name: "Banana Bread (porción)", sku: "BAN-001", category: "INGREDIENT", currentStock: 15, minStock: 5, maxStock: 30, unit: "unidad", costPerUnit: 4 },
      { name: "Cheesecake (porción)", sku: "CHE-001", category: "INGREDIENT", currentStock: 12, minStock: 4, maxStock: 20, unit: "unidad", costPerUnit: 6 },
    ],
  })

  console.log("✅ Inventory created")

// --- HISTORICAL ORDERS ---
  const allProducts = [americano, latte, cappuccino, flatWhite, macchiato, mocha, v60, chemex, aeropress, frenchPress, coldBrew, icedLatte, frappe, lavenderLatte, matchaLatte, goldenLatte, croissant, bananaBread, cheesecake, cookieChoco, chaiLatte, hotChocolate]
  const statuses = ["COMPLETED", "COMPLETED", "COMPLETED", "COMPLETED", "COMPLETED", "CANCELLED"] as const
  const orderTypes = ["DINE_IN", "PICKUP", "DINE_IN", "PICKUP"] as const
  const names = ["María López", "Juan Pérez", "Ana García", "Pedro Huamán", "Luis Ríos", "Carmen Flores", "Rosa Díaz", "Diego Torres"]

  // Usaremos un objeto para recordar en qué número de pedido va CADA día
  const dailyCounters: Record<string, number> = {}

  for (let i = 0; i < 100; i++) {
    const daysAgo = Math.floor(Math.random() * 30)
    const date = new Date()
    date.setDate(date.getDate() - daysAgo)
    date.setHours(7 + Math.floor(Math.random() * 13), Math.floor(Math.random() * 60))

    // Obtenemos el string de la fecha tipo "20260302"
    const dateStr = date.toISOString().slice(0, 10).replace(/-/g, "")

    // Si es la primera vez que vemos esta fecha, inicializamos su contador en 1
    if (!dailyCounters[dateStr]) {
      dailyCounters[dateStr] = 1
    }

    const numItems = 1 + Math.floor(Math.random() * 3)
    const selectedProducts = []
    for (let j = 0; j < numItems; j++) {
      selectedProducts.push(allProducts[Math.floor(Math.random() * allProducts.length)])
    }

    let subtotal = 0
    const itemsData = selectedProducts.map((p) => {
      const qty = 1 + Math.floor(Math.random() * 2)
      const price = p.basePrice.toNumber()
      subtotal += price * qty
      return { productId: p.id, quantity: qty, unitPrice: price, status: "COMPLETED" as const, notes: "" }
    })

    const igv = subtotal * 0.18
    const total = subtotal + igv
    const status = statuses[Math.floor(Math.random() * statuses.length)]
    const type = orderTypes[Math.floor(Math.random() * orderTypes.length)]
    const name = names[Math.floor(Math.random() * names.length)]

    // Armamos el código usando el contador específico de ESE día
    const orderCode = `OC-${dateStr}-${String(dailyCounters[dateStr]).padStart(3, "0")}`
    
    // Incrementamos el contador para la próxima vez que el bucle aleatorio caiga en esta misma fecha
    dailyCounters[dateStr]++

    await prisma.order.create({
      data: {
        orderCode,
        status,
        orderType: type,
        customerName: name,
        subtotal,
        igv,
        total,
        createdAt: date,
        userId: Math.random() > 0.5 ? customer1.id : customer2.id,
        items: { create: itemsData },
      },
    })
  }

  console.log("✅ 100 historical orders created")

  // Create a few active orders for barista screen demo
  const activeLatte = allProducts[1] // latte
  const activeCapp = allProducts[2] // cappuccino

  await prisma.order.create({
    data: {
      orderCode: "OC-DEMO-001",
      status: "PENDING",
      orderType: "DINE_IN",
      customerName: "Demo Customer",
      subtotal: 24,
      igv: 4.32,
      total: 28.32,
      items: {
        create: [
          { productId: activeLatte.id, quantity: 1, unitPrice: 12, status: "QUEUED" },
          { productId: activeCapp.id, quantity: 1, unitPrice: 12, status: "QUEUED" },
        ],
      },
    },
  })

  await prisma.order.create({
    data: {
      orderCode: "OC-DEMO-002",
      status: "PREPARING",
      orderType: "PICKUP",
      customerName: "María López",
      subtotal: 14,
      igv: 2.52,
      total: 16.52,
      items: {
        create: [
          { productId: allProducts[6].id, quantity: 1, unitPrice: 14, status: "PREPARING" },
        ],
      },
    },
  })

  console.log("✅ Active demo orders created")
  console.log("🎉 Seed complete!")
  console.log("")
  console.log("📋 Credenciales de acceso:")
  console.log("   Admin:   admin@origencoffee.pe / admin123")
  console.log("   Barista: barista@origencoffee.pe / barista123")
  console.log("   Cliente: maria@email.com / customer123")
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
