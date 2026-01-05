import ProductVariable from "../models/ProductVariable.js";

export const createVariable = async (req, res) => {
  try {
    const { name, variables } = req.body;

    if (!name || !variables || !Array.isArray(variables)) {
      return res.status(400).json({ error: "Name and variables array are required" });
    }

    const newVariable = new ProductVariable({ name, variables });

    await newVariable.save();
    res.status(201).json(newVariable);
  } catch (err) {
    console.error("Create error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const getVariables = async (req, res) => {
  try {
    const variables = await ProductVariable.find().sort({ createdAt: -1 });
    res.json(variables);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};

export const getVariable = async (req, res) => {
  try {
    const variable = await ProductVariable.findById(req.params.id);
    if (!variable) return res.status(404).json({ error: "Not found" });

    res.json(variable);
  } catch (err) {
    console.error("Fetch one error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const updateVariable = async (req, res) => {
  try {
    const { name, variables } = req.body;

    const updated = await ProductVariable.findByIdAndUpdate(
      req.params.id,
      { name, variables },
      { new: true }
    );

    if (!updated) return res.status(404).json({ error: "Not found" });

    res.json(updated);
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};


export const deleteVariable = async (req, res) => {
  try {
    const deleted = await ProductVariable.findByIdAndDelete(req.params.id);

    if (!deleted) return res.status(404).json({ error: "Not found" });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
};
