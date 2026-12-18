import { createBrowserRouter, RouterProvider } from "react-router-dom";
import First from "./pages/First";
import Homepage from "./pages/Homepage";
import LoginAdmin from "./pages/LoginAdmin";
import ProtectedRoute from "./components/ProtectedRoute";
import ProductInfo from "./pages/ProductInfo";
import AddProduct from "./admin/AddProduct";
import Register from "./pages/Register";
import Cartpage from "./pages/Cartpage";
import Auth from "./contexts/Auth";
import UserProfile from "./pages/UserProfile";
import AdminHome from "./admin/AdminHome";
import Coupon from "./admin/Coupon";

const routes = createBrowserRouter([
  {
    path: "/",
    element: <First />,
    children: [
      {
        index: true,
        element: <Homepage />,
      },
      {
        path: "/login",
        element: <LoginAdmin />,
      },
      {
        path: "/product/:id",
        element: <ProductInfo />,
      },
      {
        path: "/register",
        element: <Register />,
      },
      {
        path: "/addproduct",
        element: <AddProduct />,
      },
      {
        path: "/cart",
        element: <Cartpage />,
      },
      {
        path: "/userprofile",
        element: <UserProfile />,
      },
     
      {
        element: <ProtectedRoute role="admin" />,
        children: [
          {
            path: "/admin/product/add",
            element: <AddProduct />,
          },
          {
            path: "/admin/addCoupan",
            element: <Coupon />,
          },
           {
            path: "/admin/homepage",
            element: <AdminHome />,
          },
        ],

      },

    ],
  },
]);

function App() {
  return (
    <Auth>
      <RouterProvider router={routes} />
    </Auth>
  );
}

export default App;
