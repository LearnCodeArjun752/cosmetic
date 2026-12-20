import { Toast } from './components/Toast';
import { StoreProvider, useStore } from './context/StoreContext';
import { AuthPage } from './pages/AuthPage';
import { BagCheckoutPage } from './pages/BagCheckoutPage';
import { HeritageConciergePage } from './pages/HeritageConciergePage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';

function AppRouter() {
  const { page } = useStore();

  return (
    <>
      {page === 'home' && <HomePage />}
      {page === 'product' && <ProductDetailPage />}
      {page === 'bag' && <BagCheckoutPage />}
      {page === 'story' && <HeritageConciergePage />}
      {page === 'account' && <AuthPage />}
      <Toast />
    </>
  );
}

export default function App() {
  return (
    <StoreProvider>
      <AppRouter />
    </StoreProvider>
  );
}
