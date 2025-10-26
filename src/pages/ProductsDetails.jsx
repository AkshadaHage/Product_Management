import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { deleteProduct, getProductById, getProductsByCategory } from '../api/productApi';
import { Star, ArrowLeft, Tag, Info, Users, Loader2 } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import { toast } from 'react-toastify';

const ProductDetailsPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProductDetails();
  }, [id]);

  const fetchProductDetails = async () => {
    try {
      setLoading(true);
      const data = await getProductById(id);
      setProduct(data);

      const related = await getProductsByCategory(data.category);
      const filtered = related.filter((p) => p.id !== data.id).slice(0, 4);
      setRelatedProducts(filtered);
    } catch (error) {
      console.error(error);
      toast.error('Failed to load product details');
    } finally {
      setLoading(false);
    }
  };

const [deleteConfirm, setDeleteConfirm] = useState(null);

const handleDelete = async (productId) => {
  if (deleteConfirm !== productId) {
    setDeleteConfirm(productId);
    toast.warning('Click delete again to confirm');
    setTimeout(() => setDeleteConfirm(null), 3000);
    return;
  }

  try {
    await deleteProduct(productId);
    toast.success('Product deleted successfully');

    setRelatedProducts((prev) => prev.filter((p) => p.id !== productId));

    if (product?.id === productId) {
      navigate('/'); 
    }

    setDeleteConfirm(null);
  } catch (err) {
    toast.error('Failed to delete product');
    console.error('Error deleting product:', err);
  }
};



  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center glass-effect rounded-2xl p-12"
        >
          <Loader2 className="h-12 w-12 text-blue-600 animate-spin mx-auto mb-4" />
          <p className="text-gray-600 font-medium">Loading Details...</p>
        </motion.div>
      </div>
    );
  }
  if (!product) return <p className="text-center text-gray-600">Product not found.</p>;

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
         <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent mb-[30px]">
          Product Details
        </h1>
      {/* Product Info Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="grid grid-cols-1 lg:grid-cols-2 gap-12 glass-effect rounded-2xl p-8"
      >
        {/* Left: Product Image */}
        <div className="flex flex-col items-center space-y-6">
          <img
            src={product.image}
            alt={product.title}
            className="w-80 h-80 object-contain rounded-xl shadow-md"
          />
          <div className="flex space-x-3">
            {[...Array(1)].map((_, i) => (
              <div
                key={i}
                className="w-20 h-20 bg-gray-100 rounded-xl flex items-center justify-center"
              >
                <img
                  src={product.image}
                  alt="preview"
                  className="w-16 h-16 object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Right: Product Details */}
      <div className="space-y-5">
  <div>
    <p className="text-sm text-gray-500 capitalize mb-1">{product.category}</p>
    <h2 className="text-2xl font-semibold text-gray-900">{product.title}</h2>

    <div className="flex items-center mt-2">
      <Star className="text-yellow-400 h-5 w-5 fill-current" />
      <span className="ml-1 font-medium text-gray-700">
        {product.rating?.rate} ({product.rating?.count} reviews)
      </span>
    </div>
  </div>

  <p className="text-gray-700 leading-relaxed">{product.description}</p>

  <div className="pt-2">
    <h3 className="text-lg font-semibold text-gray-900">Price</h3>
    <p className="text-2xl font-bold text-blue-600">${product.price}</p>
  </div>

  {/* Edit & Delete Buttons */}
  <div className="flex space-x-4 mt-4">
    <button
      onClick={() => navigate(`/edit/${product.id}`)}
      className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold"
    >
      Edit
    </button>

    <button
      onClick={() => handleDelete(product.id)}
      className="bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded-lg font-semibold"
    >
      Delete
    </button>
  </div>
</div>

      </motion.div>

      {/* Additional Insights */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <div className="glass-effect p-6 rounded-xl flex items-center space-x-4">
          <Star className="h-6 w-6 text-yellow-400" />
          <div>
            <p className="text-sm text-gray-500">Average Rating</p>
            <h4 className="text-lg font-semibold">{product.rating?.rate}/5</h4>
          </div>
        </div>
        <div className="glass-effect p-6 rounded-xl flex items-center space-x-4">
          <Users className="h-6 w-6 text-indigo-500" />
          <div>
            <p className="text-sm text-gray-500">Total Reviews</p>
            <h4 className="text-lg font-semibold">{product.rating?.count}</h4>
          </div>
        </div>
        <div className="glass-effect p-6 rounded-xl flex items-center space-x-4">
          <Tag className="h-6 w-6 text-blue-600" />
          <div>
            <p className="text-sm text-gray-500">Category</p>
            <h4 className="text-lg font-semibold capitalize">{product.category}</h4>
          </div>
        </div>
        <div className="glass-effect p-6 rounded-xl flex items-center space-x-4">
          <Info className="h-6 w-6 text-green-600" />
          <div>
            <p className="text-sm text-gray-500">Ideal For</p>
            <h4 className="text-lg font-semibold">Everyday Use</h4>
          </div>
        </div>
      </motion.div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <h3 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Related Products
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((prod) => (
              <ProductCard key={prod.id} product={prod} onDelete={handleDelete} />
            ))}
          </div>
        </motion.div>
      )}

      {/* Bottom Navigation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-16 flex justify-center"
      >
        <button
          onClick={() => navigate('/search')}
          className="gradient-primary text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg flex items-center space-x-2"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>Browse more products</span>
        </button>
      </motion.div>
    </div>
  );
};

export default ProductDetailsPage;
