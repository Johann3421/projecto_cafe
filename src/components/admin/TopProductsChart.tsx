"use client"

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"
import type { TopProduct } from "@/types"

interface TopProductsChartProps {
  data: TopProduct[]
}

const COLORS = ["#d4a574", "#a0522d", "#6b3a1f", "#9db89d", "#6b8f6b", "#c4b5a0", "#8b7765", "#f5deb3"]

export default function TopProductsChart({ data }: TopProductsChartProps) {
  return (
    <div className="bg-stone-900 rounded-2xl border border-stone-800 p-5">
      <h3 className="text-white font-sans font-600 text-base mb-4">Top productos de la semana</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <XAxis type="number" stroke="#78716c" tick={{ fontSize: 11, fontFamily: "var(--font-sans)" }} />
            <YAxis
              dataKey="name"
              type="category"
              width={120}
              stroke="#78716c"
              tick={{ fontSize: 11, fontFamily: "var(--font-sans)", fill: "#d6d3d1" }}
            />
            <Tooltip
              contentStyle={{
                background: "#1c1917",
                border: "1px solid #292524",
                borderRadius: "12px",
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
              }}
              formatter={(value: number | undefined) => [value ?? 0, "Pedidos"]}
            />
            <Bar dataKey="count" radius={[0, 6, 6, 0]}>
              {data.map((_, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
