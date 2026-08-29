import AppRoutes from "./routes/AppRoutes";
import { ThemeProvider } from "./context/ThemeContext";
import { WishlistProvider } from "./context/WishlistContext";
import { CompareProvider } from "./context/CompareContext";
import { CartProvider } from "./context/CartContext";
import { AuthProvider } from "./context/AuthContext";
import { AuthModalProvider } from "./context/AuthModalContext";
import { ToastProvider } from "./context/ToastContext";
import { SellerAuthProvider } from "./context/SellerAuthContext";
import { ProductQuickViewProvider } from "./context/ProductQuickViewContext";
import PageLoader from "./components/common/PageLoader";

function App() {
  return (
    <ThemeProvider>
      <PageLoader />
      <ToastProvider>
        <AuthProvider>
          <AuthModalProvider>
            <SellerAuthProvider>
              <CartProvider>
                <WishlistProvider>
                  <CompareProvider>
                    <ProductQuickViewProvider>
                      <AppRoutes />
                    </ProductQuickViewProvider>
                  </CompareProvider>
                </WishlistProvider>
              </CartProvider>
            </SellerAuthProvider>
          </AuthModalProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}

export default App;