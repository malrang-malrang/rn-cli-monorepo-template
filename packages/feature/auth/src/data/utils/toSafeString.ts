export function toSafeString(value: string | undefined): string {
  return typeof value === 'string' ? value : '';
}
