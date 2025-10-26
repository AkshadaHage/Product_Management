import { useState, useEffect } from 'react';
import { getAllProducts, deleteProduct } from '../api/productApi';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingUp, Package, Star } from 'lucide-react';
import { toast } from 'react-toastify';
import ProductCard from '../components/ProductCard';
import HeroSlider from '../components/HeroSlider';
import LoadingSkeleton from '../components/LoadingSkeleton';

const Dashboard = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deleteConfirm, setDeleteConfirm] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);
      const productsData = await getAllProducts();
      setProducts(productsData);
    } catch (err) {
      setError('Failed to load products. Please try again later.');
      console.error('Error fetching data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (deleteConfirm !== id) {
      setDeleteConfirm(id);
      toast.warning('Click delete again to confirm');
      setTimeout(() => setDeleteConfirm(null), 3000);
      return;
    }

    try {
      await deleteProduct(id);
      setProducts(products.filter((product) => product.id !== id));
      toast.success('Product deleted successfully');
      setDeleteConfirm(null);
    } catch (err) {
      toast.error('Failed to delete product');
      console.error('Error deleting product:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingSkeleton count={8} />
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center glass-effect rounded-2xl p-12 max-w-md"
        >
          <AlertCircle className="h-16 w-16 text-red-600 mx-auto mb-4" />
          <p className="text-red-600 font-medium mb-6">{error}</p>
          <button
            onClick={fetchData}
            className="gradient-primary text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg"
          >
            Try Again
          </button>
        </motion.div>
      </div>
    );
  }

  const featuredProducts = products.slice(0, 4);
  const trendingProducts = products.slice(4, 8);

  return (
    <div className="min-h-screen">
      <HeroSlider />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Featured Products
                </span>
              </h2>
              <p className="text-gray-600">Handpicked items just for you</p>
            </div>
            <Star className="h-8 w-8 text-yellow-500 fill-yellow-500" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} onDelete={handleDelete} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mb-16"
        >
          <div className="glass-effect rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Discover Amazing Products
                </span>
              </h2>
              <p className="text-gray-600 mb-6">
                List the latest trends and exclusive collections. Quality products at unbeatable prices.
              </p>
              <button className="gradient-primary text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg">
                List your product Now
              </button>
            </div>
            <div className="hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80"
                alt="Shopping"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  Trending Now
                </span>
              </h2>
              <p className="text-gray-600">Most popular items this week</p>
            </div>
            <TrendingUp className="h-8 w-8 text-blue-600" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trendingProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <ProductCard product={product} onDelete={handleDelete} />
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">
                <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                  All Products
                </span>
              </h2>
              <p className="text-gray-600">Browse our complete collection</p>
            </div>
            <Package className="h-8 w-8 text-blue-600" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: (index % 8) * 0.05 }}
              >
                <ProductCard product={product} onDelete={handleDelete} />
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>

    </div>
  );
};

export default Dashboard;
