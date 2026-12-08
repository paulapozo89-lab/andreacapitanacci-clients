import izaguirre from "./izaguirre.json";
import alanLety from "./alan-lety.json";
import cumpleCayetana from "./cumple-cayetana.json";
import type { Lang } from "./i18n";

export type Photo = { name: string; w: number; h: number; bytes: number };
export type Section = { id: string; title: string; photos: Photo[] };
export type Gallery = {
  slug: string;
  client: string;
  occasion: string;
  date: string;
  /** Nombre de la variable de entorno que guarda la clave de esta galería. */
  passwordEnv: string;
  /** Idioma de la interfaz. Por defecto inglés. */
  lang?: Lang;
  /** Prefijo de los ZIP por colección (p. ej. "Izaguirre" → Izaguirre_Studio-Black.zip). */
  filePrefix: string;
  sections: Section[];
};

/**
 * Galerías de clientes. Para agregar una nueva:
 * 1. Fotos en public/g/<slug>/{grid,view,full}
 * 2. JSON de secciones en lib/<slug>.json
 * 3. Entrada aquí + variable de entorno GALLERY_PASSWORD_<SLUG> en Vercel
 */
export const GALLERIES: Record<string, Gallery> = {
  izaguirre: {
    slug: "izaguirre",
    client: "Izaguirre Law Firm",
    occasion: "Brand Photoshoot",
    date: "October 2026",
    passwordEnv: "GALLERY_PASSWORD_IZAGUIRRE",
    filePrefix: "Izaguirre",
    sections: izaguirre.sections,
  },
  "alan-lety": {
    slug: "alan-lety",
    client: "Alan y Lety",
    occasion: "Sesión navideña",
    date: "Diciembre 2026",
    passwordEnv: "GALLERY_PASSWORD_ALAN_LETY",
    lang: "es",
    filePrefix: "Alan-y-Lety",
    sections: alanLety.sections,
  },
  "cumple-cayetana": {
    slug: "cumple-cayetana",
    client: "Cayetana",
    occasion: "Fiesta de cumpleaños",
    date: "Noviembre 2026",
    passwordEnv: "GALLERY_PASSWORD_CUMPLE_CAYETANA",
    lang: "es",
    filePrefix: "Cumple-Cayetana",
    sections: cumpleCayetana.sections,
  },
};

export function getGallery(slug: string): Gallery | null {
  return Object.prototype.hasOwnProperty.call(GALLERIES, slug) ? GALLERIES[slug] : null;
}
