import React from "react";
import { useNavigate } from "react-router-dom";
import { Outlet } from "react-router-dom";

export default function AdminHome() {
  const navigate = useNavigate();

  return (
    <>
      <div>
        <div className="flex p-4  gap-4 items-center justify-between">
          <button
            onClick={() => navigate("/admin/category")}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Go to Category Page
          </button>
          <button
            onClick={() => navigate("/admin/coupon")}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Go to Coupon Page
          </button>

          <button
            onClick={() => navigate("/admin/product")}
            className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          >
            Go to Add Product Page
          </button>
        </div>
      </div>
      <Outlet />
    </>
  );
}
