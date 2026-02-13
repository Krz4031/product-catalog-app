import { http } from "./http";

export const getProducts = async () => {
  const res = await http.get("/products");
  return res.data;
};

export const getProductById = async (id) => {
  const res = await http.get(`/products/${id}`);
  return res.data;
};

// ============================
// CONFIG: เปิด/ปิดโหมด mock
// ============================

// const MOCK_LOADING = true;
// const MOCK_ERROR = false;
// const MOCK_EMPTY = true;

// const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// export const getProducts = async () => {
//   if (MOCK_LOADING) {
//     await sleep(1500);
//   }
//   if (MOCK_ERROR) {
//     throw new Error("Mock error for testing");
//   }
//   if (MOCK_EMPTY) {
//     return { products: [] };
//   }

//   const res = await http.get("/products");
//   return res.data;
// };

// export const getProductById = async (id) => {
//   if (MOCK_LOADING) {
//     await sleep(800);
//   }

//   if (MOCK_ERROR) {
//     throw new Error("Mock error for testing");
//   }

//   const res = await http.get(`/products/${id}`);
//   return res.data;
// };
