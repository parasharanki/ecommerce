import Cart from "../model/cart.js";

export async function addtocart(req, res) {
  try {
    const userId = req.user.id;
    const { productId, quantity} = req.body;

    // Check if the same product exists for this user
    const existingProduct = await Cart.findOne({
      userId,
      productId
    });

    // if (existingProduct) {
    //   existingProduct.quantity += Number(quantity);

    //   await existingProduct.save();

    //   return res.status(200).json({
    //     message: "Product quantity increased",
    //     updatedCart: existingProduct
    //   });
    // }

    // Add new product if it doesn't exist
    const newProducttocart = new Cart({
      userId,
      productId,
      quantity
    });

    await newProducttocart.save();

    return res.status(201).json({
      message: "Product Added to the cart",
      newCart: newProducttocart
    });

  } catch (error) {
    return res.status(500).json({
      message: error.message
    });
  }
}