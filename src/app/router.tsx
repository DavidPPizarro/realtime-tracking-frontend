import { createBrowserRouter } from "react-router";
import { ConsolePage } from "../features/operator-console/ui/pages/ConsolePage";
import { TrackingPage } from "../features/tracking-view/ui/pages/TrackingPage";
import { CreateSessionPage } from "../features/session-create/ui/pages/CreateSessionPage";
import { SessionCreatedPage } from "../features/session-create/ui/pages/SessionCreatedPage";
import { SimulatorPage } from "../features/simulator/ui/pages/SimulatorPage";
import { HomePage } from "../features/landing/ui/pages/HomePage";

export const router = createBrowserRouter([
    { path: '/', element: <HomePage /> },
    { path: '/console', element: <ConsolePage /> },
    { path: '/track/:sessionId', element: <TrackingPage /> },
    { path: '/sessions/new', element: <CreateSessionPage /> },
    { path: '/sessions/created', element: <SessionCreatedPage /> },
    { path: '/simulator/:sessionId', element: <SimulatorPage /> }
])