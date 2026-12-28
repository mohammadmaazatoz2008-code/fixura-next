'use client';

import type { ReactNode } from 'react';
import { useQuote, type QuoteRequest } from './QuoteProvider';

/** A button that opens the quote form, optionally with a service chosen. */
export function QuoteButton({
  quote,
  urgent,
  preset,
  className = '',
  children,
}: {
  quote?: string;
  urgent?: boolean;
  preset?: string;
  className?: string;
  children: ReactNode;
}) {
  const { openQuote } = useQuote();
  const request: QuoteRequest = { key: quote, urgent, preset };
  return (
    <button type="button" className={className} data-quote={quote ?? ''} onClick={() => openQuote(request)}>
      {children}
    </button>
  );
}

/** A button that opens a service's detail sheet. */
export function DetailButton({ detail, className = '', children }: { detail: string; className?: string; children: ReactNode }) {
  const { openDetail } = useQuote();
  return (
    <button type="button" className={className} data-detail={detail} onClick={() => openDetail(detail)}>
      {children}
    </button>
  );
}
