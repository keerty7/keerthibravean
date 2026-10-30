import { describe, expect, it } from 'vitest';
import { HEAD_TABLE_NUMBER, SEATING_OPTIONS, RECEPTION_TABLE_COLUMNS, RECEPTION_TABLES, TABLE_NAMES, TABLE_TAMIL, normalizeGuestName, tableMeaning, tableTamil } from './reception-seating';

describe('Reception seating rules', () => {
  it('supports the head table separately from all twenty numbered tables', () => {
    expect(HEAD_TABLE_NUMBER).toBe(0);
    expect(SEATING_OPTIONS[0]).toEqual({ number: 0, name: 'Head table', tamil: '', meaning: 'Bride, groom & parents' });
    expect(SEATING_OPTIONS.slice(1).map(t => t.number)).toEqual(Array.from({ length: 20 }, (_, i) => i + 1));
  });
  it('numbers all twenty table names in the requested order', () => {
    expect(RECEPTION_TABLES.map(t => `${t.number}: ${t.name}`)).toEqual([
      '1: Anbu', '2: Nila', '3: Natchathiram', '4: Kanavu', '5: Vennila', '6: Thendral', '7: Amudham', '8: Vaanam', '9: Nithiyam', '10: Inimai', '11: Uyire', '12: Idhayam', '13: Alai', '14: Kaadhal', '15: Inbam', '16: Oli', '17: Malar', '18: Saaral', '19: Innisai', '20: Maayil',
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
      '1: Anbu (Love)', '2: Nila (Moon)', '3: Natchathiram (Star)', '4: Kanavu (Dream)', '5: Vennila (Moonlight)', '6: Thendral (Breeze)', '7: Amudham (Nectar)', '8: Vaanam (Sky)', '9: Nithiyam (Eternity)', '10: Inimai (Sweetness)', '11: Uyire (Life)', '12: Idhayam (Heart)', '13: Alai (Wave)', '14: Kaadhal (Love)', '15: Inbam (Bliss)', '16: Oli (Light)', '17: Malar (Flower)', '18: Saaral (Drizzle)', '19: Innisai (Music)', '20: Maayil (Peacock)',
    ]);
    expect(RECEPTION_TABLES.every(t => t.meaning.length > 0)).toBe(true);
    expect(tableMeaning(1)).toBe('Love');
    expect(tableMeaning(20)).toBe('Peacock');
  });
  it('shows the Tamil script for every table in the same order', () => {
    expect(RECEPTION_TABLES.map(t => `${t.number}: ${t.tamil}`)).toEqual([
      '1: அன்பு', '2: நிலா', '3: நட்சத்திரம்', '4: கனவு', '5: வெண்ணிலா', '6: தென்றல்', '7: அமுதம்', '8: வானம்', '9: நித்தியம்', '10: இனிமை', '11: உயிரே', '12: இதயம்', '13: அலை', '14: காதல்', '15: இன்பம்', '16: ஒளி', '17: மலர்', '18: சாரல்', '19: இன்னிசை', '20: மயில்',
    ]);
    expect(TABLE_TAMIL.length).toBe(20);
    expect(tableTamil(7)).toBe('அமுதம்');
    expect(tableTamil(14)).toBe('காதல்');
  });
  it('matches full names regardless of case and extra spaces', () => {
    expect(normalizeGuestName('  Jane   Smith ')).toBe('jane smith');
    expect(normalizeGuestName('JANE SMITH')).toBe('jane smith');
    expect(normalizeGuestName('Jane Smith')).not.toBe(normalizeGuestName('Jane Jones'));
  });
});
