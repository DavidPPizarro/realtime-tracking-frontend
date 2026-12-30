import { API_BASE_URL } from '../../config/api.constants'
import { ApiError } from '../../domain/api-error'

type ApiEnvelope<Data> =
    | { success: true; data: Data }
    | { success: false; statusCode: number; code?: string; message: string | string[] }

async function request<Data>(path: string, init?: RequestInit): Promise<Data> {
    const response = await fetch(`${API_BASE_URL}${path}`, init)

    const envelope = (await response.json().catch(() => null)) as ApiEnvelope<Data> | null

    if (!envelope?.success) {
        const detail = envelope?.message ?? 'Request failed'
        const message = Array.isArray(detail) ? detail.join(', ') : detail

        throw new ApiError(response.status, message, envelope?.code)
    }

    return envelope.data
}

export function getJson<Data>(path: string): Promise<Data> {
    return request<Data>(path)
}

export function postJson<Data>(path: string, body: unknown): Promise<Data> {
    return request<Data>(path, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(body),
    })
}