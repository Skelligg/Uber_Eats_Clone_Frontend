import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import MapPage from "./pages/customer/RestaurantMapPage.tsx";
import OwnerDashboard from "./pages/restaurant/OwnerDashboard";
import RestaurantRegisterPage from "./pages/restaurant/RestaurantRegisterPage";
import {RouteGuard} from "./components/RouteGuard.tsx"
import SecurityContextProvider from "./context/SecurityContextProvider.tsx"
import RestaurantShopPage from "./pages/customer/RestaurantShopPage.tsx";
import CheckoutPage from "./pages/customer/CheckoutPage.tsx";
import PaymentSuccessPage from "./pages/customer/PaymentSuccessPage.tsx";
import OrderTrackingPage from "./pages/customer/OrderTrackingPage.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
import { BasketProvider } from "./context/BasketContext";


function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <SecurityContextProvider>
                    <BrowserRouter>
                        <BasketProvider>
                        <Routes>
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/browse" element={<MapPage />} />
                            <Route path="/restaurants/:id" element={<RestaurantShopPage />} />
                            <Route path="/checkout" element={<CheckoutPage />} />
                            <Route path="/payment-success" element={<PaymentSuccessPage />} />
                            <Route path="/track-order" element={<OrderTrackingPage />} />

                            <Route path="/owner/register" element={<RouteGuard><RestaurantRegisterPage /></RouteGuard>} />
                            <Route path="/owner/dashboard" element={<RouteGuard><OwnerDashboard /></RouteGuard>} />
                        </Routes>
                            </BasketProvider>
                    </BrowserRouter>
            </SecurityContextProvider>
        </QueryClientProvider>
    )
}

export default App;