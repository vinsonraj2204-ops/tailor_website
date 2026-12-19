import type { ProductKind } from '@/lib/types';

export interface OptionChoice { label: string; delta: number }
export interface OptionGroup { label: string; key: string; options: OptionChoice[] }

export const optionGroups: Record<ProductKind, OptionGroup[]> = {
  suit: [
    { label: 'Suit style', key: 'style', options: [
      { label: 'Single-breasted, 2-button', delta: 0 },
      { label: 'Single-breasted, 3-button', delta: 500 },
      { label: 'Double-breasted, 6-on-2', delta: 2500 },
      { label: 'Shawl-collared dinner', delta: 1500 },
    ]},
    { label: 'Lapel style', key: 'lapel', options: [
      { label: 'Peak lapel', delta: 0 },
      { label: 'Notch lapel', delta: 0 },
      { label: 'Shawl lapel', delta: 1200 },
    ]},
    { label: 'Pocket style', key: 'pocket', options: [
      { label: 'Flap pockets', delta: 0 },
      { label: 'Jetted pockets', delta: 0 },
      { label: 'Ticket pocket', delta: 600 },
      { label: 'Patch pockets', delta: 0 },
    ]},
    { label: 'Fit preference', key: 'fit', options: [
      { label: 'Classic', delta: 0 },
      { label: 'Closer cut', delta: 0 },
      { label: 'Relaxed', delta: 0 },
    ]},
    { label: 'Lining', key: 'lining', options: [
      { label: 'Cupro (house standard)', delta: 0 },
      { label: 'Full silk lining', delta: 3000 },
      { label: 'Half-canvas upgrade', delta: 1500 },
    ]},
    { label: 'Buttons', key: 'buttons', options: [
      { label: 'Horn', delta: 0 },
      { label: 'Mother-of-pearl', delta: 500 },
      { label: 'Covered fabric', delta: 0 },
    ]},
  ],
  shirt: [
    { label: 'Collar', key: 'collar', options: [
      { label: 'Spread collar', delta: 0 },
      { label: 'Button-down', delta: 0 },
      { label: 'Cutaway collar', delta: 300 },
      { label: 'Mandarin collar', delta: 300 },
    ]},
    { label: 'Cuff', key: 'cuff', options: [
      { label: 'Single button', delta: 0 },
      { label: 'Double button', delta: 0 },
      { label: 'French cuff', delta: 500 },
      { label: 'Barrel cuff', delta: 0 },
    ]},
    { label: 'Sleeve length', key: 'sleeve', options: [
      { label: 'Full length', delta: 0 },
      { label: 'Half sleeve', delta: 0 },
      { label: 'Short sleeve', delta: -500 },
    ]},
    { label: 'Fit', key: 'fit', options: [
      { label: 'Classic', delta: 0 },
      { label: 'Slim', delta: 0 },
      { label: 'Relaxed', delta: 0 },
    ]},
    { label: 'Placket', key: 'placket', options: [
      { label: 'Standard placket', delta: 0 },
      { label: 'Concealed placket', delta: 300 },
      { label: 'Stud placket', delta: 800 },
    ]},
    { label: 'Monogram', key: 'monogram', options: [
      { label: 'None', delta: 0 },
      { label: 'Inside collar monogram', delta: 500 },
    ]},
  ],
  trouser: [
    { label: 'Fit', key: 'fit', options: [
      { label: 'Classic', delta: 0 },
      { label: 'Slim', delta: 0 },
      { label: 'Relaxed', delta: 0 },
    ]},
    { label: 'Waist style', key: 'waist', options: [
      { label: 'Side adjusters', delta: 0 },
      { label: 'Belt loops', delta: 0 },
      { label: 'Side tabs', delta: 300 },
    ]},
    { label: 'Pleats', key: 'pleats', options: [
      { label: 'Forward pleats (2)', delta: 0 },
      { label: 'Reverse pleats (2)', delta: 0 },
      { label: 'Flat front', delta: 0 },
    ]},
    { label: 'Length', key: 'length', options: [
      { label: 'Full break', delta: 0 },
      { label: 'Half break', delta: 0 },
      { label: 'No break', delta: 0 },
      { label: 'Cropped', delta: -500 },
    ]},
    { label: 'Pockets', key: 'pockets', options: [
      { label: 'Side adjusters + coin pocket', delta: 0 },
      { label: 'Jetted pockets', delta: 0 },
      { label: 'Ticket pocket', delta: 400 },
    ]},
  ],
  blazer: [
    { label: 'Structure', key: 'structure', options: [
      { label: 'Soft / unstructured', delta: 0 },
      { label: 'Half canvas', delta: 1500 },
      { label: 'Full canvas', delta: 2500 },
    ]},
    { label: 'Lapel', key: 'lapel', options: [
      { label: 'Notch lapel', delta: 0 },
      { label: 'Peak lapel', delta: 0 },
      { label: 'Shawl lapel', delta: 1200 },
    ]},
    { label: 'Pockets', key: 'pocket', options: [
      { label: 'Flap pockets', delta: 0 },
      { label: 'Jetted pockets', delta: 0 },
      { label: 'Patch pockets', delta: 0 },
    ]},
    { label: 'Buttons', key: 'buttons', options: [
      { label: 'Horn', delta: 0 },
      { label: 'Metal', delta: 400 },
      { label: 'Covered fabric', delta: 0 },
    ]},
  ],
  waistcoat: [
    { label: 'Closure', key: 'closure', options: [
      { label: 'Five-button, V-back', delta: 0 },
      { label: 'Four-button, lower stance', delta: 0 },
      { label: 'Six-button double-breasted', delta: 800 },
    ]},
    { label: 'Fabric', key: 'fabric', options: [
      { label: 'Match suiting', delta: 0 },
      { label: 'Contrast tweed', delta: 0 },
      { label: 'Silk blend', delta: 1500 },
    ]},
    { label: 'Lapel', key: 'lapel', options: [
      { label: 'Shawl lapel', delta: 0 },
      { label: 'Notch lapel', delta: 0 },
      { label: 'No lapel', delta: -300 },
    ]},
  ],
  womens: [
    { label: 'Garment type', key: 'gtype', options: [
      { label: 'As shown', delta: 0 },
      { label: 'Jacket only', delta: -35 },
      { label: 'Trouser only', delta: -40 },
      { label: 'Skirt instead of trouser', delta: -5 },
    ]},
    { label: 'Fabric', key: 'fabric', options: [
      { label: 'As shown', delta: 0 },
      { label: 'Silk crepe', delta: 4000 },
      { label: 'Cotton twill', delta: -1500 },
      { label: 'Linen blend', delta: -1000 },
    ]},
    { label: 'Fit', key: 'fit', options: [
      { label: 'Classic', delta: 0 },
      { label: 'Closer cut', delta: 0 },
      { label: 'Relaxed', delta: 0 },
    ]},
    { label: 'Neckline / detail', key: 'neck', options: [
      { label: 'As shown', delta: 0 },
      { label: 'V-neck', delta: 0 },
      { label: 'Square neck', delta: 500 },
      { label: 'Boat neck', delta: 500 },
    ]},
    { label: 'Lining', key: 'lining', options: [
      { label: 'House cupro', delta: 0 },
      { label: 'Full silk', delta: 3000 },
      { label: 'Unlined', delta: -800 },
    ]},
    { label: 'Length', key: 'length', options: [
      { label: 'As shown', delta: 0 },
      { label: 'Midi', delta: 0 },
      { label: 'Floor length', delta: 5000 },
    ]},
  ],
};

// Colours offered across the range (swatch hex used in the UI).
export const colourways = [
  { label: 'As pictured', hex: '#645344' },
  { label: 'Midnight', hex: '#22252c' },
  { label: 'Warm Stone', hex: '#b5a48e' },
  { label: 'Ivory', hex: '#efe9dd' },
  { label: 'Bordeaux', hex: '#5e2430' },
  { label: 'Sage', hex: '#8a9477' },
];
