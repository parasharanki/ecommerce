import { Outlet } from "react-router-dom"
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import instance from "../axios";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Space, Table, Button, Modal ,Form ,Input,Select ,InputNumber ,Upload ,Image} from 'antd';
import { toast } from "react-toastify";

function ProductPage() {
   const navigate = useNavigate();
   const [products, setProducts] = useState([]);
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [selectedId, setSelectedId] = useState(null);
   const [form] = Form.useForm();
   const [isModalOpenUpdate, setIsModalOpenUpdate] = useState(false);
   const [selectedUpdatedId, setSelectedUpdatedId] = useState(null);    
   const[categories, setCategories] = useState([]);
   const [showInput, setShowInput] = useState(false);
const[newCategory, setNewCategory] = useState("");
const [perviewImage, setPerviewImage] = useState(null);
const [image, setImage] = useState(null)

   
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
  
const showModal = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };
  useEffect(() => {
    getProducts();
  }, []);
  
 const showUpdateModal = (item) => {
  console.log("Selected item for update:", item);
    setSelectedUpdatedId(item._id);
    setIsModalOpenUpdate(true);
    fetchCategories();
    form.setFieldsValue({
         name: item.name,
          slug: item.slug,  
          category: item.category,
          actualPrice: item.actualPrice,
          discountedPrice: item.discountedPrice,
          image: item.image,
          description: item.description,
    });
    setPerviewImage(item.image)
  }
  

 const handleCancelUpdate = () => {
    setIsModalOpenUpdate(false);
  }


   const createSlug = () => {
    return newCategory
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-");
  };

 const handleUpdate = async () => {
     const values = await form.validateFields();
    //  console.log(values.image , "values.image")
    //  console.log(image , "image")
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
    const formData = new FormData();

  formData.append("name", values.name);
  formData.append("slug", values.slug);
  formData.append("category",  values.category || newCategory);
  formData.append("description", values.description);
  formData.append("actualPrice", values.actualPrice);
  formData.append("discountedPrice", values.discountedPrice);

    if (image instanceof File) {
    formData.append("image", image);
  }else{
    formData.append("image", values.image)
  }

 const response = await instance.put(`/product/update/${selectedUpdatedId}`, formData);
      if (response.status === 200) {
       toast.success(response.data?.message || "product updated successfully!", {
          position: "top-right",
          autoClose: 5000,  
       })
       setShowInput(false);

       setIsModalOpenUpdate(false);
       getProducts();
      }
};

  function getProducts() {
    instance
      .get("/product/all")

      .then((response) => {
        setProducts(response.data);
      })

      .catch((error) => {
        console.error("Error fetching products:", error);
      });
  }
    const handleOk = async () => {
    try {
      const response = await instance.delete("/product/delete", {
        data: { id: selectedId },
      });
      setIsModalOpen(false);
      console.log(response.data.message);

      getProducts();
    } catch (error) {
      console.error("Error deleting product", error);
    }
  };
  
    const handleCancel = async () => {
    setIsModalOpen(false);
    
  };
 const createProductSlug = (name) => {
    return name 
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "")
      .replace(/-+/g, "-");
  };

    const handleValuesChange = (changedValues) => {
    if (changedValues.name !== undefined) {
      form.setFieldsValue({
        slug: createProductSlug(changedValues.name)
      });
    }
  };
 
  const columns = [
  {
    title: 'Name',
    dataIndex: 'name',
    key: 'name',
    render: (_, record) => (
      <div className="flex items-center gap-3">
        <Image
          src={record.image}
          width={50}
          height={50}
          style={{ objectFit: "cover", borderRadius: "8px" }}
        />

        <span>{record.name}</span>
      </div>
    ),

  },
  {
    title: 'Category',
    dataIndex: 'category',
    key: 'category',
  },
  {
    title: ' Actual Price',
    dataIndex: 'actualPrice',
    key: 'actualPrice',
  },
  {
    title: 'Discounted Price',
    dataIndex: 'discountedPrice',
    key: 'discountedPrice',
  },
 
  {
    title: 'Action',
    key: 'action',
    render: (_, record) => (
      <Space size="medium">
          
           <Button color="primary" variant="filled" onClick={() => showUpdateModal(record)} >
            <EditIcon />
          </Button>
          <Button color="danger" variant="filled" onClick={() => showModal(record._id)}>
            <DeleteIcon/>
          </Button>
      </Space>
    ),
  },
];
  return (
    <div> 
      <div className='flex justify-end w-full gap-4 p-4'>
         <button 
        className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline'
        onClick={() => navigate('/admin/product/add')}
      >
        Add Product
      </button>
      </div>
     <div>
             {/* <div className="w-full border rounded-lg border-gray-300 overflow-x-auto mt-6">
               <table className="w-full border-collapse  border-gray-300">
                 <thead className="">
                   <tr>
                     <th className="border border-gray-300 px-4 py-3 text-left">
                      Name
                     </th>
     
                     <th className="border border-gray-300 px-4 py-3 text-left">
                       Category
                     </th>
     
                     <th className="border border-gray-300 px-4 py-3 text-right">
                      Actual Price
                     </th>
                     <th className="border border-gray-300 px-4 py-3 text-right">
                      Discounted Price
                     </th>
                   </tr>
                 </thead>
     
                 <tbody>
                   {products.map((item) => (
                     <tr key={item._id} className="hover:bg-gray-50">
                       <td className="border border-gray-300 px-4 py-3">
                         {item.name}
                       </td>
     
                       <td className="border border-gray-300 px-4 py-3">
                         {item.category}
                       </td>
                       <td className="border border-gray-300 px-4 py-3">
                          {item.actualPrice}
                       </td>
                       <td className="border border-gray-300 px-4 py-3">
                       {item.discountedPrice}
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
             </div> */}
              <Table columns={columns} dataSource={products} rowKey="key"  />
               <Modal
        title="Confirm Delete"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        okText="Yes, Delete"
        cancelText="Cancel"
        okButtonProps={{ danger: true }}
      >
        <p>Are you sure you want to delete this category?</p>
      </Modal>


       <Modal
        title="Update Product"
        open={isModalOpenUpdate}
        onOk={handleUpdate}
        onCancel={handleCancelUpdate}
        okText="Update"
        cancelText="Cancel"
        okButtonProps={{ danger: false }}
      >
       <Form
      form={form}
      layout="vertical"
      // onFinish={handleSubmit}
      onValuesChange={handleValuesChange}
      className="space-y-2"
     initialValues={{
      name: '',
      slug: '',
      category: '',
      actualPrice: '',
      discountedPrice: '',
      description: '',
      image: null,
     }}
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
          // onChange={(e) => {
          //   form.setFieldsValue({
          //     slug: e.target.value
          //       .toLowerCase()
          //       .trim()
          //       .replace(/\s+/g, "-")
          //       .replace(/[^a-z0-9-]/g, "")
          //   });
          // }}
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

      {/* Submit */}
   
    </Form>
      </Modal>
           </div>



        <Outlet />
    </div>
  )
}

export default ProductPage