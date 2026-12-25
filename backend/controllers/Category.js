import Category from "../model/category.js";

export async function fetchCategories(req, res) {
  try {
    const categories = await Category.find({});
    const count = await Category.countDocuments();
    return res.json({ categories, count });
  } catch (error) {
    console.error("Error fetching category:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}
export async function addCategory(req, res) {
  try {
    const { name, slug, description } = req.body;
    const newCategory = new Category({ name, slug, description });
    await newCategory.save();
    res.status(201).json({ message: "New Category added" });
  } catch (error) {
    console.error("Error adding category:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}
export async function deleteCategory(req, res) {
  try {
    const { slug } = req.params;
    if (!slug) return res.status(400).json({ message: "Slug is required" });
    const deletedCategory = await Category.findOneAndDelete({ slug });
    if (!deletedCategory)
      return res.status(400).json({ message: "Category could not be deleted" });
    return res.status(200).json({ message: "Category Deleted" });
  } catch (error) {
    console.error("Error deleting category:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}
export async function updateCategory(req, res) {
  try {
  } catch (error) {
    console.error("Error updating category:", error.message);
    return res.status(500).json({ message: "Internal server error" });
  }
}
