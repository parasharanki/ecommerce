import { useEffect, useState } from "react";
import instance from "../axios";

function UserProfile() {
  const [data, setData] = useState({
    email: "",
    name: "",
    description: "",
    address: "",
  });

  const [image, setImage] = useState(null);

  // Get name and email from auth/me
  useEffect(() => {
    getUserProfile();
  }, []);

  async function getUserProfile() {
    try {
      const response = await instance.get("/auth/me");

      setData((prev) => ({
        ...prev,
        email: response.data.user.email,
        name: response.data.user.name,
      }));
    } catch (error) {
      console.log(error.message);
    }
  }
  async function updateProfile(e) {
    e.preventDefault();

    try {
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("description", data.description);
      formData.append("address", data.address);

      if (image) {
        formData.append("image", image);
      }

      const response = await instance.put("/auth/userprofile", formData);

      // Get updated user from API response
      const updatedUser = response.data.user;

      // Update form data
      setData({
        email: updatedUser.email,
        name: updatedUser.name,
        description: updatedUser.description,
        address: updatedUser.address,
      });
      // Update profile image
      setPreview(
        updatedUser.image
          ? `${import.meta.env.VITE_BACKEND_URL}/uploads/${updatedUser.image}`
          : "",
      );

      // Clear selected image
      setImage(null);

      alert("Profile Updated Successfully");
    } catch (error) {
      console.log(error.response?.data || error.message);
    }
  }

  // Handle input changes
  function handleChange(e) {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  }

  // Handle image
  function handleImage(e) {
    setImage(e.target.files[0]);
  }

  // Update profile
  // async function updateProfile(e) {
  //   e.preventDefault();

  //   try {
  //     const formData = new FormData();

  //     formData.append("description", data.description);
  //     formData.append("address", data.address);

  //     if (image) {
  //       formData.append("image", image);
  //     }

  //     const response = await instance.put(
  //       "/auth/userprofile",
  //       formData
  //     );

  //     console.log(response.data);
  //     alert("Profile Updated Successfully");

  //   } catch (error) {
  //     console.log(error.response?.data || error.message);
  //   }
  // }

  return (
    <div>
      <form className="space-y-4" onSubmit={updateProfile}>
        <div>
          <label>Email</label>
          <input
            type="email"
            name="email"
            value={data.email}
            readOnly
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Name</label>
          <input
            type="text"
            name="name"
            value={data.name}
            readOnly
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Description</label>
          <input
            type="text"
            name="description"
            placeholder="Enter Description"
            value={data.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Address</label>
          <input
            type="text"
            name="address"
            placeholder="Enter Address"
            value={data.address}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Image</label>
          <input
            type="file"
            name="image"
            onChange={handleImage}
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
}

export default UserProfile;
