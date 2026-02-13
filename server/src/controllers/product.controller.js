import {
  fetchProducts,
  fetchProductById,
} from "../services/product.service.js";

export const getProducts = async (req, res, next) => {
  try {
    const data = await fetchProducts();
    res.json(data);
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const data = await fetchProductById(id);

    if (!data) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(data);
  } catch (err) {
    next(err);
  }
};
