import { Icon } from '@/components/ui/Icon'
import { WhatsAppButton } from '@/components/ui/WhatsAppButton'

/**
 * Botão flutuante fixo no canto inferior direito, respeitando a safe-area do iOS.
 * Passa sobre fundos claros, navy e lime: o foco é um anel lime entre dois navy, visível em todos.
 */
export function WhatsAppFab() {
  return (
    <div className="safe-fab fixed z-50">
      <WhatsAppButton
        origem="botao-flutuante"
        ariaLabel="Falar no WhatsApp"
        className="inline-flex h-btn-lg w-btn-lg items-center justify-center rounded-pill border border-lime-500 bg-navy-900 text-lime-500 shadow-lg transition-colors duration-fast hover:bg-navy-700 hover:text-lime-500 active:scale-press motion-reduce:active:scale-100 focus-visible:shadow-[0_0_0_6px_var(--navy-900)] focus-visible:outline-lime-500"
      >
        <Icon name="message-circle" size="lg" />
      </WhatsAppButton>
    </div>
  )
}
