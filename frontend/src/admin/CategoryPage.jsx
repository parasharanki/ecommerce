import React from "react";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import { useEffect, useState } from "react";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import "../styles/categoryPage.css";
import {  Space, Table, Button , Modal, Form , Input,Switch} from 'antd';
import { toast } from 'react-toastify';
function CategoryPage() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
   const [isModalOpen, setIsModalOpen] = useState(false);
   const [isModalOpenUpdate, setIsModalOpenUpdate] = useState(false);
     const [selectedId, setSelectedId] = useState(null);
     const [selectedUpdatedId, setSelectedUpdatedId] = useState(null);
      const [form] = Form.useForm();
  const showModal = (id) => {
    setSelectedId(id);
    setIsModalOpen(true);
  };
 const showUpdateModal = (item) => {
setSelectedUpdatedId(item._id);
  form.setFieldsValue({
    name: item.name,
    slug: item.slug,
    description: item.description,
    isActive: item.isActive,
    
  });

  setIsModalOpenUpdate(true);
};  
  const handleOk = async () => {
       try {
      const response = await instance.delete("/category/deleteCategory", {
        data: { id : selectedId },
      });

      console.log(response.data.message);

      setIsModalOpen(false);

      getCategories();
    } catch (error) {
      console.error("Error deleting category:", error);
    }
  };
  const handleCancel = async () => {
    setIsModalOpen(false);
    
  };

  useEffect(() => {
    getCategories();
  }, []);

  function getCategories() {
    instance
      .get("/category/getCategory")
      .then((response) => {
        setCategories(response.data);
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }

const handleCancelUpdate = async () => {
    setIsModalOpenUpdate(false);
  }
  const handleUpdate = async () => {
    try {
      const values = await form.validateFields();
      const response = await instance.put(
        `/category/updateCategory/${selectedUpdatedId}`,
        values
      );

      if (response.status === 200) {
        toast.success(
          response.data?.message || "Category updated successfully!"
        );

        setIsModalOpenUpdate(false);

        navigate("/admin/category");
      }

    } catch (error) {
      if (error.errorFields) {
        // Ant Design validation errors
        return;
      }

      console.log(error.response?.data || error.message);
      toast.error("Category update failed!");
    }
  };


  
const columns = [
  {
    title: 'Category Name',
    dataIndex: 'name',
    key: 'name',
  },
  {
    title: 'Slug',
    dataIndex: 'slug',
    key: 'slug',
  },
  {
    title: 'Status',
    dataIndex: 'isActive',
    key: 'isActive',
   render: (isActive) => (
      <span className={isActive ? 'active' : 'inactive'}>
        {isActive ? 'Active' : 'Inactive'}
      </span>
    ),
  },
 
  {
    title: 'Action',
    key: 'action',
    render: (_, record) => (
      <Space size="medium">
           {/* <Button color="primary" variant="filled" onClick={() => handleUpdate(record)} >
            <EditIcon />
          </Button> */}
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
      <div className="flex justify-end w-full gap-4 p-4">
        <button
          className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline"
          onClick={() => navigate("/admin/category/add")}
        >
          Add Category
        </button>
      </div>
{/* {categories.length > 0 ? (<div>
        <div className="w-full overflow-x-auto mt-6">
          <table className="category-table">
            <thead className="category-table-header">
              <tr>
                <th className="border border-gray-300 px-4 py-3 text-left">
                  Category Name
                </th>

                <th className="border border-gray-300 px-4 py-3 text-left">
                  Slug
                </th>

                <th className="border border-gray-300 px-4 py-3 text-right">
                  Actions
                </th>
                <th className="border border-gray-300 px-4 py-3 text-right">
                  Status
                </th>
              </tr>
            </thead>

            <tbody>
              {categories.map((item) => (
                <tr key={item._id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-4 py-3">
                    {item.name}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    {item.slug}
                  </td>
 <td className="border border-gray-300 px-4 py-3">
                    
                      <span className={
                  item.isActive === true
                    ? "active"
                    : "inactive"
                       } >{item.isActive ? "Active" : "Inactive"}</span>
                    
                  </td>
                  <td className="border border-gray-300 px-4 py-3">
                    
                    <div className="flex justify-end gap-3">
                      <EditIcon   onClick={() => handleUpdate(item)}/>
                      <DeleteIcon  onClick={() => handleDelete(item._id)
                          
                        }/>
                    </div>
                  </td>
                 
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>) : (
        ""
      )} */}
      <Table columns={columns} dataSource={categories} rowKey="key"  />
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
        title="Update Category"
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
          initialValues={{
            name: "",
            slug: "",
            description: "",
            isActive: false
          }}
        >
          <Form.Item
            label="Category Name"
            name="name"
            rules={[
              {
                required: true,
                message: "Please enter category name!"
              }
            ]}
          >
            <Input placeholder="Enter category name" />
          </Form.Item>

          <Form.Item
            label="Category Slug"
            name="slug"
            rules={[
              {
                required: true,
                message: "Please enter category slug!"
              }
            ]}
          >
            <Input placeholder="Enter category slug" />
          </Form.Item>

          <Form.Item
            label="Description"
            name="description"
          >
            <Input.TextArea
              rows={4}
              placeholder="Enter description"
            />
          </Form.Item>

          <Form.Item
  label="Is Active"
  name="isActive"
  valuePropName="checked"
>
  <Switch/>
</Form.Item>

        </Form>
      </Modal>
          </div>
  );
}

export default CategoryPage;
