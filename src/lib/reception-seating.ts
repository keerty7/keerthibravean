export const SEATING_ACCESS_KEY = 'a84b79e1d02f4c83b70536f9eac821d6';
export const SEATING_PATH = `/reception-seating/${SEATING_ACCESS_KEY}`;
export const TABLE_NAMES = ['Anbu', 'Nila', 'Natchathiram', 'Kanavu', 'Vennila', 'Thendral', 'Kaadhal', 'Vaanam', 'Nithiyam', 'Inimai', 'Uyire', 'Idhayam', 'Alai', 'Amudham', 'Inbam', 'Oli', 'Malar', 'Saaral', 'Innisai', 'Maayil'] as const;
export const RECEPTION_TABLES = TABLE_NAMES.map((name, index) => ({ number: index + 1, name, side: index < 10 ? 'left' : 'right', seats: '10–12' }));
export const normalizeGuestName = (name: string) => name.trim().replace(/\s+/g, ' ').toLocaleLowerCase('en-GB');
export const tableName = (number: number) => TABLE_NAMES[number - 1];