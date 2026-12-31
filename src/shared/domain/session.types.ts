export type SessionStatus = 'CREATED' | 'IN_PROGRESS' | 'COMPLETED'

export type RejectionReason = 'inaccurate' | 'stale' | 'future'

export type NewCheckpoint = Omit<Checkpoint, 'id' | 'sequence'>

export type LocationResult = {
    accepted: boolean
    reason?: RejectionReason
    completedCheckpoint?: Checkpoint
}

export type Checkpoint = {
    id: string
    latitude: number
    longitude: number
    radiusMeters: number
    sequence: number
}

export type Location = {
    latitude: number
    longitude: number
    accuracy: number
    timestamp: number
}

export type Session = {
    id: string
    status: SessionStatus
    checkpoints: Checkpoint[]
    completedCheckpointIds: string[]
    latestLocation: Location | null
    createdAt: number
    startedAt: number | null
    finishedAt: number | null
}

