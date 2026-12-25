import { Link, Outlet } from "react-router-dom";

export default function AdminHome() {
  return (
    <>
      <div className="flex p-4 gap-4 items-center justify-center">
        <Link
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          to="/admin/categories"
        >
          Categories
        </Link>

        <Link
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          to="/admin/coupons"
        >
          Coupons
        </Link>

        <Link
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          to="/admin/products"
        >
          Products
        </Link>
      </div>
      <Outlet />
    </>
  );
}
