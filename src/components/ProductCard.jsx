import { Link } from 'react-router-dom';
import { Pencil, Trash2, ShoppingCart, Eye, Edit, View, EyeIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const ProductCard = ({ product, onDelete }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -8 }}
      className="group bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg hover:shadow-2xl transition-all p-4 flex flex-col h-full border border-white/20"
    >
      <div className="relative aspect-square w-full mb-4 overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
        />

        <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="glass-effect px-3 py-1 rounded-full text-xs font-semibold text-blue-600">
            ${product.price}
          </span>
        </div>

        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center space-x-2">
          <Link
            to={`/edit/${product.id}`}
            className="glass-effect p-3 rounded-full text-blue-600 hover:scale-110 transition-transform"
            title="View details"
          >
            <Edit className="h-5 w-5" />
          </Link>
          <Link
            to={`/products/${product.id}`}
            className="glass-effect p-3 rounded-full text-green-600 hover:scale-110 transition-transform"
          >
            <EyeIcon className="h-5 w-5" />
          </Link>
        </div>
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-semibold gradient-primary text-white px-3 py-1 rounded-full uppercase tracking-wide">
            {product.category}
          </span>
        </div>

        <h3 className="text-lg font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
          {product.title}
        </h3>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2 flex-1">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-200">
          <div>
            <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
              ${product.price}
            </span>
          </div>

          <div className="flex space-x-2">
            <Link
              to={`/edit/${product.id}`}
              className="p-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:scale-110 transition-transform shadow-md"
              title="Edit product"
            >
              <Pencil className="h-4 w-4" />
            </Link>
            <button
              onClick={() => onDelete(product.id)}
              className="p-2 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-lg hover:scale-110 transition-transform shadow-md"
              title="Delete product"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
