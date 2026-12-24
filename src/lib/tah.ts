// Tažení věcí v kresbě (Loď, Strhni masku, Roztrhni kartu): převod ukazatele do jednotek plátna SVG.
// Tažení je vždycky jen zkratka: totéž jde tlačítkem nebo posuvníkem pod plátnem, takže klávesnice nic neztrácí.

export interface Bod { x: number; y: number }

/** Bod na obrazovce v jednotkách viewBoxu; počítá i s okraji, které kolem kresby nechá promítání. */
export function bodVKresbe(prvek: SVGGraphicsElement, e: { clientX: number; clientY: number }): Bod {
  const svg = prvek.ownerSVGElement ?? (prvek as unknown as SVGSVGElement);
  const m = svg.getScreenCTM();
  if (!m) return { x: 0, y: 0 };
  const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
  return { x: p.x, y: p.y };
}

/** Hodnota v mezích. */
export const vMezich = (n: number, min: number, max: number): number => Math.min(max, Math.max(min, n));
