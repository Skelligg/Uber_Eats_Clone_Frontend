import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import MapPage from "./pages/customer/RestaurantMapPage.tsx";
import OwnerDashboard from "./pages/restaurant/OwnerDashboard";
import RestaurantRegisterPage from "./pages/restaurant/RestaurantRegisterPage";
import {RouteGuard} from "./components/RouteGuard.tsx"
import SecurityContextProvider from "./context/SecurityContextProvider.tsx"

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const queryClient = new QueryClient();


function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/" element={<LandingPage />} />
                        <Route path="/browse" element={<MapPage />} />
                        <Route path="/owner/register" element={<RouteGuard><RestaurantRegisterPage /></RouteGuard>} />
                        <Route path="/owner" element={<RouteGuard><OwnerDashboard /></RouteGuard>} />
                    </Routes>
                </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
            )
}

export default App;