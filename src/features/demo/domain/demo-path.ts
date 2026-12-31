import type { Checkpoint } from '@/shared/domain/session.types'

type Coordinate = Pick<Checkpoint, 'latitude' | 'longitude'>

export function buildDemoPath(checkpoints: Coordinate[], stepsPerSegment: number): Coordinate[] {
    return checkpoints.flatMap((to, index) => {
        if (index === 0) return [{ latitude: to.latitude, longitude: to.longitude }]

        const from = checkpoints[index - 1]

        return Array.from({ length: stepsPerSegment }, (_, step) => {
            const progress = (step + 1) / stepsPerSegment

            return {
                latitude: from.latitude + (to.latitude - from.latitude) * progress,
                longitude: from.longitude + (to.longitude - from.longitude) * progress,
            }
        })
    })
}
