import { existsSync } from 'node:fs';
import { join } from 'node:path';

import { farbeFuer } from '@/lib/farben';
import type { Locale } from '@/lib/i18n/config';
import { vorschauSrcSet } from '@/lib/vorschau-bild';
import { Ansicht, hatAnsicht, istTelefon } from './ansichten';

export function hatSchaubild(id: string): boolean {
  return hatAnsicht(id) || existsSync(join(process.cwd(), 'public', 'previews', `${id}.webp`));
}

/** Gezeichnete Ansicht statt Foto (fuer die Bildunterschrift). */
export function istGezeichnet(id: string): boolean {
  return hatAnsicht(id);
}

/** Fensteransicht, die am Telefon breiter ist als die Flaeche und gewischt wird. */
export function istWischbar(id: string): boolean {
  return hatAnsicht(id) && !istTelefon(id);
}

export function Schaubild({
  id,
  locale,
  art = 'karte',
  alt,
}: {
  id: string;
  locale: Locale;
  art?: 'karte' | 'gross';
  /** Alternativtext fuer ein Foto; Ansichten tragen ihren eigenen. */
  alt?: string;
}) {
  const farbe = farbeFuer(id);
  const telefon = istTelefon(id);
  const foto = !hatAnsicht(id) && existsSync(join(process.cwd(), 'public', 'previews', `${id}.webp`));
  if (!hatAnsicht(id) && !foto) return null;

  const grund = {
    backgroundColor: '#0d0e11',
    backgroundImage: `radial-gradient(120% 90% at 50% 0%, ${farbe}2e, transparent 60%), radial-gradient(80% 60% at 100% 100%, ${farbe}14, transparent 70%)`,
  };

  if (art === 'karte') {
    return (
      <div className="schaubild relative aspect-[16/10] overflow-hidden rounded-xl border border-border" style={grund}>
        {foto ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={`/previews/${id}.webp`}
            srcSet={vorschauSrcSet(`/previews/${id}.webp`)}
            sizes="(min-width: 1024px) 36rem, 100vw"
            alt={alt ?? ''}
            loading="lazy"
            className="absolute inset-x-[6%] top-[8%] w-[88%] rounded-t-lg border border-border/70 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1"
          />
        ) : telefon ? (
          <div className="absolute left-1/2 top-[7%] w-[38%] -translate-x-1/2 drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-1.5">
            <Ansicht id={id} en={locale === 'en'} />
          </div>
        ) : (
          <div className="absolute inset-x-[5%] top-[7%] drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
            <Ansicht id={id} en={locale === 'en'} />
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="schaubild relative overflow-hidden rounded-2xl border border-border px-[5%] pt-[5%]" style={grund}>
      {foto ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={`/previews/${id}.webp`}
          srcSet={vorschauSrcSet(`/previews/${id}.webp`)}
          sizes="(min-width: 1024px) 64rem, 100vw"
          alt={alt ?? ''}
          className="block w-full rounded-t-xl border border-b-0 border-border/70 shadow-2xl"
        />
      ) : telefon ? (
        <div className="mx-auto -mb-[18%] w-[56%] max-w-[22rem] drop-shadow-2xl sm:w-[34%]">
          <Ansicht id={id} en={locale === 'en'} />
        </div>
      ) : (
        <div
          className="-mb-[3%] overflow-x-auto rounded-t-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
          tabIndex={0}
          role="region"
          aria-label={locale === 'en' ? 'Drawn view, scrolls sideways' : 'Gezeichnete Ansicht, seitlich verschiebbar'}
        >
          <div className="min-w-[34rem] drop-shadow-2xl">
            <Ansicht id={id} en={locale === 'en'} />
          </div>
        </div>
      )}
    </div>
  );
}
