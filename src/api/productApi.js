import axios from 'axios';

const BASE_URL = 'https://fakestoreapi.com/products';

export const getAllProducts = async () => {
  const response = await axios.get(BASE_URL);
  return response.data;
};

export const getProductById = async (id) => {
  const response = await axios.get(`${BASE_URL}/${id}`);
  return response.data;
};

export const addProduct = async (productData) => {
  const response = await axios.post(BASE_URL, productData);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  const response = await axios.put(`${BASE_URL}/${id}`, productData);
  return response.data;
};

export const deleteProduct = async (id) => {
  const response = await axios.delete(`${BASE_URL}/${id}`);
  return response.data;
};

export const getProductsByCategory = async (category) => {
  const response = await axios.get(`${BASE_URL}/category/${category}`);
  return response.data;
};

export const getAllCategories = async () => {
  const response = await axios.get('https://fakestoreapi.com/products/categories');
  return response.data;
};
