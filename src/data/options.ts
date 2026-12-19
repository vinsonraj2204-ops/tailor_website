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
  saree: [
    { label: 'Fabric', key: 'fabric', options: [
      { label: 'Kanjivaram silk', delta: 0 },
      { label: 'Katan silk', delta: 4000 },
      { label: 'Soft silk', delta: -3000 },
      { label: 'Cotton mulmul', delta: -5000 },
      { label: 'Georgette', delta: -2000 },
    ]},
    { label: 'Border style', key: 'border', options: [
      { label: 'Temple border', delta: 0 },
      { label: 'Broad zari border', delta: 2000 },
      { label: 'Minimal border', delta: -1000 },
      { label: 'Contrast border', delta: 500 },
    ]},
    { label: 'Zari work', key: 'zari', options: [
      { label: 'Pure zari pallu', delta: 0 },
      { label: 'Checkered zari', delta: 1000 },
      { label: 'No zari (cotton look)', delta: -2000 },
    ]},
    { label: 'Blouse', key: 'blouse', options: [
      { label: 'Matching blouse', delta: 0 },
      { label: 'Contrast blouse', delta: 800 },
      { label: 'Embroidered blouse', delta: 2500 },
      { label: 'Readymade blouse', delta: -500 },
    ]},
    { label: 'Drape', key: 'drape', options: [
      { label: 'Nivi drape', delta: 0 },
      { label: 'Madisar seedhusam', delta: 3000 },
      { label: 'Seedha pallu', delta: 0 },
    ]},
  ],
  salwar: [
    { label: 'Fabric', key: 'fabric', options: [
      { label: 'As shown', delta: 0 },
      { label: 'Silk blend', delta: 2500 },
      { label: 'Cotton', delta: -800 },
      { label: 'Georgette', delta: 1200 },
    ]},
    { label: 'Neck design', key: 'neck', options: [
      { label: 'Round neck', delta: 0 },
      { label: 'V-neck', delta: 0 },
      { label: 'Keyhole neck', delta: 500 },
      { label: 'Square neck', delta: 500 },
    ]},
    { label: 'Sleeve style', key: 'sleeve', options: [
      { label: 'Full sleeve', delta: 0 },
      { label: 'Three-quarter', delta: 0 },
      { label: 'Short sleeve', delta: -300 },
      { label: 'Sleeveless', delta: -500 },
    ]},
    { label: 'Bottom style', key: 'bottom', options: [
      { label: 'Churidar', delta: 0 },
      { label: 'Salwar', delta: 0 },
      { label: 'Palazzo', delta: 500 },
      { label: 'Patiala salwar', delta: 800 },
    ]},
    { label: 'Fit', key: 'fit', options: [
      { label: 'Classic', delta: 0 },
      { label: 'Closer cut', delta: 0 },
      { label: 'Relaxed', delta: 0 },
    ]},
    { label: 'Dupatta', key: 'dupatta', options: [
      { label: 'Matching dupatta', delta: 0 },
      { label: 'Contrast dupatta', delta: 1000 },
      { label: 'Embroidered dupatta', delta: 3000 },
      { label: 'No dupatta', delta: -1500 },
    ]},
  ],
  kurti: [
    { label: 'Fabric', key: 'fabric', options: [
      { label: 'As shown', delta: 0 },
      { label: 'Pure cotton', delta: -500 },
      { label: 'Cotton silk', delta: 1000 },
      { label: 'Georgette', delta: 1500 },
      { label: 'Handloom cotton', delta: 800 },
    ]},
    { label: 'Length', key: 'length', options: [
      { label: 'Knee length', delta: 0 },
      { label: 'Calf length', delta: 0 },
      { label: 'Midi length', delta: 500 },
      { label: 'Floor length', delta: 3000 },
    ]},
    { label: 'Neck design', key: 'neck', options: [
      { label: 'Round neck', delta: 0 },
      { label: 'V-neck', delta: 0 },
      { label: 'Keyhole neck', delta: 500 },
      { label: 'Mandarin collar', delta: 500 },
    ]},
    { label: 'Sleeve design', key: 'sleeve', options: [
      { label: 'Full sleeve', delta: 0 },
      { label: 'Three-quarter', delta: 0 },
      { label: 'Short sleeve', delta: -300 },
      { label: 'Cap sleeve', delta: -500 },
    ]},
    { label: 'Fit', key: 'fit', options: [
      { label: 'Straight', delta: 0 },
      { label: 'Flared (anarkali)', delta: 1000 },
      { label: 'Relaxed', delta: 0 },
    ]},
  ],
  kurta: [
    { label: 'Fabric', key: 'fabric', options: [
      { label: 'As shown', delta: 0 },
      { label: 'Pure cotton', delta: -600 },
      { label: 'Silk', delta: 2500 },
      { label: 'Cotton silk', delta: 1200 },
      { label: 'Linen blend', delta: 800 },
    ]},
    { label: 'Collar', key: 'collar', options: [
      { label: 'Band collar', delta: 0 },
      { label: 'Spread collar', delta: 0 },
      { label: 'Mandarin (nehru) collar', delta: 800 },
      { label: 'No collar', delta: 0 },
    ]},
    { label: 'Sleeve', key: 'sleeve', options: [
      { label: 'Full sleeve', delta: 0 },
      { label: 'Three-quarter', delta: 0 },
      { label: 'Short sleeve', delta: -400 },
    ]},
    { label: 'Length', key: 'length', options: [
      { label: 'Knee length', delta: 0 },
      { label: 'Below knee', delta: 0 },
      { label: 'Calf length', delta: 1000 },
      { label: 'Ankle length', delta: 2000 },
    ]},
    { label: 'Fit', key: 'fit', options: [
      { label: 'Classic', delta: 0 },
      { label: 'Slim', delta: 0 },
      { label: 'Relaxed', delta: 0 },
    ]},
    { label: 'Bottom pairing', key: 'bottom', options: [
      { label: 'Churidar', delta: 0 },
      { label: 'Pyjama', delta: 800 },
      { label: 'Jeans / trousers', delta: 0 },
      { label: 'Veshti / dhoti', delta: 1500 },
      { label: 'Kurta only', delta: -1500 },
    ]},
  ],
  casual: [
    { label: 'Fabric', key: 'fabric', options: [
      { label: 'As shown', delta: 0 },
      { label: 'Compact cotton', delta: 0 },
      { label: 'Pima cotton', delta: 500 },
      { label: 'Slub cotton', delta: 0 },
      { label: 'Heavyweight cotton', delta: 400 },
      { label: 'Linen blend', delta: 800 },
    ]},
    { label: 'Fit', key: 'fit', options: [
      { label: 'Regular', delta: 0 },
      { label: 'Slim', delta: 0 },
      { label: 'Relaxed', delta: 0 },
      { label: 'Oversized', delta: 200 },
    ]},
    { label: 'Sleeve', key: 'sleeve', options: [
      { label: 'Short sleeve', delta: 0 },
      { label: 'Full sleeve', delta: 0 },
      { label: 'Half sleeve', delta: 0 },
    ]},
    { label: 'Collar', key: 'collar', options: [
      { label: 'Crew neck', delta: 0 },
      { label: 'V-neck', delta: 0 },
      { label: 'Polo collar', delta: 400 },
      { label: 'Camp collar', delta: 600 },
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
