import { useNavigate } from 'react-router-dom';
import { addProduct } from '../api/productApi';
import ProductForm from '../components/ProductForm';
import { ArrowLeft, Plus } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';

const AddProduct = () => {
  const navigate = useNavigate();

  const handleSubmit = async (productData) => {
    try {
      await addProduct(productData);
      toast.success('Product added successfully!');
      navigate('/');
    } catch (error) {
      console.error('Error adding product:', error);
      toast.error('Failed to add product. Please try again.');
    }
  };

  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={handleCancel}
          className="flex items-center space-x-2 text-gray-600 hover:text-blue-600 mb-8 transition-colors group"
        >
          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
          <span className="font-medium">Back to Home</span>
        </motion.button>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-effect rounded-2xl p-8 md:p-10 shadow-2xl border border-white/20"
        >
          <div className="flex items-center space-x-3 mb-6">
            <div className="gradient-primary p-3 rounded-xl">
              <Plus className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Add New Product
                </span>
              </h1>
              <p className="text-gray-600 mt-1">
                Fill in the details to add a new product
              </p>
            </div>
          </div>

          <ProductForm
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            submitText="Add Product"
          />
        </motion.div>
      </div>
    </div>
  );
};

export default AddProduct;
