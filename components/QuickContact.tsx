import { Icon } from './Icon';
import { CONTACT, PHONE_URL, WHATSAPP_URL } from '@/data/site';

/** Call and WhatsApp buttons: a bar at the bottom of phones, a floating WhatsApp button on every screen, and a call button in the left margin on wide screens. */
export function QuickContact() {
  if (!PHONE_URL && !WHATSAPP_URL) return null;
  return (
    <>
      {/* Its height is --quick-bar in app/globals.css, which the footer leaves free. */}
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-10 grid h-[var(--quick-bar)] auto-cols-fr grid-flow-col gap-2.5 border-t border-line bg-paper px-[var(--frame)] pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom,0px))] md:hidden overlay:hidden"
      >
        {WHATSAPP_URL && (
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="btn btn-orange min-h-12 px-3 py-2">
            <Icon name="chat" />
            WhatsApp
          </a>
        )}
        {PHONE_URL && (
          <a href={PHONE_URL} className="btn btn-ink min-h-12 px-3 py-2">
            <Icon name="phone" />
            Call
          </a>
        )}
      </nav>
      {PHONE_URL && (
        <a href={PHONE_URL} aria-label={`Call ${CONTACT.phone}`} className="fixed bottom-5 left-2 z-10 hidden size-11 place-items-center rounded-full bg-orange text-ink shadow-[0_6px_20px_#10131040] transition-transform hover:scale-110 2xl:grid">
          <Icon name="phone" />
        </a>
      )}
      {/* Floating WhatsApp button, above the bar on phones */}
      {WHATSAPP_URL && (
        <a
          id="whatsapp-widget"
          href={WHATSAPP_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          className="fixed right-4 bottom-[calc(var(--quick-bar)+1rem)] z-10 grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_8px_24px_#10131059] transition-transform hover:scale-110 md:right-6 md:bottom-6 md:size-[3.75rem] overlay:hidden"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="size-[1.9rem] md:size-8">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
        </a>
      )}
    </>
  );
}
