import { WhatsAppIcon } from './Icons'
import { quoteUrl } from '../lib/whatsapp'

export function WhatsAppFloat() {
  return (
    <a
      href={quoteUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with KG TEK LTD on WhatsApp"
      className="group fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-full bg-[#25D366] p-3.5 text-white shadow-lift transition-transform duration-200 hover:scale-105 focus-visible:outline sm:bottom-6 sm:right-6"
    >
      <WhatsAppIcon className="h-7 w-7" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[10rem] group-hover:pr-2 group-focus-visible:max-w-[10rem] group-focus-visible:pr-2 sm:inline">
        Chat on WhatsApp
      </span>
    </a>
  )
}
