import model from "../model/category.js";

export async function addCategory(req, res) { 
  try {
    const { name, slug, description, isActive } = req.body;
    const category = await model.create({ name, slug, description, isActive });
    res.status(201).json(category);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}


export async function getCategory(req, res) {
  try {
    const categories = await model.find();
    res.status(200).json(categories);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }

}

export async function deleteCategory(req, res) {
  try {
    const { id } = req.body;
    const category = await model.findByIdAndDelete(id); 
    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }
    res.status(200).json({ message: "Category deleted successfully" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
    }

    export async function updateCategory(req, res) {
      try {
        const { id } = req.params;
        const { name, slug, description , isActive} = req.body;
        const category = await model.findByIdAndUpdate(
          id,
          { name, slug, description, isActive },
          { new: true }
        );          

        if (!category) {
          return res.status(404).json({ message: "Category not found" });
        }
        res.status(200).json(category);
      } catch (error) {
        res.status(400).json({ message: error.message });
      }
    }
