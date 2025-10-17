import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import MapPage from "./pages/customer/RestaurantMapPage.tsx";
import OwnerDashboard from "./pages/restaurant/OwnerDashboard";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/map" element={<MapPage />} />
                <Route path="/owner" element={<OwnerDashboard />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;