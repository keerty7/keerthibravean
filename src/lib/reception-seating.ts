export const SEATING_ACCESS_KEY = 'a84b79e1d02f4c83b70536f9eac821d6';
export const SEATING_PATH = `/reception-seating/${SEATING_ACCESS_KEY}`;
export const TABLE_NAMES = ['Anbu', 'Nila', 'Natchathiram', 'Kanavu', 'Vennila', 'Thendral', 'Kaadhal', 'Vaanam', 'Nithiyam', 'Inimai', 'Uyire', 'Idhayam', 'Alai', 'Amudham', 'Inbam', 'Oli', 'Malar', 'Saaral', 'Innisai', 'Maayil'] as const;
export const TABLE_MEANINGS = ['Love', 'Moon', 'Star', 'Dream', 'Moonlight', 'Breeze', 'Devotion', 'Sky', 'Eternity', 'Sweetness', 'My Life', 'Heart', 'Wave', 'Nectar', 'Bliss', 'Light', 'Flower', 'Shade', 'Music', 'Peacock'] as const;
export const RECEPTION_TABLES = TABLE_NAMES.map((name, index) => ({ number: index + 1, name, meaning: TABLE_MEANINGS[index], side: index < 10 ? 'left' : 'right', seats: '10–12' }));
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