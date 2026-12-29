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
import About from "./pages/About";
import Cart from "./contexts/Cart";
import AddCategory from "./admin/AddCategory";
import CategoryPage from "./admin/CategoryPage";
import ProductPage from "./admin/ProductPage";
import CouponPage from "./admin/CouponPage";
import UpdateCategory from "./admin/UpdateCategory";
  import { ToastContainer } from 'react-toastify';
import UpdateCoupon from "./admin/UpdateCoupon";
import UpdateProduct from "./admin/UpdateProduct";
import TrialSlug from "./admin/TrialSlug";
import Checkout from './pages/Checkout'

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
        path: "/about",
        element: <About />,
      },
 {
        path: "/Checkout",
        element: < Checkout/>,
      },
      {
        element: <ProtectedRoute role="admin" />,
        children: [
          {
            path: "/admin",
            element: <AdminHome />,
            children: [
              {
                path: "category",
                children: [
                  {
                    index: true,
                    element: <CategoryPage />,
                  },
                  {
                    path: "add",
                    element: <AddCategory />,
                  },
                   {
                    path: "update/:id",
                    element: <UpdateCategory />,
                  },
                ],
              },
              {
                path: "coupon",
                children: [
                  {
                    index: true,
                    element: <CouponPage />,
                  },
                  {
                    path: "add",
                    element: <Coupon />,
                  },
                  {
                    path: "update/:id",
                    element: <UpdateCoupon />,
                  },
                ],
              },
              {
                path: "product",
                children: [
                  {
                    index: true,
                    element: <ProductPage />,
                  },
                  {
                    path: "add",
                    element: <AddProduct />,
                  },
                   {
                    path: "trial",
                    element: <TrialSlug />,
                  },
                   {
                    path: "update/:id",
                    element: <UpdateProduct />,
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
    <>
    <Auth>
      <Cart>
        <RouterProvider router={routes} />
      </Cart>
    </Auth>
   <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
/>
    </>
  );
}

export default App;
