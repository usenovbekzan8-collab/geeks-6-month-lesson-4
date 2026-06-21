import axios from "axios";

const API_URL =
  "https://2ae61cde2e21f8bf.mokky.dev/products";

export const getProducts = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

export const createProduct = async (product) => {
  const { data } = await axios.post(API_URL, product);
  return data;
};

export const deleteProduct = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};