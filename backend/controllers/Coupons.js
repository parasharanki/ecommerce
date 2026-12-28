import coupons from "../model/coupons.js";

export async function addCoupons(req, res) {
  try {
    const { code, discount, startDate, expirationDate,minOrderValue, maxDiscountAmount, isActive } = req.body;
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
      startDate,
      expirationDate,
      minOrderValue,
      maxDiscountAmount,
      isActive,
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
        const { code, discount, startDate, expirationDate,minOrderValue,maxDiscountAmount, isActive } = req.body;
        const couponToUpdate = await coupons.findByIdAndUpdate(
          id,
          {code, discount, startDate, expirationDate,minOrderValue,maxDiscountAmount, isActive},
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
