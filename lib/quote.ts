import { CATEGORIES, EXTRA_OPTIONS } from '@/data/services';
import { CARDS } from '@/data/content';

export type QuoteOption = { value: string; name: string; urgent?: boolean };
export type QuoteGroup = { label: string; options: QuoteOption[] };

/** Quote-form choices, grouped by category. Names are the same as on the cards and in the menu. */
export const QUOTE_GROUPS: QuoteGroup[] = [
  ...CATEGORIES.map((c) => ({
    label: c.name,
    options: [
      { value: c.key, name: c.name },
      ...c.items.map((i) => ({ value: `${c.key}/${i.id}`, name: i.name, ...(i.urgent ? { urgent: true } : {}) })),
    ],
  })),
  { label: 'Other', options: EXTRA_OPTIONS },
];

const OPTIONS = new Map<string, QuoteOption & { group: string }>(
  QUOTE_GROUPS.flatMap((g) => g.options.map((o) => [o.value, { ...o, group: g.label }] as const)),
);

/** Resolve a button's data (a form value or a card key like "villa") to a form choice. */
export function choiceFor(key: string | undefined): string {
  if (!key) return '';
  if (OPTIONS.has(key)) return key;
  const card = CARDS[key];
  if (card?.quote && OPTIONS.has(card.quote)) return card.quote;
  const base = key.split('/')[0];
  return OPTIONS.has(base) ? base : 'other';
}

export const isUrgentChoice = (value: string) => !!OPTIONS.get(value)?.urgent;

/** "Emergency plumbing (Plumbing)", or just "Plumbing" for a whole category. */
export function serviceLabel(value: string): string {
  const o = OPTIONS.get(value);
  if (!o) return value;
  return o.group !== o.name && o.group !== 'Other' ? `${o.name} (${o.group})` : o.name;
}
