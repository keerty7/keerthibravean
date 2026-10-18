import { describe, expect, it } from 'vitest';
import { RECEPTION_TABLE_COLUMNS, RECEPTION_TABLES, TABLE_NAMES, normalizeGuestName, tableMeaning } from './reception-seating';

describe('Reception seating rules', () => {
  it('numbers all twenty table names in the requested order', () => {
    expect(RECEPTION_TABLES.map(t => `${t.number}: ${t.name}`)).toEqual([
      '1: Anbu', '2: Nila', '3: Natchathiram', '4: Kanavu', '5: Vennila', '6: Thendral', '7: Kaadhal', '8: Vaanam', '9: Nithiyam', '10: Inimai', '11: Uyire', '12: Idhayam', '13: Alai', '14: Amudham', '15: Inbam', '16: Oli', '17: Malar', '18: Saaral', '19: Innisai', '20: Maayil',
    ]);
    expect(TABLE_NAMES.length).toBe(20);
  });
  it('places ten tables of 10–12 on each side', () => {
    expect(RECEPTION_TABLES.filter(t => t.side === 'left')).toHaveLength(10);
    expect(RECEPTION_TABLES.filter(t => t.side === 'right')).toHaveLength(10);
    expect(RECEPTION_TABLES.every(t => t.seats === '10–12')).toBe(true);
  });
  it('groups columns as 3–3–4, dance floor, 4–3–3 in table order', () => {
    expect(RECEPTION_TABLE_COLUMNS.map(column => column.map(table => table.number))).toEqual([
      [1, 2, 3], [4, 5, 6], [7, 8, 9, 10],
      [11, 12, 13, 14], [15, 16, 17], [18, 19, 20],
    ]);
  });
  it('gives every table an English meaning in the same order', () => {
    expect(RECEPTION_TABLES.map(t => `${t.number}: ${t.name} (${t.meaning})`)).toEqual([
      '1: Anbu (Love)', '2: Nila (Moon)', '3: Natchathiram (Star)', '4: Kanavu (Dream)', '5: Vennila (Moonlight)', '6: Thendral (Breeze)', '7: Kaadhal (Devotion)', '8: Vaanam (Sky)', '9: Nithiyam (Eternity)', '10: Inimai (Sweetness)', '11: Uyire (My Life)', '12: Idhayam (Heart)', '13: Alai (Wave)', '14: Amudham (Nectar)', '15: Inbam (Bliss)', '16: Oli (Light)', '17: Malar (Flower)', '18: Saaral (Shade)', '19: Innisai (Music)', '20: Maayil (Peacock)',
    ]);
    expect(RECEPTION_TABLES.every(t => t.meaning.length > 0)).toBe(true);
    expect(tableMeaning(1)).toBe('Love');
    expect(tableMeaning(20)).toBe('Peacock');
  });
  it('matches full names regardless of case and extra spaces', () => {
    expect(normalizeGuestName('  Jane   Smith ')).toBe('jane smith');
    expect(normalizeGuestName('JANE SMITH')).toBe('jane smith');
    expect(normalizeGuestName('Jane Smith')).not.toBe(normalizeGuestName('Jane Jones'));
  });
});