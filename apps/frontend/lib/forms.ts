export function toNumber(v: string | undefined): number | undefined {
  return v ? Number(v) : undefined;
}

export function toArray(v: string | undefined, separator = '\n'): string[] | undefined {
  return v
    ? v
        .split(separator)
        .map((s) => s.trim())
        .filter(Boolean)
    : undefined;
}

export function fromArray(v: string[] | undefined, separator = '\n'): string {
  return v ? v.join(separator) : '';
}

export function toBool(v: string | undefined): boolean {
  return v === 'true';
}
