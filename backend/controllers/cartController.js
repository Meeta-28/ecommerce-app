import Cart from "../models/Cart.js";
import Item from "../models/Item.js";

// Get cart for logged-in user
export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ userId: req.userId }).populate("items.productId");
    if (!cart) cart = await Cart.create({ userId: req.userId, items: [] });
    res.json(cart.items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Add item to cart
export const addToCart = async (req, res) => {
  try {
    const { productId } = req.body;

    let cart = await Cart.findOne({ userId: req.userId });
    if (!cart) cart = await Cart.create({ userId: req.userId, items: [] });

    const existingItem = cart.items.find(item => item.productId.toString() === productId);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.items.push({ productId, quantity: 1 });
    }

    await cart.save();
    const populatedCart = await cart.populate("items.productId");
    res.json(populatedCart.items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Remove item from cart
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.body;

    let cart = await Cart.findOne({ userId: req.userId });
    if (!cart) return res.status(400).json({ error: "Cart not found" });

    cart.items = cart.items.filter(item => item.productId.toString() !== productId);
    await cart.save();

    const populatedCart = await cart.populate("items.productId");
    res.json(populatedCart.items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
