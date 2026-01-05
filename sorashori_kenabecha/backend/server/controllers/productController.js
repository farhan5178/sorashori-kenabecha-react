import Product from "../models/Product.js";


// CREATE PRODUCT
// =======================
export const createProduct = async (req, res) => {
    console.log(req.body);
    
  try {
    const product = new Product(req.body);
    const savedProduct = await product.save();

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: savedProduct,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const getAllProducts = async (req, res) => {
  try {
    const products = await Product.find()
      .populate("category")
      .populate("subcategory")
    //   .populate("ratings");

    res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id)
      .populate("category")
      .populate("subcategory")
      // .populate("ratings");

    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({ success: true, data: product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const updateProduct = async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: updatedProduct,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const deleteProduct = async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);

    if (!deletedProduct) {
      return res
        .status(404)
        .json({ success: false, message: "Product not found" });
    }

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


export const getProductsBySubcategoryID = async (req, res) => {
  try {
      const { subcategoryId } = req.params;

      // Validate ID format
      if (!subcategoryId) {
          return res.status(400).json({ message: "Invalid subcategory ID" });
      }

      // Find products by subcategory ID
      const products = await Product.find({ subcategory: subcategoryId })
          .populate("category", "name")
          .populate("subcategory", "name");

      if (products.length === 0) {
          return res.status(404).json({ message: "No products found for this subcategory" });
      }

      res.status(200).json({
          message: "Products fetched successfully",
          count: products.length,
          products,
      });

  } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const getProductsByCategoryID = async (req, res) => {
  try {
      const { categoryId } = req.params;

      // Validate ID format
      if (!categoryId) {
          return res.status(400).json({ message: "Invalid subcategory ID" });
      }

      // Find products by subcategory ID
      const products = await Product.find({ category: categoryId })

      if (products.length === 0) {
          return res.status(404).json({ message: "No products found for this subcategory" });
      }

      res.status(200).json({
          message: "Products fetched successfully",
          count: products.length,
          products,
      });

  } catch (error) {
      console.error("Error fetching products:", error);
      res.status(500).json({ message: "Server error", error: error.message });
  }
};

export const searchProducts = async (req, res) => {
  try {
    const { query } = req.query;
    console.log(query);
    
    if (!query || query.trim() === "") {
      return res.status(400).json({ message: "Search query is required" });
    }

    const products = await Product.find({
      productName: { $regex: query, $options: "i" } 
    })
    .limit(8);

    res.status(200).json(products);

  } catch (error) {
    console.error("Search Error:", error);
    res.status(500).json({ message: "Server error", error });
  }
};

