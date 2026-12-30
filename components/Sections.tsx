import Link from 'next/link';
import { Icon } from './Icon';
import { QuoteButton } from './QuoteButton';
import { Accent, Eyebrow, RichText, SideNote, SplitHeading } from './ui';
import { CATEGORIES, type Category, type Faq, type Step } from '@/data/services';

/** "How it works": three steps. */
export function Process({
  id = 'process',
  eyebrow = 'How it works',
  heading,
  steps,
  quote = '',
  button = 'Start a request',
}: {
  id?: string;
  eyebrow?: string;
  heading: [string, string];
  steps: Step[];
  quote?: string;
  button?: string;
}) {
  return (
    <section id={id} className="wrap border-t border-line py-section">
      <Eyebrow>{eyebrow}</Eyebrow>
      <SplitHeading title={<Accent text={heading} />}>
        <QuoteButton quote={quote} className="btn btn-ink hidden md:inline-flex">
          {button}
          <Icon name="chat" />
        </QuoteButton>
      </SplitHeading>
      <ol className="mt-[1.4rem] grid grid-cols-1 gap-4 md:mt-[clamp(2.8rem,4.6vw,5.4rem)] md:grid-cols-3 md:gap-[1.45rem] xl:gap-[clamp(2rem,4.2vw,6rem)]">
        {steps.map((s) => (
          <li
            key={s.title}
            className="grid grid-cols-[2.02rem_1fr] gap-x-4 gap-y-2 border-t border-line pt-4 md:block md:pt-8"
          >
            <Icon name={s.icon} className="row-span-2 size-[1.86rem] stroke-[1.45] text-rust-light md:mb-[1.8rem] md:size-[2.45rem]" />
            <h3 className="md:text-[1.4rem] xl:text-[clamp(1.52rem,1.95vw,2.42rem)]">{s.title}</h3>
            <p className="md:mt-[0.88rem]">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** FAQs. Native <details name> keeps one answer open at a time. */
export function FaqSection({ items }: { items: Faq[] }) {
  return (
    <section id="faq" className="wrap grid grid-cols-1 gap-[1.85rem] border-t border-line py-section md:gap-10 xl:grid-cols-[39%_55%] xl:justify-between">
      <div>
        <Eyebrow>FAQs</Eyebrow>
        <h2>
          Good to <em>know.</em>
        </h2>
      </div>
      <div id="answers">
        {items.map((f, i) => (
          <details key={f.q} name="faq" open={i === 0} className="faq-item">
            <summary>{f.q}</summary>
            <p>
              <RichText text={f.a} />
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Grid of service links with icons ("Other services", About, 404). */
export function ServiceLinks({ categories }: { categories: Category[] }) {
  return (
    <div className="mt-[clamp(2rem,3vw,3rem)] grid grid-cols-1 gap-3 min-[601px]:grid-cols-2 min-[601px]:gap-[clamp(0.9rem,1.5vw,1.8rem)] min-[1101px]:grid-cols-4">
      {categories.map((c) => (
        <Link
          key={c.slug}
          href={`/${c.slug}`}
          className="grid grid-cols-[auto_minmax(0,1fr)] content-start items-start gap-x-4 rounded-corner border border-line px-[1.2rem] py-[1.15rem] transition-colors hover:border-orange hover:bg-white min-[601px]:flex min-[601px]:flex-col min-[601px]:px-[1.7rem] min-[601px]:py-[1.6rem]"
        >
          <span className="row-span-2 mt-0.5 text-rust-light min-[601px]:mt-0 min-[601px]:mb-[0.8rem]">
            <Icon name={c.icon} className="size-[1.6rem]" />
          </span>
          <strong className="mb-[0.2rem] block text-[1.15rem] min-[601px]:mb-[0.4rem] min-[601px]:text-[1.25rem]">{c.name}</strong>
          <span className="text-muted">{c.short}</span>
        </Link>
      ))}
    </div>
  );
}

export function MoreServices({
  current,
  eyebrow = 'More from Fixura',
  heading = ['Other services', 'in Dubai.'],
}: {
  current?: string;
  eyebrow?: string;
  heading?: [string, string];
}) {
  return (
    <section id="more" className="wrap py-section">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2>
        <Accent text={heading} />
      </h2>
      <ServiceLinks categories={CATEGORIES.filter((c) => c.slug !== current)} />
    </section>
  );
}

/** A category's service cards, each with its own icon and a quote button. */
export function SubServices({ category: c }: { category: Category }) {
  return (
    <section id="services" className="wrap py-section">
      <Eyebrow>{/services$/i.test(c.name) ? c.name : `${c.name} services`}</Eyebrow>
      <SplitHeading title={<Accent text={c.heading} />}>
        <SideNote>Choose a service to request a quote. Your choice is added to the form, so you only need to add the details.</SideNote>
      </SplitHeading>
      <div className={`mt-[clamp(2rem,3.4vw,3.4rem)] grid grid-cols-1 gap-3 min-[601px]:grid-cols-2 min-[601px]:gap-[clamp(0.9rem,1.4vw,1.5rem)] ${c.items.length === 4 ? 'min-[1101px]:grid-cols-4' : 'min-[1001px]:grid-cols-3'}`}>
        {c.items.map((i) => (
          <article
            key={i.id}
            id={i.id}
            className="group grid scroll-mt-8 grid-cols-[auto_minmax(0,1fr)] content-start items-start gap-x-4 rounded-2xl border border-line bg-white px-[1.2rem] py-[1.15rem] transition duration-300 hover:-translate-y-0.5 hover:border-[#e3c3ad] hover:shadow-[0_18px_40px_-24px_#6b45204d] target:border-orange target:shadow-[0_0_0_4px_#ff642e2e] min-[601px]:flex min-[601px]:flex-col min-[601px]:p-[clamp(1.4rem,2vw,2rem)]"
          >
            <span className="row-span-3 grid size-10 place-items-center rounded-xl bg-peach text-rust-light min-[601px]:mb-[1.2rem] min-[601px]:size-[2.8rem]">
              <Icon name={i.icon} className="size-[1.35rem]" />
            </span>
            <h3 className="mt-[0.45rem] mb-[0.35rem] text-[clamp(1.15rem,1.35vw,1.35rem)] tracking-[-0.025em] min-[601px]:mt-0 min-[601px]:mb-[0.45rem]">{i.name}</h3>
            <p className="mb-[0.8rem] text-base leading-normal min-[601px]:mb-[1.3rem]">{i.text}</p>
            <QuoteButton quote={`${c.key}/${i.id}`} urgent={i.urgent} className="arrow-link mt-auto justify-self-start">
              Get a quote
              <Icon name="arrow" />
            </QuoteButton>
          </article>
        ))}
      </div>
      <p className="mt-8">
        Don’t see your job?{' '}
        <QuoteButton quote={c.key} className="inline-link">
          Describe it in a quote request
        </QuoteButton>{' '}
        and we’ll let you know if we can help.
      </p>
    </section>
  );
}
