"use client"

import { useEffect, useRef } from "react"
import { useBaristaStore } from "@/store/barista"
import type { BaristaTicket, BaristaEvent } from "@/types"

export function useBaristaStream(initialTickets: BaristaTicket[]) {
  const { tickets, setTickets, handleEvent } = useBaristaStore()
  const initialized = useRef(false)

  useEffect(() => {
    if (!initialized.current) {
      setTickets(initialTickets)
      initialized.current = true
    }
  }, [initialTickets, setTickets])

  useEffect(() => {
    let es: EventSource | null = null
    let retryDelay = 1000

    function connect() {
      es = new EventSource("/api/barista/stream")

      es.onmessage = (e) => {
        try {
          const event: BaristaEvent = JSON.parse(e.data)
          handleEvent(event)
          retryDelay = 1000
        } catch {
          // ignore parse errors for ping messages
        }
      }

      es.onerror = () => {
        es?.close()
        // Exponential backoff reconnection
        setTimeout(() => {
          retryDelay = Math.min(retryDelay * 2, 30000)
          connect()
        }, retryDelay)
      }
    }

    connect()

    return () => {
      es?.close()
    }
  }, [handleEvent])

  return tickets
}
