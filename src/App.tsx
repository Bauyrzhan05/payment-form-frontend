import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";
import Navbar from "./components/Navbar";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import PaymentHistoryPage from "./pages/PaymentHistoryPage";
import CreatePaymentPage from "./pages/CreatePaymentPage";
import StatsPage from "./pages/StatsPage";

const ProtectedLayout = ({ children }: { children: React.ReactNode }) => (
  <ProtectedRoute>
    <Navbar />
    {children}
  </ProtectedRoute>
);

const App = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/" element={<Navigate to="/payments" replace />} />
      <Route path="/payments" element={<ProtectedLayout><PaymentHistoryPage /></ProtectedLayout>} />
      <Route path="/payments/new" element={<ProtectedLayout><CreatePaymentPage /></ProtectedLayout>} />
      <Route path="/stats" element={<ProtectedLayout><StatsPage /></ProtectedLayout>} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  </BrowserRouter>
);

export default App;
