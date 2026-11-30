export const STORAGE_KEYS = {
  progress: 'lost-found-v2',
  note: 'lost-note',
  visitor: 'lost-visitor',
} as const;

/** Browser storage is user-editable and may contain data from an older build. */
export function parseProgress(raw: string | null, total: number): number[] {
  try {
    const value: unknown = JSON.parse(raw ?? '[]');
    if (!Array.isArray(value)) return [];
    return [
      ...new Set(
        value.filter(
          (id): id is number =>
            typeof id === 'number' && Number.isInteger(id) && id >= 0 && id < total,
        ),
      ),
    ];
  } catch {
    return [];
  }
}
