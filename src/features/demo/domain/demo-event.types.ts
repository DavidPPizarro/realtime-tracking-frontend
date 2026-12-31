export type EdgeCase = 'inaccurate' | 'stale' | 'outOfOrder' | 'notStarted'

export type DemoEvent =
    | { type: 'started' }
    | { type: 'accepted'; latitude: number; longitude: number; accuracy: number }
    | { type: 'rejected'; reason: string }
    | { type: 'outOfOrder'; sequence: number }
    | { type: 'error'; code: string }
    | { type: 'completed'; sequence: number }
    | { type: 'finished' }
