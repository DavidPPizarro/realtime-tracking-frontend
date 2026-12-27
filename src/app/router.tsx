import { createBrowserRouter } from "react-router";
import { ConsolePage } from "../features/operator-console/ui/pages/ConsolePage";
import { TrackingPage } from "../features/tracking-view/ui/pages/TrackingPage";

export const router = createBrowserRouter([
    { path: '/console', element: <ConsolePage /> },
    { path: '/track/:sessionId', element: <TrackingPage /> },
])