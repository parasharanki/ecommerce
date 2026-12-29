import { useState } from "react";
import instance from "../axios";
import { toast } from 'react-toastify';
import { Form, Input, Button, Switch } from 'antd';
import '../styles/categoryPage.css';
import { useNavigate } from "react-router-dom";
function AddCategory() {
const[form] = Form.useForm();

  const navigate = useNavigate();

  // for the dropdown population
 
async function onFinishFailed(errorInfo) {

}
  async function handleSubmit(values) {
    try {
      const response = await instance.post("/category/addCategory",
        values
      );
      if (response.status === 201) {
        toast.success(response.data?.message || 'Category added successfully! ', {
          position: "top-right",
          autoClose: 5000,
          hideProgressBar: false,
          closeOnClick: false,
          draggable: true,
          theme: "dark",

        });
        navigate('/admin/category');
      }
   
      form.resetFields();


    } catch (error) {
      console.log("Error:", error.response?.data || error.message);
    }
  }

  return (
   
<div className="min-h-screen bg-[#eeeeee] p-6 flex justify-center items-start">

  <div className="w-full max-w-xl mx-auto p-8 bg-white rounded-2xl shadow-[0_8px_30px_rgba(0,0,0,0.15)] border border-[#f0d36d]/40">

    <div className="mb-8 border-b border-[#eeeeee] pb-3">
      <div className="flex justify-between items-center">
      <h2 className="text-2xl font-bold text-[#222222] mt-2">
        Add New Category
      </h2>
       <Button   type="link" className="text-l !text-[#c9a227] mt-1" onClick={() =>  navigate('/admin/category')}>
        Back to Category List
      </Button>
      </div>

      <p className="text-sm text-gray-500 mt-2">
        Create and manage your product categories.
      </p>
    </div>

    <Form
      name="basic"
      layout="vertical"
      onFinish={handleSubmit}
      onFinishFailed={onFinishFailed}
      autoComplete="off"
      form={form}
    >
      <Form.Item
        label="Category Name"
        name="name"
        rules={[{ required: true, message: 'Please Enter Category Name!' }]}
        
      >
        <Input placeholder="Enter category name" size="large"   onChange={(e) => {
      const slug = e.target.value
      
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");

      form.setFieldsValue({ slug });
    }} />
      </Form.Item>  

      <Form.Item
        label="Category Slug"
        name="slug"
        rules={[{ required: true, message: 'Please input your slug!' }]}
      >
        <Input placeholder="Enter category slug" size="large" />
      </Form.Item>

      <Form.Item
        label="Description"
        name="description"
        rules={[{ required: true, message: 'Please input your description!' }]}
      >
        <Input.TextArea
          placeholder="Enter category description"
          rows={4}
        />
      </Form.Item>

      <Form.Item
        label="Is Active"
        name="isActive"
        valuePropName="checked"
      >
        <Switch/>
      </Form.Item>

      <Form.Item className="mb-0">
        <Button
          type="primary"
          htmlType="submit"
          size="large"
          block
          className="!bg-[#f0d36d] !text-[#222222] !font-bold !border-none hover:!bg-[#c9a227]"
        >
          Add Category
        </Button>
      </Form.Item>

    </Form>
  </div>
</div>

  );
}

export default AddCategory;
