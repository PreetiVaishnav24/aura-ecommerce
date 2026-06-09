const Order = require('../models/Order');
const Cart = require('../models/Cart');

exports.create = async (req, res, next) => {
  try {
    const { customerName, address, mobile } = req.body;
    if (!customerName || !address || !mobile)
      return res.status(400).json({ message: 'customerName, address, mobile required' });

    const cart = await Cart.findOne({ user: req.user.id }).populate('items.product');
    if (!cart || cart.items.length === 0)
      return res.status(400).json({ message: 'Cart is empty' });

    const items = cart.items.map(i => ({
      product: i.product._id, name: i.product.name, price: i.product.price,
      quantity: i.quantity, image: i.product.image
    }));
    const total = items.reduce((s, i) => s + i.price * i.quantity, 0);

    const order = await Order.create({
      user: req.user.id, customerName, address, mobile, items, total
    });
    cart.items = []; await cart.save();
    res.status(201).json(order);
  } catch (e) { next(e); }
};

exports.list = async (req, res, next) => {
  try {
    res.json(await Order.find({ user: req.user.id }).sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};
