import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import { CiEdit } from "react-icons/ci";
import { MdOutlineDelete } from "react-icons/md";

function CouponPage() {
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState([]);

  useEffect(() => {
    getCoupons();
  }, []);

  function getCoupons() {
    instance
      .get("/coupon/getCoupons")

      .then((response) => {
        setCoupons(response.data.coupons);
      })

      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }

  const handleDelete = async (id) => {
    try {
      const response = await instance.delete("/coupon/delete", {
        data: { id },
      });
      confirm()

      console.log(response.data.message);

      getCoupons();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };
  
 const handleUpdate = (item) => {
  navigate(`/admin/coupon/update/${item._id}`, {
    state: { coupons: item },
  });
};
  return (
    <div>
      <div className="flex justify-end w-full gap-4 p-4">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          onClick={() => navigate("/admin/coupon/add")}
        >
          Add Coupon
        </button>
      </div>
      <div>
        <div className="w-full overflow-x-auto mt-6">
          <table className="w-full border-collapse border border-gray-300">
            <thead className="bg-gray-100">
              <tr>
                <th className="border border-gray-300 px-4 py-3 text-left">
                  Code
                </th>

                <th className="border border-gray-300 px-4 py-3 text-left">
                  Discount
                </th>

                <th className="border border-gray-300 px-4 py-3 text-right">
                  StartDate
                </th>
                <th className="border border-gray-300 px-4 py-3 text-right">
                  ExpirationDate
                </th>
              </tr>
            </thead>

            <tbody>
              {coupons.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3">
                    {item.code}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    {item.discount}
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    {new Date(item.startDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                   {new Date(item.expirationDate).toLocaleDateString("en-IN", {
                      day: "2-digit",
                      month: "short",
                      year: "numeric",
                    })}
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    <div className="flex justify-end gap-3">
                      <button
                        onClick={() => handleUpdate(item)}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                      >
                       <CiEdit />
                      </button>

                      <button
                        onClick={() => handleDelete(item._id)}
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
                      >
                       <MdOutlineDelete />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Outlet />
    </div>
  );
}

export default CouponPage;
