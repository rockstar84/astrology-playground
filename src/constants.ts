export const ASTRO_SIGNS = [
    { id: 'aries', name: 'Aries', abbr: 'Ar', sno: 1 },
    { id: 'taurus', name: 'Taurus', abbr: 'Ta', sno: 2 },
    { id: 'gemini', name: 'Gemini', abbr: 'Ge', sno: 3 },
    { id: 'cancer', name: 'Cancer', abbr: 'Ca', sno: 4 },
    { id: 'leo', name: 'Leo', abbr: 'Le', sno: 5 },
    { id: 'virgo', name: 'Virgo', abbr: 'Vi', sno: 6 },
    { id: 'libra', name: 'Libra', abbr: 'Li', sno: 7 },
    { id: 'scorpio', name: 'Scorpio', abbr: 'Sc', sno: 8 },
    { id: 'sagittarius', name: 'Sagittarius', abbr: 'Sg', sno: 9 },
    { id: 'capricorn', name: 'Capricorn', abbr: 'Cp', sno: 10 },
    { id: 'aquarius', name: 'Aquarius', abbr: 'Aq', sno: 11 },
    { id: 'pisces', name: 'Pisces', abbr: 'Pi', sno: 12 },
];

export const HOUSE_GRID = [
    { pos: 1, style: "col-start-1 row-start-1" }, { pos: 2, style: "col-start-2 row-start-1" }, { pos: 3, style: "col-start-3 row-start-1" }, { pos: 4, style: "col-start-4 row-start-1" },
    { pos: 12, style: "col-start-1 row-start-2" }, { pos: 5, style: "col-start-4 row-start-2" },
    { pos: 11, style: "col-start-1 row-start-3" }, { pos: 6, style: "col-start-4 row-start-3" },
    { pos: 10, style: "col-start-1 row-start-4" }, { pos: 9, style: "col-start-2 row-start-4" }, { pos: 8, style: "col-start-3 row-start-4" }, { pos: 7, style: "col-start-4 row-start-4" },
];

export const PLANETS = [
    { id: 'lagna', name: 'Lagna', abbr: 'La' },
    { id: 'sun', name: 'Sun', abbr: 'Su' },
    { id: 'moon', name: 'Moon', abbr: 'Mo' },
    { id: 'mars', name: 'Mars', abbr: 'Ma', canRetrograde: true },
    { id: 'mercury', name: 'Mercury', abbr: 'Me', canRetrograde: true },
    { id: 'jupiter', name: 'Jupiter', abbr: 'Ju', canRetrograde: true },
    { id: 'venus', name: 'Venus', abbr: 'Ve', canRetrograde: true },
    { id: 'saturn', name: 'Saturn', abbr: 'Sa', canRetrograde: true },
    { id: 'rahu', name: 'Rahu', abbr: 'Ra' },
    { id: 'ketu', name: 'Ketu', abbr: 'Ke' },
];