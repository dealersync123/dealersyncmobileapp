import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './contexts/AppContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { SellPage } from './pages/SellPage';
import { FavoritesPage } from './pages/FavoritesPage';
import { MessagesPage } from './pages/MessagesPage';
import { OrdersPage } from './pages/OrdersPage';
import { ProfilePage } from './pages/ProfilePage';
import { SettingsPage } from './pages/SettingsPage';
import { AccountSettingsPage } from './pages/AccountSettingsPage';
import { SignInRequiredPage } from './pages/SignInRequiredPage';
import { ConsentPage } from './pages/ConsentPage';
import { LoginPage } from './pages/LoginPage';
import { SignUpPage } from './pages/SignUpPage';
import { RateBuyerPage } from './pages/RateBuyerPage';
import { RateSellerPage } from './pages/RateSellerPage';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="sell" element={<SellPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
            <Route path="messages" element={<MessagesPage />} />
            <Route path="orders" element={<OrdersPage />} />
            <Route path="profile" element={<ProfilePage />} />
            <Route path="settings" element={<SettingsPage />} />
            <Route path="account-settings" element={<AccountSettingsPage />} />
            <Route path="sign-in-required" element={<SignInRequiredPage />} />
            <Route path="consent" element={<ConsentPage />} />
            <Route path="login" element={<LoginPage />} />
            <Route path="signup" element={<SignUpPage />} />
            <Route path="rate-buyer" element={<RateBuyerPage />} />
            <Route path="rate-seller" element={<RateSellerPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
