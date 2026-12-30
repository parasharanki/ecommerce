import coupons from "../model/coupons.js";
import Cart from "../model/cart.js";

export async function addCoupons(req, res) {
  try {
    const { code, discount, startDate, expirationDate, isActive, minOrderValue,MaxDiscountValue , discountType } = req.body;
    const existingCoupon = await coupons.findOne({ code });

    if (existingCoupon) {
      return res.status(400).json({
        success: false,
        message: "Coupon already exists",
      });
    }

    if (new Date(expirationDate) <= new Date(startDate)) {
      return res.status(400).json({
        success: false,
        message: "Expiration date must be after start date",
      });
    }

    const coupon = await coupons.create({
      code,
      discount,
      discountType,
      startDate,
      expirationDate,
      isActive,
      minOrderValue,
      MaxDiscountValue
    });

    return res.status(201).json({
      success: true,
      message: "Coupon created successfully",
      coupon,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export async function deleteCoupon(req, res) {
  try {
    const { id } = req.body;
    const couponToDelete = await coupons.findByIdAndDelete(id);
    console.log( couponToDelete )
    if (! couponToDelete ) {
      return res.status(404).json({ message: "coupon not found" });
    }
    res.status(200).json({ message: "coupon deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
export async function getCoupons(req, res) {
  try {
    const allCoupons = await coupons.find();

    res.status(200).json({
      success: true,
      coupons: allCoupons,
    });

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
export async function updateCoupon(req, res) {
      try {
        const { id } = req.params;
        const { code, discount, startDate, expirationDate, isActive } = req.body;
        const couponToUpdate = await coupons.findByIdAndUpdate(
          id,
          {code, discount, startDate, expirationDate, isActive},
          { new: true }
        );          

        if (!couponToUpdate) {
          return res.status(404).json({ message: "Coupon  not found" });
        }
        res.status(200).json(coupons);
      } catch (error) {
        res.status(400).json({ message: error.message });
      }
    }


    export async function ApplyCoupon(req, res) {
      
    try {
     const {code, userId} = req.body
       const getCoupon = await coupons.findOne({code})
     console.log(new Date(getCoupon.startDate) < new Date() , "check")


     if( new Date(getCoupon.startDate)   > new Date()) {
      console.log("i am here")
       return res.status(400).json({
        success: false,
        message: "Coupon is not vaild ",
      });
     }

       //check if coupon is expire or not 
        if (new Date(getCoupon.expirationDate) < new Date()) {
      return res.status(400).json({
        success: false,
        message: "Coupon has expired",
      });
    }
let discount = 0; 
// find cart detail by user id 
     const cart = await Cart.findOne({
      userId: userId,
    }).populate("products.productId")

    // check if cart is empty or not 

     if (!cart || cart.products.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Your cart is empty",
      });
    }
 //calculate the total amount
      const totalAmount = cart.products.reduce(
      (total, item) => {
        return total +
          item.productId.actualPrice * item.quantity;
      },
      0
    );
      
 // check min order amount  meet with total amount value
    if( totalAmount < getCoupon.minOrderValue){
       return res.status(400).json({
        success: false,
        message: `Minimum order amount should be ₹${getCoupon.minOrderAmount}`,
      });
    }
  

    if (getCoupon.discountType === "percentage") {
      discount = (totalAmount * getCoupon.discount) / 100;

       if (getCoupon.MaxDiscountValue !== null) {
        discount = Math.min(discount, getCoupon.MaxDiscountValue);
      }
    console.log(discount , "discount")
    console.log(totalAmount - discount , "total")
    }else{
      discount = getCoupon.discount
    }


    const result = {
      CouponDiscount : discount,
      totalAmount  : totalAmount - discount
    }
    console.log(result , "result") 
   return res.status(201).json({
      success: true,
      message: "Coupon Applied successfully",
      result,
     
    });

 
    } catch (error) {
      console.log(error , "error")
    }
  }
    