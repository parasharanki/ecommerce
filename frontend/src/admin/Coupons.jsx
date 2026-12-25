import { useState, useEffect } from "react";
import instance from "../axios";
import { Link } from "react-router-dom";
import { CiTrash, CiEdit } from "react-icons/ci";

function Coupons() {
  const [savedCoupons, setSavedCoupons] = useState([]);
  const [ isOn ,setIsOn]= useState('')
  useEffect(() => {
    fetchCoupons();
  }, []);

  async function fetchCoupons() {
    const response = await instance.get("/coupon/all", {
      withCredentials: true,
    });
    setSavedCoupons(response.data);
  }

  async function handleDelete(slug) {
    try {
      const choice = confirm("Are you sure you want to delete ?");
      if (choice) {
        const response = await instance.delete("/coupon/" + slug, {
          withCredentials: true,
        });
        console.log(response);
        if (response.status === 200) fetchCoupons();
      }
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <>
      <div className="p-10">
        <header className="flex items-center justify-between mb-2 p-3 rounded bg-amber-50">
          <h2 className="font-bold text-2xl">Coupons</h2>
          <Link to="/admin/coupons/add">Add Coupons</Link>
        </header>
        <section>
          <table className="w-full table-auto border-collapse text-sm">
            <thead>
              <tr>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Code
                </th>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Discount
                </th>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Dates
                </th>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Is Active
                </th>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {savedCoupons.length > 0 ? (
                savedCoupons.map((coupon) => {
                  return (
                    <tr key={coupon._id}>
                      <td className="px-4 py-2">{coupon.code}</td>
                      <td className="px-4 py-2">
                        {coupon.discountType === "INR"
                          ? coupon.discountType + coupon.discount
                          : coupon.discount + "%"}
                      </td>
                      <td className="px-4 py-2">
                        {coupon.startDate + " to " + coupon.expirationDate}
                      </td>
                      <td className="px-4 py-2">
                         <button onClick={() => setIsOn(prev => !prev)}>
      {coupon.IsActive === true ? "Yes" : "No"}
    </button>
                        
                      </td>
                      <td className="px-4 py-2">
                        <CiTrash
                          className="inline-block h-6 w-6"
                          onClick={() => handleDelete(coupon.slug)}
                          // onClick={()=> handleConfirmation()}
                        />
                        <CiEdit className="inline-block h-6 w-6" />
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td>No Coupons Found</td>
                </tr>
              )}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}

export default Coupons;
