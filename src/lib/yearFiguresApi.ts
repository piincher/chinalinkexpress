/** Rounded figures of one year for « Notre année » (GET /api/v2/public/year-figures/:year). */
import { API_CONFIG } from '@/config/api';

export interface YearFigures {
  /** Each figure is null when there is nothing worth showing; the page leaves it out. */
  photosOver: number | null;
  photographedPerTen: number | null;
  averageRating: number | null;
  asOf: string;
}

const num = (v: unknown) => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? v : null);

export async function fetchYearFigures(year: string, fallback: YearFigures): Promise<YearFigures> {
  try {
    const res = await fetch(`${API_CONFIG.BASE_URL}/api/v2/public/year-figures/${year}`, {
      signal: AbortSignal.timeout(8000),
      next: { revalidate: 3600 },
    });
    const d = res.ok ? (await res.json())?.data : null;
    if (typeof d?.computedAt !== 'string' || Number.isNaN(Date.parse(d.computedAt))) return fallback;
    return {
      photosOver: num(d.photosOver),
      photographedPerTen: num(d.photographedPerTen),
      averageRating: num(d.averageRating),
      asOf: d.computedAt,
    };
  } catch {
    return fallback;
  }
}
