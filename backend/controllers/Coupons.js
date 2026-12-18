import coupons from "../model/coupons.js";

export async function addCoupons(req, res) {
  try {
    const { code, discount, startDate, expirationDate } = req.body;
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
      code: code.trim().toUpperCase(),
      discount,
      startDate,
      expirationDate,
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
