"use client"

import { useEffect, useRef, ReactNode } from "react"
import { X } from "lucide-react"
import { cn } from "@/lib/utils"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: ReactNode
  title?: string
  className?: string
  fullscreenMobile?: boolean
}

export default function Modal({
  isOpen,
  onClose,
  children,
  title,
  className,
  fullscreenMobile = true,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      dialog.showModal()
      document.body.style.overflow = "hidden"
    } else {
      dialog.close()
      document.body.style.overflow = ""
    }

    return () => {
      document.body.style.overflow = ""
    }
  }, [isOpen])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose()
      }
    }
    document.addEventListener("keydown", handleKeyDown)
    return () => document.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <dialog
      ref={dialogRef}
      className={cn(
        "fixed inset-0 z-50 m-0 bg-transparent p-0",
        "backdrop:bg-bark/60 backdrop:backdrop-blur-sm"
      )}
      aria-modal="true"
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose()
      }}
    >
      <div
        className={cn(
          "relative bg-white overflow-y-auto",
          fullscreenMobile
            ? "w-full h-full md:h-auto md:max-h-[90vh] md:w-full md:max-w-lg md:mx-auto md:my-8 md:rounded-2xl md:shadow-cup"
            : "w-full max-w-lg mx-auto my-8 rounded-2xl shadow-cup max-h-[90vh]",
          className
        )}
      >
        {title && (
          <div className="sticky top-0 z-10 flex items-center justify-between border-b border-cream-200 bg-white/95 backdrop-blur-sm px-5 py-4">
            <h2 className="font-sans text-lg font-600 text-bark">{title}</h2>
            <button
              onClick={onClose}
              className="rounded-full p-2 hover:bg-cream-100 transition-colors"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5 text-steam-600" />
            </button>
          </div>
        )}
        {!title && (
          <button
            onClick={onClose}
            className="absolute top-3 right-3 z-10 rounded-full p-2 bg-white/80 backdrop-blur hover:bg-cream-100 transition-colors"
            aria-label="Cerrar"
          >
            <X className="w-5 h-5 text-steam-600" />
          </button>
        )}
        {children}
      </div>
    </dialog>
  )
}
