export type CheckpointDraft = {
    key: number
    latitude: string
    longitude: string
    radius: string
}

export type CheckpointField = Exclude<keyof CheckpointDraft, 'key'>