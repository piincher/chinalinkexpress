/**
 * "Comment utiliser l'application" — every core client screen, in the order a
 * client meets it, on one vertical line. Server component: zero client JS.
 * Screens are real app renders with demo data (public/media/app/guide/*.webp,
 * exported at 640px from chinalink-video-studio/public/generated/<video>/screens).
 */

import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowRight } from 'lucide-react';
import { Band, SectionHead, Shell } from '@/components/site';
import { BUSINESS_INFO, generateHowToSchema } from '@/config/seo-advanced';
import { AppGuideFlow } from './AppGuideFlow';
import { GUIDE_SCREENS } from './appScreens';
import type { Locale } from '@/i18n/config';

// `hint`: centre of the button the step names, as fractions of the image (tap ripple).
// `paper`: the supplier sheet is an A4-like document, not a phone screen.
type GuideStep = { key: string; src: keyof typeof GUIDE_SCREENS; hint?: { x: number; y: number }; paper?: true };
const GUIDE_STEPS: GuideStep[] = [
  { key: 'account', src: 'compte', hint: { x: 0.5, y: 0.8673 } },
  { key: 'address', src: 'adresse-envoi', hint: { x: 0.5372, y: 0.5011 } },
  { key: 'sheet', src: 'fiche', paper: true },
  { key: 'home', src: 'accueil', hint: { x: 0.4743, y: 0.295 } },
  { key: 'goods', src: 'marchandises', hint: { x: 0.303, y: 0.171 } },
  { key: 'detail', src: 'detail', hint: { x: 0.5, y: 0.853 } },
  { key: 'warehouse3d', src: 'entrepot-3d', hint: { x: 0.5, y: 0.45 } },
  { key: 'custody', src: 'chaine', hint: { x: 0.3391, y: 0.7715 } },
  { key: 'shipments', src: 'expeditions', hint: { x: 0.5, y: 0.5699 } },
  { key: 'container', src: 'carte', hint: { x: 0.7746, y: 0.5273 } },
  { key: 'orders', src: 'commandes', hint: { x: 0.3556, y: 0.3164 } },
  { key: 'points', src: 'points', hint: { x: 0.1658, y: 0.3654 } },
  { key: 'notifications', src: 'notifications', hint: { x: 0.29, y: 0.108 } },
];

// Public path, for the HowTo schema only: robots.txt blocks /_next/.
const imgPath = (src: string) => `/media/app/guide/${src}.webp`;

export async function AppGuideLine({ locale }: { locale: Locale }) {
  const t = await getTranslations({ locale, namespace: 'appPage.guide' });

  const schema = generateHowToSchema(
    t('metaName'),
    t('intro'),
    GUIDE_STEPS.map(({ key, src }) => ({
      name: t(`steps.${key}.title`),
      text: `${t(`steps.${key}.text`)} ${t(`steps.${key}.do`)}`,
      image: `${BUSINESS_INFO.url}${imgPath(src)}`,
    })),
    locale,
  );

  return (
    <Band tone="paper-2" id="mode-emploi">
      <Shell>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <SectionHead label={t('eyebrow')} title={t('title')} lede={t('intro')} />

        <AppGuideFlow>
          {GUIDE_STEPS.map((step, i) => {
            const title = t(`steps.${step.key}.title`);
            return (
              <li key={step.key} id={`app-${step.key}`} className="app-guide-step">
                <span className="flow-node" aria-hidden>{String(i + 1).padStart(2, '0')}</span>
                <div className="app-guide-copy">
                  <h3>{title}</h3>
                  <p>{t(`steps.${step.key}.text`)}</p>
                  <p className="app-guide-do">
                    <ArrowRight size={16} aria-hidden />
                    <span>
                      <span className="sr-only">{t('doLabel')} </span>
                      {t(`steps.${step.key}.do`)}
                    </span>
                  </p>
                </div>
                <div
                  className={step.paper ? 'app-guide-paper' : 'app-guide-phone'}
                  data-hint-x={step.hint?.x}
                  data-hint-y={step.hint?.y}
                >
                  <Image
                    src={GUIDE_SCREENS[step.src]}
                    alt={title}
                    sizes="(max-width: 47.5rem) 60vw, 16rem"
                  />
                  {step.hint && <span className="app-guide-tap" aria-hidden />}
                </div>
              </li>
            );
          })}
        </AppGuideFlow>
      </Shell>
    </Band>
  );
}
