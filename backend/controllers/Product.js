import Product from "../model/product.js";
import path from "path";
import { v2 as cloudinary } from "cloudinary";
import dotenv from "dotenv";

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true,
});
// console.log(process.env.CLOUDINARY_API_KEY);

export async function addProduct(req, res) {
  try {
    const { name, slug, category, actualPrice, discountedPrice, description } =
      req.body;
    const image = req.file.filename;

    const publicId = path.basename(
      req.file.filename,
      path.extname(req.file.filename),
    );

    const uploadedImage = await cloudinary.uploader.upload(req.file.path, {
      folder: "products",
      public_id: publicId,
      resource_type: "image",
      overwrite: false,
    });

    const newProduct = new Product({
      name,
      slug,
      category,
      actualPrice,
      discountedPrice,
      description,
      image: uploadedImage.secure_url,
    });

    await newProduct.save();

    return res
      .status(201)
      .json({ message: "Product Added", newProduct: newProduct.slug });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

export async function fetchProducts(req, res) {
  try {
    const allProducts = await Product.find({});
    if (allProducts.length === 0)
      return res.status(204).json({ message: "No Products Found" });
    return res.json(allProducts);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
}

//findById
// Assuming Product.findByID(id) expects an ID string/number
export async function fetchProduct(req, res) {
  try {
    const { id } = req.params; // Get ID from URL
    if (!id) {
      return res.status(400).json({ message: "Product ID is required" });
    }

    const selectedProduct = await Product.findById(id); // Pass the ID

    console.log(selectedProduct.id);

    return res.json(selectedProduct);
  } catch (error) {
    console.error("Error fetching product:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}

export async function deleteProduct(req, res) {
  try {
    const { slug } = req.params;
    if (!slug) return res.status(400).json({ message: "Slug is required" });
    const deletedProduct = await Product.findOneAndDelete({ slug });
    if (!deletedProduct)
      return res.status(400).json({ message: "Product could not be deleted" });
    return res.status(200).json({ message: "Product Deleted" });
  } catch (error) {
    console.error("Error deleting product:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}
