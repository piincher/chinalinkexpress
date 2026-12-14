/**
 * App screenshots, imported so their URL carries a content hash. Browsers keep /public images
 * for a year (next.config.ts): a screenshot replaced under the same URL never reaches past visitors.
 */
import compte from '@/../public/media/app/guide/compte.webp';
import adresseEnvoi from '@/../public/media/app/guide/adresse-envoi.webp';
import fiche from '@/../public/media/app/guide/fiche.webp';
import accueil from '@/../public/media/app/guide/accueil.webp';
import marchandises from '@/../public/media/app/guide/marchandises.webp';
import detail from '@/../public/media/app/guide/detail.webp';
import entrepot3d from '@/../public/media/app/guide/entrepot-3d.webp';
import chaine from '@/../public/media/app/guide/chaine.webp';
import expeditions from '@/../public/media/app/guide/expeditions.webp';
import carte from '@/../public/media/app/guide/carte.webp';
import commandes from '@/../public/media/app/guide/commandes.webp';
import points from '@/../public/media/app/guide/points.webp';
import notifications from '@/../public/media/app/guide/notifications.webp';

export { default as adresseScreen } from '@/../public/media/app/adresse.webp';
export { default as colisScreen } from '@/../public/media/app/colis.webp';
export { default as conteneurScreen } from '@/../public/media/app/conteneur.webp';
export { default as statutScreen } from '@/../public/media/app/statut.webp';

/** /application guide, by file name in public/media/app/guide. */
export const GUIDE_SCREENS = {
  compte,
  'adresse-envoi': adresseEnvoi,
  fiche,
  accueil,
  marchandises,
  detail,
  'entrepot-3d': entrepot3d,
  chaine,
  expeditions,
  carte,
  commandes,
  points,
  notifications,
} as const;
