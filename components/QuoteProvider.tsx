'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Icon } from './Icon';
import { Eyebrow } from './ui';
import { CARDS, GROUP_NAMES, PHOTOS, ROOMS } from '@/data/content';
import { CONTACT } from '@/data/site';
import { PHONE_ERROR, uaePhone } from '@/lib/phone';
import { QUOTE_GROUPS, choiceFor, isUrgentChoice, serviceLabel } from '@/lib/quote';

/** What a "Book now" button can pass to the form. */
export type QuoteRequest = {
  /** A quote-form value ("plumbing/emergency") or a card key ("villa"). */
  key?: string;
  /** Room-finder job, "room-job" indexes into ROOMS. */
  example?: string;
  /** Text to start the job details with. */
  preset?: string;
  /** Tick "This is urgent". */
  urgent?: boolean;
  /** Prefill the area (from the short form above the footer). */
  area?: string;
  /** Prefill the property type (from the CCTV planner). */
  property?: string;
};
type QuoteContext = { openQuote: (r?: QuoteRequest) => void; openDetail: (key: string, example?: string) => void };

const Ctx = createContext<QuoteContext | null>(null);
export function useQuote() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useQuote must be used inside <QuoteProvider>');
  return ctx;
}

/** Close a dialog when its backdrop (outside the box) is clicked. */
function closeOnBackdrop(e: React.MouseEvent<HTMLDialogElement>) {
  const d = e.currentTarget;
  if (e.target !== d) return;
  const box = d.getBoundingClientRect();
  if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) d.close();
}

const PHOTO_POSITION: Record<string, string> = { care: '82% 50%', villa: '73% center' };
const roomPreset = (example: string) => {
  const [r, j] = example.split('-').map(Number);
  return `${ROOMS[r].name} — ${ROOMS[r].jobs[j][1]}. `;
};

const EMPTY = { service: '', property: '', area: '', details: '', urgent: false, date: '', time: '', customer: '', phone: '' };
type FormState = typeof EMPTY;

export function QuoteProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const quoteRef = useRef<HTMLDialogElement>(null);
  const detailRef = useRef<HTMLDialogElement>(null);
  const dateRef = useRef<HTMLInputElement>(null);
  const [detailKey, setDetailKey] = useState<{ key: string; example?: string } | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY);
  const [view, setView] = useState<'form' | 'review'>('form');
  const [message, setMessage] = useState('');
  const [copyNote, setCopyNote] = useState('');
  const notes = useRef(new Map<string, string>());
  const lastSelection = useRef('');
  const phoneRef = useRef<HTMLInputElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  // Latest form values, so handlers can work out the next state right away.
  const latest = useRef(form);
  useEffect(() => {
    latest.current = form;
  }, [form]);
  const update = useCallback((next: FormState) => {
    latest.current = next;
    setForm(next);
  }, []);

  // No dates in the past. Set in the browser, because the page is built ahead of time.
  useEffect(() => {
    const d = new Date();
    const pad = (n: number) => String(n).padStart(2, '0');
    if (dateRef.current) dateRef.current.min = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }, []);

  const openQuote = useCallback(
    (r: QuoteRequest = {}) => {
      const preset = r.example ? roomPreset(r.example) : (r.preset ?? '');
      const choice = choiceFor(r.key);
      const next = { ...latest.current };
      if (choice) {
        if (lastSelection.current) notes.current.set(lastSelection.current, next.details);
        const selection = r.example || preset || choice;
        next.service = choice;
        next.details = notes.current.get(selection) ?? preset;
        lastSelection.current = selection;
      }
      if (r.urgent || isUrgentChoice(choice)) next.urgent = true;
      if (r.area !== undefined) next.area = r.area;
      if (r.property !== undefined) next.property = r.property;
      update(next);
      setView('form');
      detailRef.current?.close();
      if (!quoteRef.current?.open) quoteRef.current?.showModal();
      quoteRef.current?.scrollTo(0, 0);
    },
    [update],
  );

  const openDetail = useCallback(
    (key: string, example?: string) => {
      if (!CARDS[key]) return;
      setDetailKey({ key, example });
      if (!detailRef.current?.open) detailRef.current?.showModal();
      detailRef.current?.scrollTo(0, 0);
    },
    [],
  );

  const set = <K extends keyof FormState>(k: K, v: FormState[K]) => update({ ...latest.current, [k]: v });
  // A field with only spaces counts as empty.
  const requireText = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please enter a value.');
  const checkPhone = (value: string) => {
    const v = value.trim();
    phoneRef.current?.setCustomValidity(!v ? 'Enter your phone number.' : uaePhone(v) ? '' : PHONE_ERROR);
  };

  const changeService = (value: string) => {
    const prev = lastSelection.current;
    const next = { ...latest.current, service: value };
    if (prev) notes.current.set(prev, latest.current.details);
    if (prev && prev !== value) next.details = notes.current.get(value) || '';
    if (isUrgentChoice(value)) next.urgent = true;
    lastSelection.current = value;
    update(next);
  };

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    checkPhone(form.phone);
    if (!formRef.current?.reportValidity()) return;
    const date = form.date
      ? (() => {
          const [y, m, d] = form.date.split('-').map(Number);
          return new Date(y, m - 1, d).toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
        })()
      : '';
    setMessage(
      [
        ...(form.urgent ? ['URGENT REQUEST', ''] : []),
        'Hello Fixura, I’d like to book a service.',
        '',
        'Service: ' + serviceLabel(form.service),
        'Property: ' + form.property,
        'Area: ' + form.area.trim(),
        'Details: ' + form.details.trim(),
        ...(form.urgent ? ['Urgent: Yes'] : []),
        ...(date ? ['Preferred date: ' + date] : []),
        ...(form.time ? ['Preferred time: ' + form.time] : []),
        '',
        'Name: ' + form.customer.trim(),
        'Phone: ' + uaePhone(form.phone),
        '',
        'Thank you.',
      ].join('\n'),
    );
    setCopyNote('');
    setView('review');
    quoteRef.current?.scrollTo(0, 0);
  };

  const copy = async () => {
    let copied = false;
    try {
      await navigator.clipboard.writeText(message);
      copied = true;
    } catch {}
    setCopyNote(copied ? 'Request copied.' : 'Select the message and use your device’s Copy command.');
  };

  const wa = CONTACT.whatsapp.replace(/\D/g, '');
  const email = CONTACT.email.trim();
  const encoded = encodeURIComponent(message);
  const subject = encodeURIComponent((form.urgent ? 'URGENT: ' : '') + 'Fixura booking request — ' + serviceLabel(form.service));
  const card = detailKey ? CARDS[detailKey.key] : null;
  const ctx = useMemo(() => ({ openQuote, openDetail }), [openQuote, openDetail]);

  return (
    <Ctx.Provider value={ctx}>
      {children}

      <dialog ref={detailRef} onClick={closeOnBackdrop} aria-labelledby="detail-title" className="sheet">
        <button className="close-btn" onClick={() => detailRef.current?.close()} aria-label="Close service details">
          <Icon name="close" />
        </button>
        {card && detailKey && (
          <div>
            <Image
              src={PHOTOS[card.photo].src}
              width={PHOTOS[card.photo].width}
              height={PHOTOS[card.photo].height}
              alt=""
              className="h-[clamp(11rem,28svh,17.5rem)] w-full object-cover"
              style={{ objectPosition: PHOTO_POSITION[card.photo] }}
            />
            <div className="sheet-body">
              <Eyebrow className="mb-7 md:mb-4">{GROUP_NAMES[card.group]}</Eyebrow>
              <h2 id="detail-title" className="mb-4 text-[clamp(2rem,8.9vw,2.64rem)] leading-[1.06] tracking-[-0.029em] md:text-[clamp(2.38rem,3.32vw,3rem)]">
                {card.name}
              </h2>
              <p className="text-base">{card.description}</p>
              <h3 className="mt-7 mb-2 text-[1.2rem] tracking-[-0.016em]">What we can help with</h3>
              <ul className="mb-7">
                {card.tasks.map((t) => (
                  <li key={t} className="flex items-start gap-3 border-b border-line py-[0.56rem] leading-[1.35] tracking-[-0.02em]">
                    <Icon name="check" className="text-[#db460e]" />
                    {t}
                  </li>
                ))}
              </ul>
              <button className="btn btn-ink w-full" onClick={() => openQuote({ key: detailKey.key, example: detailKey.example })}>
                <Icon name="chat" />
                Book now
              </button>
              {card.page.split('#')[0] !== pathname && (
                <Link href={card.page} className="btn btn-outline mt-3 w-full" onClick={() => detailRef.current?.close()}>
                  {card.pageLabel}
                  <Icon name="arrow" />
                </Link>
              )}
            </div>
          </div>
        )}
      </dialog>

      <dialog ref={quoteRef} onClick={closeOnBackdrop} aria-labelledby="form-title" className="sheet">
        <button className="close-btn" onClick={() => quoteRef.current?.close()} aria-label="Close booking request">
          <Icon name="close" />
        </button>
        <div className="sheet-body">
          <Eyebrow className="mb-7 md:mb-4">Book a service</Eyebrow>
          <h2 id="form-title" className="mb-6 text-[clamp(2rem,8.9vw,2.64rem)] leading-[1.06] tracking-[-0.029em] md:text-[clamp(2.38rem,3.32vw,3rem)]">
            {view === 'form' ? (
              <>
                Tell us <em>what you need.</em>
              </>
            ) : (
              <>
                Review <em>your request.</em>
              </>
            )}
          </h2>

          <form ref={formRef} id="brief" onSubmit={submit} hidden={view !== 'form'} className="grid gap-[1.12rem]">
            <label className="field-label">
              Service
              <select name="service" required className="field" value={form.service} onChange={(e) => changeService(e.target.value)}>
                <option value="">Choose a service</option>
                {QUOTE_GROUPS.map((g) => (
                  <optgroup key={g.label} label={g.label}>
                    {g.options.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.name}
                      </option>
                    ))}
                  </optgroup>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-1 gap-x-2.5 gap-y-[1.12rem] xs:grid-cols-2 md:gap-x-3">
              <label className="field-label min-w-0">
                Property type
                <select name="property" required className="field" value={form.property} onChange={(e) => set('property', e.target.value)}>
                  <option value="">Select type</option>
                  {['Apartment', 'Villa', 'Office', 'Shop', 'Other'].map((p) => (
                    <option key={p}>{p}</option>
                  ))}
                </select>
              </label>
              <label className="field-label min-w-0">
                Area
                <input
                  name="area"
                  required
                  maxLength={80}
                  placeholder="e.g. Dubai Marina"
                  autoComplete="address-level3"
                  className="field"
                  value={form.area}
                  onChange={(e) => {
                    requireText(e);
                    set('area', e.target.value);
                  }}
                />
              </label>
            </div>
            <label className="field-label">
              Job details
              <textarea
                name="details"
                required
                rows={4}
                maxLength={1000}
                placeholder="Where is the issue? What needs to change?"
                className="field resize-y leading-[1.4]"
                value={form.details}
                onChange={(e) => {
                  requireText(e);
                  set('details', e.target.value);
                }}
              />
            </label>
            <label className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[9px] border border-[#8a908c] bg-white px-[0.9rem] py-2 font-semibold has-checked:border-rust has-checked:bg-peach">
              <input
                type="checkbox"
                name="urgent"
                id="urgent"
                className="size-[1.3rem] shrink-0 accent-rust"
                checked={form.urgent}
                onChange={(e) => set('urgent', e.target.checked)}
              />
              <span>This is urgent</span>
            </label>
            <div className="grid grid-cols-1 gap-x-2.5 gap-y-[1.12rem] xs:grid-cols-2 md:gap-x-3">
              <label className="field-label min-w-0">
                <span>
                  Preferred date <span className="text-[0.92em] font-[450] text-muted">(optional)</span>
                </span>
                <input type="date" name="date" id="pref-date" ref={dateRef} className="field" value={form.date} onChange={(e) => set('date', e.target.value)} />
              </label>
              <label className="field-label min-w-0">
                <span>
                  Preferred time <span className="text-[0.92em] font-[450] text-muted">(optional)</span>
                </span>
                <select name="time" className="field" value={form.time} onChange={(e) => set('time', e.target.value)}>
                  <option value="">Any time</option>
                  <option>Morning</option>
                  <option>Afternoon</option>
                  <option>Evening</option>
                </select>
              </label>
            </div>
            <div className="grid grid-cols-1 gap-x-2.5 gap-y-[1.12rem] xs:grid-cols-2 md:gap-x-3">
              <label className="field-label min-w-0">
                Your name
                <input
                  name="customer"
                  required
                  maxLength={80}
                  placeholder="First name"
                  autoComplete="given-name"
                  className="field"
                  value={form.customer}
                  onChange={(e) => {
                    requireText(e);
                    set('customer', e.target.value);
                  }}
                />
              </label>
              <label className="field-label min-w-0">
                Phone number
                <input
                  ref={phoneRef}
                  name="phone"
                  id="phone"
                  type="tel"
                  inputMode="tel"
                  required
                  maxLength={20}
                  placeholder="e.g. 050 123 4567"
                  autoComplete="tel"
                  aria-describedby="phone-help"
                  className="field"
                  value={form.phone}
                  onChange={(e) => {
                    checkPhone(e.target.value);
                    set('phone', e.target.value);
                  }}
                  onBlur={() => {
                    const formatted = uaePhone(form.phone);
                    if (formatted) set('phone', formatted);
                  }}
                />
              </label>
            </div>
            <p id="phone-help" className="-mt-2 text-[0.9rem] leading-[1.45]">
              UAE mobile or landline, e.g. 050 123 4567 or +971 4 123 4567.
            </p>
            <div className="sheet-action flex">
              <button className="btn btn-ink w-full" type="submit">
                Review request
              </button>
            </div>
            <p className="text-[0.95rem] leading-normal">Your details stay on this device until you choose how to share them.</p>
          </form>

          <div id="review" hidden={view !== 'review'}>
            <pre id="message" className="rounded-[10px] bg-stone p-[1.4rem] font-sans text-[1.02rem] leading-[1.54] break-words whitespace-pre-wrap">
              {message}
            </pre>
            <p className="py-5 text-[0.95rem] leading-normal">
              {wa && email
                ? 'Review your message, then open WhatsApp or email to send it. Your visit is confirmed separately.'
                : wa
                  ? 'Review your message, then open WhatsApp to send it, or copy the message. Nothing has been sent yet.'
                  : 'This is a draft. Select your Fixura contact in WhatsApp or email, or copy the message. Nothing has been sent yet.'}{' '}
              You can attach photos to the message in WhatsApp or email before you send it.
            </p>
            <a id="share-wa" className="btn btn-ink w-full" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${wa}?text=${encoded}`}>
              <Icon name="chat" />
              Share via WhatsApp
            </a>
            <div className="mt-3 grid grid-cols-2 gap-2.5">
              <a id="share-email" className="btn btn-outline px-2" href={`mailto:${email}?subject=${subject}&body=${encoded}`}>
                Open email
              </a>
              <button className="btn btn-outline px-2" type="button" onClick={copy}>
                <Icon name="copy" />
                Copy text
              </button>
            </div>
            <span role="status" className="mt-3 block text-[0.9rem]">
              {copyNote}
            </span>
            <button className="text-link" type="button" onClick={() => setView('form')}>
              Edit request
            </button>
          </div>
        </div>
      </dialog>
    </Ctx.Provider>
  );
}
