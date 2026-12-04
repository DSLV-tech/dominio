// ─── StoryArt ─────────────────────────────────────────────────────────────────
// Illustrazione del racconto: scene del prologo e degli interludi d'atto
// (public/ui/racconto/, 1376×768) e ritratti dei capi fazione nel dossier
// della lobby (public/ui/personaggi/, 320×320). AVIF con JPEG di riserva,
// generate con Gemini nello stile dello sfondo del titolo. Decorativa: il
// testo accanto dice già tutto. Il riquadro ha subito la sua misura (niente salti
// del testo) e l'immagine compare con una dissolvenza quando è pronta; se il
// file manca o non si carica, sparisce senza lasciare un riquadro vuoto.

import { memo, useState } from 'react';

const BASE = `${import.meta.env.BASE_URL}ui/`;

interface StoryArtProps {
  /** Percorso sotto public/ui/ senza estensione, es. «racconto/atto-1». */
  readonly name: string;
  readonly className: string;
  /** Misure del file (riservano lo spazio prima che arrivi). */
  readonly width?: number;
  readonly height?: number;
}

export const StoryArt = memo(function StoryArt({ name, className, width = 1376, height = 768 }: StoryArtProps) {
  const [state, setState] = useState<'loading' | 'ready' | 'missing'>('loading');
  if (state === 'missing') return null;
  return (
    <picture className={`story-art ${className}${state === 'ready' ? ' is-ready' : ''}`} aria-hidden="true">
      <source type="image/avif" srcSet={`${BASE}${name}.avif`} />
      <img
        src={`${BASE}${name}.jpg`}
        alt=""
        width={width}
        height={height}
        decoding="async"
        onLoad={() => setState('ready')}
        onError={() => setState('missing')}
      />
    </picture>
  );
});
