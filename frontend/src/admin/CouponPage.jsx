import { Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import instance from "../axios";
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { Table, Space, Button, Modal, DatePicker, Form, Input , InputNumber ,Select} from 'antd';
import dayjs from "dayjs";

function CouponPage() {
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState([]);
  const [isModalOpenUpdate, setIsModalOpenUpdate] = useState(false);
   const [discountType, setDiscountType] = useState("percentage");
  const [discountValue, setDiscountValue] = useState("");
  const [selectedUpdateId ,setSelectedUpdatedId]= useState( )
  const [form] = Form.useForm();
  const showUpdateModal = (item) => {
    setSelectedUpdatedId(item._id);
    form.setFieldsValue({
      code: item.code,
      discount: item.discount,
      discountType :item.discountType,
      minOrderValue: item.minOrderValue,
      MaxDiscountValue: item.MaxDiscountValue,
       startDate: item.startDate
        ? dayjs(item.startDate)
        : null,
      expirationDate: item.expirationDate
        ? dayjs(item.expirationDate)
        : null,
      isActive: item.isActive,

    });

    setIsModalOpenUpdate(true);
  };
  useEffect(() => {
    getCoupons();
  }, []);

  const handleTypeChange = (newType) => {
    setDiscountType(newType);
    setDiscountValue(""); 
  };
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

  const handleCancelUpdate = async () => {
    setIsModalOpenUpdate(false);
  }


  const columns = [
    {
      title: 'Coupon Code',
      dataIndex: 'code',
      key: 'code',
    },
    {
      title: 'Discount',
      dataIndex: 'discount',
      render: (_, record) => (
        <div className="flex items-center gap-3">
          <h1>{record.discount}{record.discountType === 'percentage' ?  "%" : "INR"}</h1>
        </div>)
    },
    {
      title: 'Start Date',
      dataIndex: 'startDate',
      render: (_, record) => (
        <div className="flex items-center gap-3">
          {new Date(record.startDate).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>)

    },
    {
      title: 'Expiration Date',
      dataIndex: 'expirationDate',
      render: (_, record) => (
        <div className="flex items-center gap-3">
          {new Date(record.expirationDate).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric",
          })}
        </div>)
    },
    {
      title: 'Minimum Order Value',
      dataIndex: 'minOrderValue',
      key: 'minOrderValue'
    },
    {
      title: 'Maximum Discount Value',
      dataIndex: 'MaxDiscountValue',
      key: 'MaxDiscountValue'
    },

    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Space size="medium">
          {/* onClick={() => showUpdateModal(record)} */}
          {/* onClick={() => showModal(record._id)} */}
          <Button color="primary" variant="filled" onClick={() => showUpdateModal(record)} >
            <EditIcon />
          </Button>
          <Button color="danger" variant="filled" onClick={() => showModal(record._id)}>
            <DeleteIcon />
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
          onClick={() => navigate("/admin/coupon/add")}
        >
          Add Coupon
        </button>
      </div>
      <div>
        <div className="w-full overflow-x-auto mt-6">
          {/* <table className="w-full border-collapse border border-gray-300">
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
          </table> */}

          <Table columns={columns} dataSource={coupons} rowKey="key" />
          <Modal
            title="Update Coupon"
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
              className="space-y-2"
            >
              {/* Coupon Code */}
              <Form.Item
                label="Coupon Code"
                name="code"
                rules={[
                  { required: true, message: "Please enter coupon code" }
                ]}
              >
                <Input placeholder="Enter coupon code" />
              </Form.Item>

              {/* Discount */}
              <Form.Item
                label="Discount"
                name="discount"
                rules={[
                  { required: true, message: "Please enter discount" }
                ]}
              >
                <InputNumber
                  min={0}
                  max={discountType === "percentage" ? 100 : basePrice}
                  placeholder={
                    discountType === "inr"
                      ? "Enter amount in ₹"
                      : "Enter percentage"
                  }
                  className="w-full"
                  style={{ width: "100%" }}
                />
              </Form.Item>

              {/* Discount Type */}
              <Form.Item
                label="Discount Type"
                name="discountType"
                rules={[{ required: true }]}
              >
                <Select
                  onChange={handleTypeChange}
                  options={[
                    { value: "percentage", label: "% (Percentage)" },
                    { value: "inr", label: "₹ (INR)" }
                  ]}
                />
              </Form.Item>

              {/* Valid From */}
              <Form.Item
                label="Valid From"
                name="startDate"
                rules={[
                  { required: true, message: "Please select start date" }
                ]}
              >
                <DatePicker
                  format="DD-MM-YYYY"
                  className="w-full"
                  style={{ width: "100%" }}
                />
              </Form.Item>

              {/* Valid Till */}
              <Form.Item
                label="Valid Till"
                name="expirationDate"
                rules={[
                  { required: true, message: "Please select expiration date" }
                ]}
              >
                <DatePicker
                  format="DD-MM-YYYY"
                  className="w-full"
                  style={{ width: "100%" }}
                />
              </Form.Item>

              {/* Minimum Order Value */}
              <Form.Item
                label="Min Order Value"
                name="minOrderValue"
                rules={[
                  { required: true, message: "Please enter minimum order value" }
                ]}
              >
                <InputNumber
                  min={0}
                  placeholder="Enter minimum order value"
                  style={{ width: "100%" }}
                />
              </Form.Item>

              {/* Maximum Discount Value */}
              <Form.Item
                label="Max Discount Value"
                name="MaxDiscountValue"
                rules={[
                  { required: true, message: "Please enter maximum discount value" }
                ]}
              >
                <InputNumber
                  min={0}
                  placeholder="Enter maximum discount value"
                  style={{ width: "100%" }}
                />
              </Form.Item>
            </Form>

          </Modal>
        </div>
      </div>

      <Outlet />
    </div>
  );
}

export default CouponPage;
