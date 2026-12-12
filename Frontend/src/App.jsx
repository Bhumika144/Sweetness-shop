
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Index from "./pages/Index";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import MyOrders from "./pages/MyOrders";
import ProtectedRoute from "./components/ProtectedRoute";
import OrderDetails from "./pages/OrderDetails";
import { AuthProvider } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <BrowserRouter>
                    <Routes>

                        <Route path="/" element={<Index />} />

                        <Route path="/register" element={<Register />} />

                        <Route path="/login" element={<Login />} />

                        <Route
                            path="/shop"
                            element={
                                <ProtectedRoute allowedRoles={["CUSTOMER", "ADMIN"]}>
                                    <Shop />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/cart"
                            element={
                                <ProtectedRoute allowedRoles={["CUSTOMER", "ADMIN"]}>
                                    <Cart />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/checkout"
                            element={
                                <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                                    <Checkout />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/order-success"
                            element={
                                <ProtectedRoute allowedRoles={["CUSTOMER"]}>
                                    <OrderSuccess />
                                </ProtectedRoute>
                            }
                        />

                        <Route
    path="/orders"
    element={
        <ProtectedRoute allowedRoles={["CUSTOMER"]}>
            <MyOrders />
        </ProtectedRoute>
    }
/>


<Route
    path="/orders/:orderId"
    element={
        <ProtectedRoute allowedRoles={["CUSTOMER"]}>
            <OrderDetails />
        </ProtectedRoute>
    }
/>

                    </Routes>
                </BrowserRouter>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
