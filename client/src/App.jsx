import { RouterProvider } from "react-router-dom";
import { CartProvider } from "./context/CartContext.jsx";
import { WishlistProvider } from "./context/WishlistContext.jsx";
import { DataProvider } from "./context/DataContext.jsx";
import { AuthProvider } from "./context/AuthContext.jsx";
import { FeedbackProvider } from "./context/FeedbackContext.jsx";
import { router } from "./routes.jsx";

export default function App() {
  return (
    <AuthProvider>
      <DataProvider>
        <WishlistProvider>
          <CartProvider>
            <FeedbackProvider>
              <RouterProvider router={router} />
            </FeedbackProvider>
          </CartProvider>
        </WishlistProvider>
      </DataProvider>
    </AuthProvider>
  );
}
