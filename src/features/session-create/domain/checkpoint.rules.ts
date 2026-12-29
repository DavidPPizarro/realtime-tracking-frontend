import type { NewCheckpoint } from '@/shared/domain/session.types'
import { CHECKPOINT_LIMITS as LIMITS } from './checkpoint.constants'

export function isValidCheckpoint({ latitude, longitude, radiusMeters }: NewCheckpoint): boolean {
    return (
        Math.abs(latitude) <= LIMITS.maxLatitude &&
        Math.abs(longitude) <= LIMITS.maxLongitude &&
        radiusMeters >= LIMITS.minRadiusMeters &&
        radiusMeters <= LIMITS.maxRadiusMeters
    )
}

export function isValidRoute(checkpoints: NewCheckpoint[]): boolean {
    return (
        checkpoints.length >= LIMITS.minPerSession &&
        checkpoints.length <= LIMITS.maxPerSession &&
        checkpoints.every(isValidCheckpoint)
    )
}