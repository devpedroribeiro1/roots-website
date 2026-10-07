import { Icon } from '@/components/ui/Icon'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

/** Botão flutuante fixo no canto inferior direito, respeitando a safe-area do iOS. */
export function WhatsAppFab() {
  return (
    <div className="safe-fab fixed z-50">
      <WhatsAppButton
        origem="botao-flutuante"
        ariaLabel="Falar no WhatsApp"
        className="inline-flex h-btn-lg w-btn-lg items-center justify-center rounded-pill border border-lime-500 bg-navy-900 text-lime-500 shadow-lg transition-colors duration-fast hover:bg-navy-700 hover:text-lime-500 active:scale-press motion-reduce:active:scale-100"
      >
        <Icon name="message-circle" size="lg" />
      </WhatsAppButton>
    </div>
  )
}
