import mongoose from "mongoose";

const variableDetailsSchema = new mongoose.Schema({
    variable: { type: String, required: true },      // e.g., 500g, 1kg
    price: { type: Number, required: true },
    quantity: { type: Number, required: true }
});

const productSchema = new mongoose.Schema(
    {
        productName: {
            type: String,
            required: true,
        },

        category: 
            {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Category",
            }
        ,

        subcategory: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "SubCategory",
            }
        ,

        // ratings: [
        //     {
        //         type: mongoose.Schema.Types.ObjectId,
        //         ref: "Rating",
        //     }
        // ],

        shortDescription: {
            type: String,
            required: false,
        },

        longDescription: {
            type: String,
            required: false,
        },
        supplierInstitution: {
            type: String,
            required: true,
        },
        supplierLocation: {
            type: String,
            required: true,
        },

        brand: {
            type: String,
            required: false,
        },

        variableDetails: [{
            variable: { type: String, required: true }, 
            regularPrice: { type: Number },
            price: { type: Number, required: true },
            quantity: { type: Number, required: true }
        }],

        images: [String],
    },

    { timestamps: true }
);

const Product = mongoose.model("Product", productSchema);

export default Product;
