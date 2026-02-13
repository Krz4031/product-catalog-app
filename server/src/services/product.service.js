import axios from "axios";

const api = axios.create({
  baseURL: process.env.DUMMY_API_BASE,
  timeout: 5000,
});

export const fetchProducts = async () => {
  try {
    const { data } = await api.get("/products");
    return data;
  } catch (err) {
    throw new Error("Failed to fetch products from upstream API");
  }
};

export const fetchProductById = async (id) => {
  try {
    const { data } = await api.get(`/products/${id}`);
    return data;
  } catch (err) {
    if (err.response?.status === 404) {
      return null;
    }

    throw new Error("Failed to fetch product detail from upstream API");
  }
};
