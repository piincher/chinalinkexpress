/**
 * Notre année — the company's year, one page per year (/fr/notre-annee/2026).
 * Figures come from the API, texts from ./stories.ts. French only: the push
 * that announces it goes to app clients.
 */

import type { Metadata } from 'next';
import type { CSSProperties } from 'react';
import Image from 'next/image';
import { notFound, redirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import { generatePageMetadata } from '@/config/seo-advanced';
import { Shell } from '@/components/site';
import { Reveal } from '@/components/motion';
import { AppStoreButtons } from '@/components/shared/AppStoreButtons';
import loaded from '@/../public/media/container-loaded.webp';
import consolidation from '@/../public/media/steps/consolidation.webp';
import volumes from '@/../public/media/steps/gros-volumes.webp';
import expedition from '@/../public/media/steps/expedition.webp';
import livraison from '@/../public/media/steps/livraison.webp';
import { fetchYearFigures, type YearFigures } from '@/lib/yearFiguresApi';
import { STORIES } from './stories';
import s from './annee.module.css';

const figuresToShow = (f: YearFigures) => [
  // toLocaleString puts a narrow no-break space between thousands.
  ...(f.photosOver ? [{ value: `+${f.photosOver.toLocaleString('fr-FR')}`, label: 'photos de vos marchandises' }] : []),
  ...(f.photographedPerTen ? [{ value: `${f.photographedPerTen} sur 10`, label: 'colis photographiés à la réception' }] : []),
  ...(f.averageRating ? [{ value: `${f.averageRating.toLocaleString('fr-FR')}/5`, label: 'la note de nos clients' }] : []),
];

/** Our own footage only: warehouse and loading in China, unloading in Bamako. */
const STRIP = [
  { src: consolidation, alt: 'Colis dans notre entrepôt en Chine' },
  { src: volumes, alt: 'Une caisse déplacée au chariot élévateur en Chine' },
  { src: expedition, alt: 'Chargement en Chine' },
  { src: livraison, alt: 'Déchargement à Bamako' },
];

interface Props {
  params: Promise<{ locale: string; year: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { year } = await params;
  if (!Object.hasOwn(STORIES, year)) notFound();
  return generatePageMetadata({
    title: `Notre année ${year}`,
    description: `Par avion et par bateau, de la Chine à chez vous : l’année ${year} de ChinaLink Express.`,
    keywords: `chinalink express ${year}, cargo chine mali`,
    path: `/notre-annee/${year}`,
    locale: 'fr',
    supportedLocales: ['fr'],
  });
}

export default async function NotreAnnee({ params }: Props) {
  const { locale, year } = await params;
  if (!Object.hasOwn(STORIES, year)) notFound();
  // French only: the language menu must not lead to a 404.
  if (locale !== 'fr') redirect(`/fr/notre-annee/${year}`);
  setRequestLocale(locale);
  const { built, next, checked } = STORIES[year];
  const figures = await fetchYearFigures(year, checked);
  const asOf = new Date(figures.asOf).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const following = Number(year) + 1;

  return (
    <>
      <section className={`band-void ${s.hero}`} data-nav-overlay="void">
        <Shell>
          <h1 className={s.heroTitle}>
            Notre année
            <span className={s.year} style={{ '--photo': `url(${loaded.src})` } as CSSProperties}>{year}</span>
          </h1>
          <p className={s.heroLine}>Par avion et par bateau, merci de nous avoir confié vos marchandises.</p>
        </Shell>
      </section>

      <section className={s.numbers}>
        <Shell>
          <dl className={s.figures}>
            {figuresToShow(figures).map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <ul className={s.strip}>
            {STRIP.map(({ src, alt }) => (
              <li key={alt}>
                <Image src={src} alt={alt} sizes="(max-width: 760px) 50vw, 25vw" />
              </li>
            ))}
          </ul>
          <p className={s.asOf}>Colis aériens et maritimes reçus en {year}, chiffres du {asOf}. Note : tous les avis reçus dans l’application.</p>
        </Shell>
      </section>

      <section className={s.built}>
        <Shell>
          <h2 className={s.h2}>Ce que nous avons construit pour vous</h2>
          <ul className={s.cards}>
            {built.map(({ title, text, src, alt, kind }) => (
              <li key={title} className={s[kind]}>
                <Reveal className={s.card}>
                  <div className={s.copy}>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                  <div className={s.media}>
                    <Image src={src} alt={alt} sizes={kind === 'phone' ? '(max-width: 760px) 70vw, 20vw' : '(max-width: 760px) 100vw, 45vw'} />
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Shell>
      </section>

      <section className={s.next}>
        <Shell>
          <h2 className={s.h2}>Et en {following}</h2>
          <ul className={s.plans}>
            {next.map(({ title, text }) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ul>
        </Shell>
      </section>

      <section className={`band-void ${s.end}`}>
        <Shell>
          <h2>À bientôt en {following}.</h2>
          <p>Suivez vos prochains colis dans l’application.</p>
          <AppStoreButtons className={s.stores} />
        </Shell>
      </section>
    </>
  );
}

export function generateStaticParams() {
  return Object.keys(STORIES).map((year) => ({ locale: 'fr', year }));
}

export const revalidate = 3600;
