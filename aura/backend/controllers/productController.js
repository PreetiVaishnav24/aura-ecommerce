const Product = require('../models/Product');

exports.list = async (req, res, next) => {
  try {
    const { search, minPrice, maxPrice, category } = req.query;
    const q = {};
    if (search) q.name = { $regex: search, $options: 'i' };
    if (category) q.category = category;
    if (minPrice || maxPrice) {
      q.price = {};
      if (minPrice) q.price.$gte = Number(minPrice);
      if (maxPrice) q.price.$lte = Number(maxPrice);
    }
    res.json(await Product.find(q).sort({ createdAt: -1 }));
  } catch (e) { next(e); }
};

exports.getOne = async (req, res, next) => {
  try {
    const p = await Product.findById(req.params.id);
    if (!p) return res.status(404).json({ message: 'Product not found' });
    res.json(p);
  } catch (e) { next(e); }
};
