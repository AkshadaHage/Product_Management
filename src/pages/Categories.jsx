import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllCategories, getProductsByCategory } from '../api/productApi';
import { motion } from 'framer-motion';
import { Package, Smartphone, Watch, Shirt, ArrowRight } from 'lucide-react';
import LoadingSkeleton from '../components/LoadingSkeleton';

const Categories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  const categoryIcons = {
    electronics: Smartphone,
    jewelery: Watch,
    "men's clothing": Shirt,
    "women's clothing": Shirt,
  };

  const categoryColors = {
    electronics: 'from-blue-500 to-cyan-500',
    jewelery: 'from-purple-500 to-pink-500',
    "men's clothing": 'from-orange-500 to-amber-500',
    "women's clothing": 'from-rose-500 to-pink-500',
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const data = await getAllCategories();
      setCategories(data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCategoryClick = (category) => {
    navigate(`/search?category=${encodeURIComponent(category)}`);
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  if (loading) {
    return (
      <div className="min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <LoadingSkeleton count={4} />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              Choose your Category
            </span>
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Browse through our curated collections and find exactly what you're looking for
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12"
        >
          {categories.map((category) => {
            const Icon = categoryIcons[category] || Package;
            const colorClass = categoryColors[category] || 'from-gray-500 to-slate-500';

            return (
              <motion.div
                key={category}
                variants={item}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleCategoryClick(category)}
                className="cursor-pointer group"
              >
                <div className="glass-effect rounded-2xl p-8 h-full flex flex-col items-center justify-center text-center hover:shadow-2xl transition-all border border-white/20">
                  <div className={`bg-gradient-to-br ${colorClass} p-6 rounded-2xl mb-4 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon className="h-12 w-12 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 capitalize group-hover:text-blue-600 transition-colors">
                    {category}
                  </h3>

                  <p className="text-gray-600 text-sm mb-4">
                    Explore our collection
                  </p>

                  <div className="flex items-center text-blue-600 font-medium text-sm group-hover:translate-x-2 transition-transform">
                    <span>Browse</span>
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-effect rounded-2xl p-8 md:p-12 text-center"
        >
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Can't find what you're looking for?
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Use our search feature to find specific products or browse all items in our collection
          </p>
          <button
            onClick={() => navigate('/')}
            className="gradient-primary text-white px-8 py-3 rounded-full font-semibold hover:scale-105 transition-transform shadow-lg inline-flex items-center space-x-2"
          >
            <span>View All Products</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Categories;
