import { CctvGallery } from './CctvGallery';
import { Icon } from './Icon';
import { Accent, Eyebrow, Photo, SectionHead } from './ui';
import { CCTV_BENEFITS, CCTV_GALLERY } from '@/data/content';

/** The parts only the CCTV page has, above the camera planner. */
export function CctvSections() {
  const b = CCTV_BENEFITS;
  return (
    <div className="bg-sand">
      <section id="benefits" className="wrap grid grid-cols-1 items-center gap-8 py-section xl:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] xl:gap-[clamp(2.5rem,5vw,6rem)]">
        <div>
          <Eyebrow>{b.eyebrow}</Eyebrow>
          <h2 className="section-title">
            <Accent text={b.heading} />
          </h2>
          <p className="mt-4 max-w-[54ch]">{b.text}</p>
          <ul className="mt-7 grid grid-cols-1 gap-x-7 gap-y-6 sm:grid-cols-2">
            {b.items.map((i) => (
              <li key={i.title} className="flex gap-4">
                <span className="badge">
                  <Icon name={i.icon} />
                </span>
                <div>
                  <h3 className="text-[1.2rem]">{i.title}</h3>
                  <p className="mt-1 text-base leading-normal">{i.text}</p>
                </div>
              </li>
            ))}
          </ul>
          <a href="#planner" className="btn btn-ink mt-8">
            <Icon name="camera" />
            Plan my cameras
          </a>
        </div>
        {/* Soft edges, as in the room finder on the home page */}
        <div className="aspect-[1.5] max-xl:order-first">
          <Photo
            shot={b.photo}
            className="[mask-composite:intersect] [mask-image:linear-gradient(0deg,transparent_0%,#000_12%,#000_90%,transparent_100%),linear-gradient(90deg,transparent_0%,#000_9%,#000_91%,transparent_100%)]"
          />
        </div>
      </section>
      <section id="spaces" className="wrap pb-section">
        <SectionHead eyebrow={CCTV_GALLERY.eyebrow} heading={CCTV_GALLERY.heading}>
          {CCTV_GALLERY.text}
        </SectionHead>
        <CctvGallery />
      </section>
    </div>
  );
}
