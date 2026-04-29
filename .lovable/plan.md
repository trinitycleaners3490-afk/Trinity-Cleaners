
The user wants the logo concept to lean into dry-cleaning iconography rather than a generic "T" monogram. Let me revise the logo plan with stronger dry-cleaner symbolism.

**Dry-cleaner visual vocabulary to draw from:**
- Clothes hanger (the universal symbol)
- Garment bag silhouette
- Crisp folded shirt / collar
- Steam wisp
- Suit lapel / bow tie
- Care-label tag (the little tag with circle/triangle/square symbols)
- The international "dry clean only" circle symbol

**Logo concept (single direction, refined):**

Primary mark: A minimalist **clothes hanger** where the hook gracefully curves into a subtle **"T"** form — the hanger is the obvious dry-cleaner cue, the T is the quiet brand signature only noticed on second glance. Sits inside a soft rounded square or stands alone. Navy on cream.

Optional accent: A tiny circle (the "dry clean" care-symbol) used as a bullet/separator in the wordmark lockup — a subtle insider nod for anyone who reads garment tags.

**Build steps (once approved):**

1. **Generate three logo assets** with Nano Banana Pro (transparent PNG, square canvas, flat vector style, navy #1B2A4E):
   - `src/assets/logo-mark.png` — hanger-T mark only
   - `src/assets/logo-horizontal.png` — mark + "Trinity Cleaners" wordmark in Instrument Serif, with a small care-symbol circle as separator
   - `src/assets/logo-mark-light.png` — cream version of the mark for the dark navy footer

2. **Create `src/components/Logo.tsx`** — reusable component with `variant` ("mark" | "horizontal" | "mark-light") and `className` props.

3. **Wire into `SiteHeader.tsx`** — replace the circular "T" + wordmark with `<Logo variant="horizontal" />`.

4. **Wire into `SiteFooter.tsx`** — replace circular "T" with `<Logo variant="mark-light" />`, keep existing wordmark text.

5. **Favicon** — generate a 512×512 square favicon version of the mark and reference it in `src/routes/__root.tsx` head links.

6. **QA** — view each generated asset, check edges/transparency/legibility at small sizes, then `bun run build` to confirm everything resolves.

**Design guardrails:**
- Flat, single-color, vector-feel (no gradients, no 3D, no photorealism)
- Generous padding inside the canvas so the mark doesn't crowd
- Boutique feel (think Aesop, Le Labo) — restrained, not industrial
- Must read clearly at 32px header size
