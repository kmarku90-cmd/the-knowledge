/** Lowercases and removes accents, so "shendet" also finds "Shëndet". */
export function normalizeSearchText(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("sq")
    .trim();
}
