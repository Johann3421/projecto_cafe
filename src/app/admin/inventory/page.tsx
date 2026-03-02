import prisma from "@/lib/prisma"
export const dynamic = 'force-dynamic'

import InventoryTable from "@/components/admin/InventoryTable"

async function getInventory() {
  const items = await prisma.inventoryItem.findMany({
    orderBy: { name: "asc" },
  })
  return items.map((item) => ({
    id: item.id,
    name: item.name,
    sku: item.sku || "",
    category: item.category,
    currentStock: item.currentStock.toNumber(),
    minStock: item.minStock.toNumber(),
    maxStock: item.maxStock?.toNumber() || null,
    unit: item.unit,
    costPerUnit: item.costPerUnit.toNumber(),
    lastRestocked: item.lastRestocked?.toISOString() || null,
  }))
}

export default async function InventoryPage() {
  const items = await getInventory()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-serif font-700">Inventario</h1>
        <p className="text-stone-400 font-sans text-sm">{items.length} productos en inventario</p>
      </div>
      <InventoryTable items={items} />
    </div>
  )
}
