import Product from "../model/product.js";

export async function addProduct(req, res) {
  try {
    const { name, slug, category, actualPrice, discountedPrice, description } =
      req.body;
    const image = req.file.filename;
    const newProduct = new Product({
      name,
      slug,
      category,
      actualPrice,
      discountedPrice,
      description,
      image,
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
      return res.status(400).json({ message: 'Product ID is required' });
    }

    const selectedProduct = await Product.findById(id); // Pass the ID
    
   console.log(selectedProduct.id)

    return res.json(selectedProduct);
  } catch (error) {
    console.error('Error fetching product:', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
}   