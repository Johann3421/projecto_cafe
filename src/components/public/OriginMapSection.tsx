"use client"

import dynamic from "next/dynamic"

const OriginMap = dynamic(() => import("@/components/public/OriginMap"), { ssr: false })

export default function OriginMapSection() {
  return (
    <div className="h-[400px]">
      <OriginMap />
    </div>
  )
}
