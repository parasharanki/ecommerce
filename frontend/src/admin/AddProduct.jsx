import { useState, useEffect } from "react";
import instance from "../axios";
import { useNavigate } from "react-router-dom";
import {  Button ,Form ,Input,Select ,InputNumber ,Upload ,Image} from 'antd';

function AddProduct() {
  const [message, setMessage] = useState("");
  const [data, setData] = useState({
    name: "",
    slug: "",
    category: "",
    actualPrice: "",
    discountedPrice: "",
    description: "",
  });
  const [image, setImage] = useState(null);
  const [form] = Form.useForm();
  // for the dropdown population
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [showInput, setShowInput] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [isSlugEdited, setIsSlugEdited] = useState(false);
const [perviewImage, setPerviewImage] = useState(null);

   const fetchCategories = async () => {
      try {
        const response = await instance.get("/category/getCategory");
        if (response.data.status === 400) {
          throw new Error("Failed to fetch data");
        }

        setCategories(response.data);
      } finally {
        
      }
    };
  useEffect(() => {
    fetchCategories();
  }, []);

  function handleImage(e) {
    setImage(e.target.files[0] || null);
  }
  
  const createProductSlug = (name) => {
    return name 
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-");
  };



 function handleChange(e) {
  const { name, value } = e.target;

  if (value === "create-new") {
    setShowInput(true);

    setData((prev) => ({
      ...prev,
      category: "",
    }));

    return;
  }

  if (name === "name") {
    setData((prev) => ({
      ...prev,
      name: value,
      slug: isSlugEdited
        ? prev.slug
        : createProductSlug(value),
    }));
  } 
  else if (name === "slug") {
    setIsSlugEdited(true);

    setData((prev) => ({
      ...prev,
      slug: value,
    }));
  } 
  else {
    setData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }
}
    const handleValuesChange = (changedValues) => {
    if (changedValues.name !== undefined) {
      form.setFieldsValue({
        slug: createProductSlug(changedValues.name)
      });
    }
  };

  async function handleSubmit() {
  const values = await form.validateFields();

  try {

    // Step 1: Create category if new category is entered
    if (showInput && newCategory.trim()) {

      const categoryData = {
        name: newCategory,
        slug: createSlug(newCategory),
        description: "",
      };

    await instance.post(
        "/category/addCategory",
        categoryData
      );
    }
    if(values.discountedPrice < values.actualPrice){
setMessage("discounted price can't be greater then actual price")
    }

    const formData = new FormData();
     formData.append("name", values.name);
  formData.append("slug", values.slug);
  formData.append("category",  values.category || newCategory);
  formData.append("description", values.description);
  formData.append("actualPrice", values.actualPrice);
  formData.append("discountedPrice", values.discountedPrice);

   if (image instanceof File) {
    formData.append("image", image);
  }
    // Step 3: Add product
    const response = await instance.post(
      "/product/add",
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    if (response.status === 201) {
      setMessage("Product added successfully!");

form.resetFields("")
      setNewCategory("");
      setShowInput(false);
      setImage(null);
      navigate("/admin/product"); 

    }

  } catch (error) {
    console.log("Error:", error.response?.data || error.message);
  }
}

  const createSlug = () => {
    return newCategory
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-");
  };

 
  return (
    <div className="max-w-xl mx-auto p-6 bg-white shadow rounded-lg">
      <h2 className="text-2xl font-bold mb-6">Add New Product</h2>

      {/* <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label>Product Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter Product Name"
            value={data.name}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Product Slug</label>
          <input
            type="text"
            name="slug"
            placeholder="Enter Product Slug"
            value={data.slug}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Product Category</label>
          <div>
            <select
              value={data.category}
           
               className="w-full border p-2 rounded"
               name="category"
              onChange={handleChange}
            >
               
              <option value="">Select Category</option>

              {categories.map((item) => (
                <option key={item._id} value={item.name}>
                  {item.name}
                </option>
              ))}
              <option name="create_new" value="create-new">Add New Category</option>
            </select>
          </div>
        </div>

{showInput && (
          <div>
            <label>New Category</label>
            <input
              type="text"
              name="category"
              placeholder="Enter New Category"
              value={newCategory}
              onChange={(e) => setNewCategory(e.target.value)}
              className="w-full border p-2 rounded"
            />
          </div>
        )}
        <div>
          <label>Actual Price</label>
          <input
            type="number"
            name="actualPrice"
            placeholder="Enter Actual Price"
            value={data.actualPrice}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Discounted Price</label>
          <input
            type="number"
            name="discountedPrice"
            placeholder="Enter Discounted Price"
            value={data.discountedPrice}
            onChange={handleChange}
            className="w-full border p-2 rounded"
          />
        </div>

        <div>
          <label>Description</label>
          <textarea
            name="description"
            placeholder="Enter Product Description"
            value={data.description}
            onChange={handleChange}
            className="w-full border p-2 rounded"
            rows="4"
          />
        </div>
        <div>
          <label>Image</label>
          <input
            type="file"
            name="Image"
            onChange={handleImage}
            className="w-full border p-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-2 rounded"
        >
          Add Product
        </button>
      </form> */}
     {message && <p role="alert">{message}</p>}
 <Form
      form={form}
      layout="vertical"
      onFinish={handleSubmit}
      onValuesChange={handleValuesChange}
      className="space-y-2"
    >
      {/* Product Name */}
      <Form.Item
        label="Product Name"
        name="name"
        rules={[
          { required: true, message: "Please enter product name" }
        ]}
      >
        <Input placeholder="Enter Product Name" />
      </Form.Item>

      {/* Product Slug */}
      <Form.Item
        label="Product Slug"
        name="slug"
        rules={[
          { required: true, message: "Please enter product slug" }
        ]}
      >
        <Input
          placeholder="Enter Product Slug"
          onChange={(e) => {
            form.setFieldsValue({
              slug: e.target.value
                .toLowerCase()
                .trim()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "")
            });
          }}
        />
      </Form.Item>

      {/* Product Category */}
      <Form.Item
        label="Product Category"
        name="category"
        rules={[
          {
            validator: (_, value) => {
              if (showInput ? newCategory.trim() : value) {
                return Promise.resolve();
              }
              return Promise.reject(
                new Error("Please select or create a category")
              );
            }
          }
        ]}
      >
        <Select
          placeholder="Select Category"
          options={[
            ...categories.map((item) => ({
              value: item.name,
              label: item.name
            })),
            {
              value: "create-new",
              label: "+ Add New Category"
            }
          ]}
          onChange={(value) => {
            if (value === "create-new") {
              setShowInput(true);
              form.setFieldsValue({ category: undefined });
            } else {
              setShowInput(false);
              setNewCategory("");
            }
          }}
        />
      </Form.Item>

      {/* New Category Input */}
      {showInput && (
        <Form.Item label="New Category" required>
          <Input
            placeholder="Enter New Category"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
          />
        </Form.Item>
      )}

      {/* Actual Price */}
      <Form.Item
        label="Actual Price"
        name="actualPrice"
        rules={[
          { required: true, message: "Enter actual price" }
        ]}
      >
        <InputNumber
          placeholder="Enter Actual Price"
          className="w-full"
          min={0}
        />
      </Form.Item>

      {/* Discounted Price */}
      <Form.Item
        label="Discounted Price"
        name="discountedPrice"
      >
        <InputNumber
          placeholder="Enter Discounted Price"
          className="w-full"
          min={0}
        />
      </Form.Item>

      {/* Description */}
      <Form.Item
        label="Description"
        name="description"
      >
        <Input.TextArea
          placeholder="Enter Product Description"
          rows={4}
        />
      </Form.Item>

      {/* Image */}
      <Form.Item label="Product Image" name="image">
  <Upload
    beforeUpload={(file) => {
      {console.log(file , "fileeee")}
      setImage(file);
      setPerviewImage(URL.createObjectURL(file));
      return false;
    }}
    maxCount={1}
    accept="image/*"
    onRemove={() => {
      setImage(null);
      setPerviewImage("");
    }}
  >
    <Button>Upload Image</Button>
  </Upload>

  {perviewImage && (
    <Image
      src={perviewImage}
      width={120}
      height={120}
      preview={true}
      style={{
        objectFit: "cover",
        marginTop: "20px",
        borderRadius: "8px"
      }}
    />
  )}
</Form.Item>

      <Form.Item label={null}>
      <Button type="primary" htmlType="submit">
        Submit
      </Button>
    </Form.Item>
   
    </Form>



      {message && (
        <p style={{ color: "green", fontWeight: "bold", marginBottom: "10px" }}>
          {message}
        </p>
      )}
    </div>
  );
}

export default AddProduct;
