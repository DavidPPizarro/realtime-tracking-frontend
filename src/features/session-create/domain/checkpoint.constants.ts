export const CHECKPOINT_LIMITS = {
    minPerSession: 1,
    maxPerSession: 100,
    maxLatitude: 90,
    maxLongitude: 180,
    minRadiusMeters: 1,
    maxRadiusMeters: 100_000,
} as const