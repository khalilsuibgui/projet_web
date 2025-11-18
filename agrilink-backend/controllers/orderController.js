import Order from "../models/Order.js";

// CREATE ORDER
export const createOrder = async (req, res) => {
  try {
    const { userId, items, total, deliveryAddress } = req.body;

    const order = await Order.create({
      userId,
      items,
      total,
      deliveryAddress
    });

    res.status(201).json(order);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};


// GET all orders of a user
export const getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ userId: req.params.userId })
      .populate("items.productId");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET all orders (admin)
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("userId")
      .populate("items.productId");

    res.json(orders);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// UPDATE order status (admin)
export const updateOrderStatus = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: "Commande introuvable" });
    }

    order.status = req.body.status;
    await order.save();

    res.json(order);

  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
