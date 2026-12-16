/**
 * What a person writes each December for « Notre année »; the figures come from the API.
 * A new year = one new entry here. A year without an entry has no page.
 *
 * Owner rules 2026-12-17: no size figures (containers, m³, parcels, clients), air shown
 * as well as sea, and plans never carry a date.
 */
import type { StaticImageData } from 'next/image';
import type { YearFigures } from '@/lib/yearFiguresApi';
import carte from '@/../public/media/app/guide/carte.webp';
import expeditions from '@/../public/media/app/guide/expeditions.webp';
import statut from '@/../public/media/app/statut.webp';
import bilan from '@/../public/media/app/bilan.webp';
import colis from '@/../public/media/proof/generator.webp';

export interface YearStory {
  /** Wide first (map, photo), then phone screens. */
  built: { title: string; text: string; src: StaticImageData; alt: string; kind: 'map' | 'photo' | 'phone' }[];
  next: { title: string; text: string }[];
  /** Figures checked by hand, shown with their own date when the API cannot be reached. */
  checked: YearFigures;
}

export const STORIES: Record<string, YearStory> = {
  '2026': {
    built: [
      { title: 'La carte en direct', text: 'Suivez votre conteneur, de la Chine à Bamako.', src: carte, alt: 'Carte de suivi d’un conteneur dans l’application', kind: 'map' },
      { title: 'Vos colis en photo', text: 'Pris en photo dès leur réception en Chine.', src: colis, alt: 'Photo de réception d’un groupe électrogène, infos client masquées', kind: 'photo' },
      { title: 'Chaque étape, datée', text: 'De la Chine au retrait, avec une notification.', src: statut, alt: 'Étapes d’un colis dans l’application', kind: 'phone' },
      { title: 'Une application repensée', text: 'Vos envois par avion et par bateau, au même endroit.', src: expeditions, alt: 'Un envoi aérien et un envoi maritime dans l’application', kind: 'phone' },
      { title: 'Votre bilan de l’année', text: 'Votre année en une image, à partager.', src: bilan, alt: 'Exemple d’image du bilan de l’année', kind: 'phone' },
    ],
    next: [
      { title: 'Une date de retrait estimée', text: 'Une période claire pour savoir quand vos colis seront prêts. Nous y travaillons.' },
      { title: 'Plus de destinations', text: 'Livrer vos marchandises au-delà de Bamako et Kampala.' },
    ],
    checked: { photosOver: 1100, photographedPerTen: 9, averageRating: 4.9, asOf: '2026-12-17T00:00:00.000Z' },
  },
};
