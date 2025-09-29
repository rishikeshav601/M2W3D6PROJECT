let cart = [];

const addItem = (req, res) => {
  const { id, product, price } = req.body;
  cart.push({ id, product, price });
  res.status(201).json({ message: 'Item added to cart', item: { id, product, price } });
};

const getAllItems = (req, res) => {
  res.json(cart);
};

const getCartTotal = (req, res) => {
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);
  res.json({ totalPrice });
};

const updateCartItem = (req, res) => {
  const { id } = req.params;
  const { product, price } = req.body;
  const item = cart.find(i => i.id === id);
  if (item) {
    if (product) item.product = product;
    if (price) item.price = price;
    res.json({ message: 'Cart item updated', item });
  } else {
    res.status(404).json({ error: 'Item not found' });
  }
};

const deleteCartItem = (req, res) => {
  const { id } = req.params;
  const index = cart.findIndex(i => i.id === id);
  if (index !== -1) {
    cart.splice(index, 1);
    res.json({ message: 'Cart item deleted' });
  } else {
    res.status(404).json({ error: 'Item not found' });
  }
};

const clearCart = (req, res) => {
  cart = [];
  res.json({ message: 'Cart cleared' });
};

const cartInfo = (req, res) => {
  const items = cart.length;
  const totalPrice = cart.reduce((total, item) => total + item.price, 0);
  res.json({ items, totalPrice });
};

module.exports = {addItem, getAllItems, getCartTotal, updateCartItem, deleteCartItem, clearCart, cartInfo};
