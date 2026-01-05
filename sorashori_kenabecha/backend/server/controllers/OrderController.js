import Order from "../models/Order.js";
import Product from "../models/Product.js";

export const createOrder = async (req, res) => {
    try {
        const { user, items, shippingAddress, paymentMethod, shippingCharge,totalAmount } = req.body;
        console.log(req.body);
        
        if (!items || items.length === 0) {
            return res.status(400).json({ success: false, message: "Cart is empty" });
        }

        for (let item of items) {
            const product = await Product.findById(item.product);

            console.log(product);

            if (!product) {
                return res.status(404).json({
                    success: false,
                    message: `Product not found: ${item.product}`,
                });
            }

            let variableOption = product.variableDetails.find(
                (v) => v.variable === item.variable
            );

            if (!variableOption) {
                return res.status(400).json({
                    success: false,
                    message: `Variable '${item.variable}' not found in ${product.productName}`,
                });
            }

            if (variableOption.quantity < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Only ${variableOption.quantity} pcs available for ${product.productName} (${item.variable})`,
                });
            }

            variableOption.quantity -= item.quantity;
            await product.save();
        }

        const order = new Order({
            user,
            items,
            shippingAddress,
            paymentMethod,
            shippingCharge,
            totalAmount,
        });

        const savedOrder = await order.save();

        res.status(201).json({ success: true, data: savedOrder });
    } catch (error) {
        console.error("Create Order Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};


export const getAllOrders = async (req, res) => {
    try {
        const orders = await Order.find()
            .populate("user", "name email")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders,
        });
    } catch (error) {
        console.error("Get All Orders Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};


export const getOrderById = async (req, res) => {
    try {
        const order = await Order.findById(req.params.id)
            .populate("user", "name email")
            .populate("items.product");

        if (!order) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        res.status(200).json({ success: true, data: order });
    } catch (error) {
        console.error("Get Order Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const getUserOrders = async (req, res) => {
    try {
        const { userId } = req.params;

        const orders = await Order.find({ user: userId }).sort({
            createdAt: -1,
        });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders,
        });
    } catch (error) {
        console.error("Get User Orders Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

export const updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const updatedOrder = await Order.findByIdAndUpdate(
            req.params.id,
            { orderStatus: status },
            { new: true }
        );

        if (!updatedOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Order status updated successfully",
            data: updatedOrder,
        });
    } catch (error) {
        console.error("Update Order Status Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};

// DELETE ORDER
// ===========================
export const deleteOrder = async (req, res) => {
    try {
        const deletedOrder = await Order.findByIdAndDelete(req.params.id);

        if (!deletedOrder) {
            return res.status(404).json({
                success: false,
                message: "Order not found",
            });
        }

        res.status(200).json({
            success: true,
            message: "Order deleted successfully",
        });
    } catch (error) {
        console.error("Delete Order Error:", error);
        res.status(500).json({ success: false, message: error.message });
    }
};
