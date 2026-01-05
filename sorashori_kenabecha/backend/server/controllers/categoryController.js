import Category from '../models/category.js';
import SubCategory from '../models/subCategory.js';


export const createCategory = async (req, res) => {
    try {
        const { name,image } = req.body;

        if (!name) {
            return res.status(400).json({ error: "Name and type are required" });
        }

        const newCategory = new Category({
            name,
            image: image,
        });

        await newCategory.save();

        res.status(201).json(newCategory);
    } catch (err) {
        console.log("Error creating category:", err);
        res.status(500).json({ error: "Internal server error" });
    }
};



// get category by categoryID
export const getAllCategory = async (req, res) =>{
    try {
        const result = await Category.find().populate('subcategories')
        res.send(result)
    } catch (error) {
        res.send(error)
    }
}

// get category by categoryID
export const getCategoryById = async (req, res) =>{
    const { id } = req.params;
    try {
        const result = await Category.findById(id).populate('subcategories')
        res.send(result)
    } catch (error) {
        res.send(error)
    }
}
// get Subcategory by categoryID
export const getSubCategoryById = async (req, res) =>{
    const { id } = req.params;
    try {
        const result = await SubCategory.findById(id)
        res.send(result)
    } catch (error) {
        res.send(error)
    }
}


// Get all Categories with SubCategories
export const getCategoriesWithSubCategories = async (req, res) => {
    try {
        const categories = await Category.find().populate('type');
        res.json(categories);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};




export const toggleCategoryStatus = async (req, res) => {
    try {
        const { active } = req.body;

        const updatedCategoryStatus = await Category.findByIdAndUpdate(
            req.params.id,
            { active },
            { new: true }
        );

        if (!updatedCategoryStatus) {
            return res.status(404).send('Category not found');
        }

        res.json(updatedCategoryStatus);
    } catch (error) {
        console.error('Error updating updatedCategoryStatus status:', error);
        res.status(500).send('Server error');
    }
};

export const toggleSubCategoryStatus = async (req, res) => {
    try {
        const { active } = req.body; // The desired status from the client

        // Find and update the subcategory
        const updatedSubCategoryStatus = await SubCategory.findByIdAndUpdate(
            req.params.id,
            { active }, // Set the status based on the provided value
            { new: true }
        );

        if (!updatedSubCategoryStatus) {
            return res.status(404).send('Subcategory not found');
        }

        res.json(updatedSubCategoryStatus);
    } catch (error) {
        console.error('Error updating subcategory status:', error);
        res.status(500).send('Server error');
    }
};




// Update Category
export const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, type, image } = req.body;
        const updatedCategory = await Category.findByIdAndUpdate(id, { name, type, image }, { new: true });
        res.json(updatedCategory);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete Category
export const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;
        await Category.findByIdAndDelete(id);
        res.json({ message: 'Category deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get SubCategories by Category ID
export const fetchSubCategories = async (req, res) => {
    try {
        const { categoryId } = req.params;
        const subCategories = await SubCategory.find({ category: categoryId }).populate('category');
        if (subCategories.length === 0) {
            return res.status(404).json({ message: 'No subcategories found for this category' });
        }
        res.json(subCategories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Create SubCategory
export const createSubCategory = async (req, res) => {
    try {
        const { name, categoryId, image } = req.body; 
        console.log( { name, categoryId, image });
        
        const newSubCategory = new SubCategory({ name, category: categoryId, image });
        await newSubCategory.save();
        await Category.findByIdAndUpdate(categoryId, { $push: { subcategories: newSubCategory._id } });
        res.status(201).json(newSubCategory);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};


// Update SubCategory
export const updateSubCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, categoryId, image } = req.body; // Include image in the request body
        const updatedSubCategory = await SubCategory.findByIdAndUpdate(
            id, 
            { name, category: categoryId, image }, // Include image in the update
            { new: true }
        );
        res.json(updatedSubCategory);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete SubCategory
export const deleteSubCategory = async (req, res) => {
    try {
        const { id } = req.params;
        await SubCategory.findByIdAndDelete(id);
        res.json({ message: 'SubCategory deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get all SubCategories
export const getSubCategories = async (req, res) => {
    try {
        const subCategories = await SubCategory.find().populate('category');
        res.json(subCategories);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
