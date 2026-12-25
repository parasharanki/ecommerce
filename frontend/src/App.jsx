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
import Products from "./admin/Products";
import Coupons from "./admin/Coupons";
import Categories from "./admin/Categories";
import Cart from "./contexts/Cart";
import AddCategory from "./admin/AddCategory";
import Addcoupons from "./admin/AddCoupons";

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
            path: "/admin",
            element: <AdminHome />,
            children: [
              {
                path: "categories",
                children: [
                  {
                    index: true,
                    element: <Categories />,
                  },
                  {
                    path: "add",
                    element: <AddCategory />,
                  },
                ],
              },
              {
                path: "products",
                children: [
                  {
                    index: true,
                    element: <Products />,
                  },
                  {
                    path: "add",
                    element: <AddProduct />,
                  },
                ],
              },
              {
                path: "coupons",
                  children: [
                  {
                    index: true,
                    element: <Coupons />,
                  },
                  {
                    path: "add",
                    element: <Addcoupons />,
                  },
                ],
              },
            ],
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <Auth>
      <Cart>
        <RouterProvider router={routes} />
      </Cart>
    </Auth>
  );
}

export default App;
