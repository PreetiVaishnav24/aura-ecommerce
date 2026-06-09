const Cart = require('../models/Cart');
const Product = require('../models/Product');

exports.get = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    res.json(cart || { user: req.user.id, items: [] });
  } catch (e) { next(e); }
};

exports.add = async (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const product = await Product.findById(productId);
    if (!product) return res.status(404).json({ message: 'Product not found' });

    let cart = await Cart.findOne({ user: req.user.id });
    if (!cart) cart = await Cart.create({ user: req.user.id, items: [] });

    const idx = cart.items.findIndex(i => i.product.toString() === productId);
    if (idx > -1) cart.items[idx].quantity = Math.max(1, Number(quantity) || cart.items[idx].quantity + 1);
    else cart.items.push({ product: productId, quantity });

    await cart.save();
    await cart.populate('items.product');
    res.status(201).json(cart);
  } catch (e) { next(e); }
};

exports.remove = async (req, res, next) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) return res.status(404).json({ message: 'Cart not found' });
    cart.items = cart.items.filter(i => i._id.toString() !== req.params.id);
    await cart.save();
    await cart.populate('items.product');
    res.json(cart);
  } catch (e) { next(e); }
};
