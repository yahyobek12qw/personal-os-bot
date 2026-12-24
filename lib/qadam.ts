// Vazifa qadamlari (reja va jurnal) uchun sof yordamchilar.

export type Qadam = { matn: string | null; vaqt: string };

// Qadam nomlarini solishtirish uchun: matnsiz (null) yozuvlar ham yiqitmaydi
export const norm = (x: string | null | undefined) => String(x ?? "").toLowerCase().replace(/[‘’ʻ`']/g, "'").replace(/\s+/g, " ").trim();

// Jurnaldagi shu nomli oxirgi yozuv. Bazada 2026-12-24 gacha yozilgan matn = null yozuvlar bor.
export const qadamTop = (log: Qadam[], nom: string) => [...log].reverse().find((l) => l.matn && norm(l.matn) === norm(nom));

// Jurnaldagi oxirgi matnli qadam nomi
export const oxirgiQadam = (log: Qadam[]) => [...log].reverse().find((l) => l.matn)?.matn ?? null;
