type DataLayerEvent = Record<string, unknown>

declare global {
  interface Window {
    dataLayer?: DataLayerEvent[]
  }
}

export function pushEvent(event: DataLayerEvent): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer ?? []
  window.dataLayer.push(event)
}

export function trackWhatsAppClick(origem: string): void {
  pushEvent({ event: 'whatsapp_click', origem, pagina: window.location.pathname })
}
