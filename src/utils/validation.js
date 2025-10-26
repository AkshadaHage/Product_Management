export const validateProduct = (product) => {
  const errors = {};

  if (!product.title || product.title.trim() === '') {
    errors.title = 'Title is required';
  }

  if (!product.price || product.price <= 0) {
    errors.price = 'Price must be greater than 0';
  }

  if (!product.description || product.description.trim() === '') {
    errors.description = 'Description is required';
  }

  if (!product.category || product.category.trim() === '') {
    errors.category = 'Category is required';
  }

  if (!product.image || product.image.trim() === '') {
    errors.image = 'Image URL is required';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
