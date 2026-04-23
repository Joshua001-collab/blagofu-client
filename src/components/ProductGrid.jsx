import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Loader2, MessageCircle } from 'lucide-react';
import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL;

const ProductGrid = () => {
  const [products, setProducts] = useState([]);
  const [settings, setSettings] = useState({ whatsappNumber: '+2348012345678' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/api/products`)
      .then(res => {
        setProducts(res.data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
    
    axios.get(`${API_URL}/api/settings`)
      .then(res => {
        if (res.data.whatsappNumber) setSettings(res.data);
      })
      .catch(() => {});
  }, []);

  const handleWhatsApp = (product) => {
    const phone = settings.whatsappNumber.replace(/\D/g, '');
    const text = `Hi Blagofu.k! I'm interested in the "${product.name}". Can you tell me more about it?`;
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <section id="products" className="py-20 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800">
            Our <span className="text-brand-gold">Collection</span>
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Discover our curated selection of premium Nigerian fashion pieces
          </p>
        </motion.div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-brand-gold" />
          </div>
        ) : (
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
                variants={item}
                whileHover={{ y: -8 }}
                className="glass overflow-hidden group cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden bg-gray-100/50 rounded-t-2xl">
                  {product.image ? (
                    <img
                      src={`${API_URL}${product.image}`}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <div className={`w-full h-full items-center justify-center bg-gray-100/50 ${product.image ? 'hidden' : 'flex'}`}>
                    <ShoppingBag className="w-12 h-12 text-gray-300" />
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-2 truncate text-gray-800">{product.name}</h3>
                  <p className="text-gray-500 text-sm line-clamp-2 mb-4">{product.description}</p>
                  <button
                    onClick={() => handleWhatsApp(product)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-green-500 text-white font-medium rounded-xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-green-500/20"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order on WhatsApp
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ProductGrid;