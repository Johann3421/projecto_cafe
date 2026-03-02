"use client"

import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import type { SalesDataPoint } from "@/types"

interface SalesChartProps {
  data: SalesDataPoint[]
}

export default function SalesChart({ data }: SalesChartProps) {
  return (
    <div className="bg-stone-900 rounded-2xl border border-stone-800 p-5">
      <h3 className="text-white font-sans font-600 text-base mb-4">Ventas últimos 30 días</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 5 }}>
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#d4a574" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#d4a574" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#292524" />
            <XAxis
              dataKey="date"
              stroke="#78716c"
              tick={{ fontSize: 11, fontFamily: "var(--font-sans)" }}
            />
            <YAxis
              stroke="#78716c"
              tick={{ fontSize: 11, fontFamily: "var(--font-sans)" }}
              tickFormatter={(v) => `S/${v}`}
            />
            <Tooltip
              contentStyle={{
                background: "#1c1917",
                border: "1px solid #292524",
                borderRadius: "12px",
                fontFamily: "var(--font-sans)",
                fontSize: "13px",
              }}
              labelStyle={{ color: "#a8a29e" }}
              formatter={(value: number | undefined) => [`S/ ${(value ?? 0).toFixed(2)}`, "Ventas"]}
            />
            <Area
              type="monotone"
              dataKey="sales"
              stroke="#d4a574"
              strokeWidth={2}
              fill="url(#salesGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}
