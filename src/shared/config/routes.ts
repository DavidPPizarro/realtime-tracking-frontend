export const routes = {
    home: '/',
    console: '/console',
    newSession: '/sessions/new',
    session: (sessionId: string) => `/sessions/${sessionId}`,
    simulator: (sessionId: string) => `/sessions/${sessionId}/simulator`,
    tracking: (sessionId: string) => `/track/${sessionId}`,
}
