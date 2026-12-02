/** Normalize gender labels used across admission candidate lists. */
export function isMaleGender(gender: string): boolean {
  const g = String(gender || '')
    .trim()
    .toLowerCase();
  return g === 'male' || g === 'laki-laki' || g === 'l';
}

export function isFemaleGender(gender: string): boolean {
  const g = String(gender || '')
    .trim()
    .toLowerCase();
  return g === 'female' || g === 'perempuan' || g === 'p';
}
