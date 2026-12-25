import { useState, useEffect } from "react";
import instance from "../axios";
import { Link } from "react-router-dom";
import { CiTrash, CiEdit } from "react-icons/ci";

function Categories() {
  const [savedCategories, setSavedCategories] = useState([]);

  useEffect(() => {
    fetchCategories();
  }, []);

  async function fetchCategories() {
    const response = await instance.get("/category/get", {
      withCredentials: true,
    });
    setSavedCategories(response.data.categories);
  }

  async function handleDelete(slug) {
    try {
      const choice = window.confirm("Are you sure?");
      if (choice) {
        const response = await instance.delete("/category/" + slug, {
          withCredentials: true,
        });
        console.log(response);
        if (response.status === 200) fetchCategories();
      }
    } catch (error) {
      console.log(error.message);
    }
  }

  return (
    <>
      <div className="p-10">
        <header className="flex items-center justify-between mb-2 p-3 rounded bg-amber-50">
          <h2 className="font-bold text-2xl">Categories</h2>
          <Link to="/admin/categories/add">Add Category</Link>
        </header>
        <section>
          <table className="w-full table-auto border-collapse text-sm">
            <thead>
              <tr>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Name
                </th>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Slug
                </th>
                <th className="border-b border-gray-200 px-4 py-2 text-left font-medium text-black">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {savedCategories.map((category) => {
                return (
                  <tr key={category._id}>
                    <td className="px-4 py-2">{category.name}</td>
                    <td className="px-4 py-2">{category.slug}</td>
                    <td className="px-4 py-2">
                      <CiTrash
                        className="inline-block h-6 w-6"
                        onClick={() => handleDelete(category.slug)}
                      />
                      <CiEdit className="inline-block h-6 w-6" />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}

export default Categories;
