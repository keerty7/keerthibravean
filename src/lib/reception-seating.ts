export const SEATING_ACCESS_KEY = 'a84b79e1d02f4c83b70536f9eac821d6';
export const SEATING_PATH = `/reception-seating/${SEATING_ACCESS_KEY}`;
export const HEAD_TABLE_NUMBER = 0;
export const SEATING_OPTIONS = [{ number: HEAD_TABLE_NUMBER, name: 'Head table', tamil: '', meaning: 'Bride, groom & parents' }, ...[]] as { number: number; name: string; tamil: string; meaning: string }[];
export const TABLE_NAMES = ['Anbu', 'Nila', 'Natchathiram', 'Kanavu', 'Vennila', 'Thendral', 'Amudham', 'Vaanam', 'Nithiyam', 'Inimai', 'Uyire', 'Idhayam', 'Alai', 'Kaadhal', 'Inbam', 'Oli', 'Malar', 'Saaral', 'Innisai', 'Maayil'] as const;
export const TABLE_MEANINGS = ['Love', 'Moon', 'Star', 'Dream', 'Moonlight', 'Breeze', 'Nectar', 'Sky', 'Eternity', 'Sweetness', 'Life', 'Heart', 'Wave', 'Love', 'Bliss', 'Light', 'Flower', 'Drizzle', 'Music', 'Peacock'] as const;
export const TABLE_TAMIL = ['அன்பு', 'நிலா', 'நட்சத்திரம்', 'கனவு', 'வெண்ணிலா', 'தென்றல்', 'அமுதம்', 'வானம்', 'நித்தியம்', 'இனிமை', 'உயிரே', 'இதயம்', 'அலை', 'காதல்', 'இன்பம்', 'ஒளி', 'மலர்', 'சாரல்', 'இன்னிசை', 'மயில்'] as const;
export const RECEPTION_TABLES = TABLE_NAMES.map((name, index) => ({ number: index + 1, name, meaning: TABLE_MEANINGS[index], tamil: TABLE_TAMIL[index], side: index < 10 ? 'left' : 'right', seats: '10–12' }));
SEATING_OPTIONS.push(...RECEPTION_TABLES);
export const RECEPTION_TABLE_COLUMNS = [
  RECEPTION_TABLES.slice(0, 3),
  RECEPTION_TABLES.slice(3, 6),
  RECEPTION_TABLES.slice(6, 10),
  RECEPTION_TABLES.slice(10, 14),
  RECEPTION_TABLES.slice(14, 17),
  RECEPTION_TABLES.slice(17, 20),
];
export const normalizeGuestName = (name: string) => name.trim().replace(/\s+/g, ' ').toLocaleLowerCase('en-GB');
export const tableName = (number: number) => TABLE_NAMES[number - 1];
export const tableMeaning = (number: number) => TABLE_MEANINGS[number - 1];
export const tableTamil = (number: number) => TABLE_TAMIL[number - 1];
