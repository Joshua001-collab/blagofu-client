import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LogIn, LogOut, Image, Package, MessageSquare, Settings, 
  Trash2, Edit2, Plus, X, Save, Loader2, Eye, Shield,
  Instagram, Facebook, Music2, Phone, Mail
} from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL;

const Admin = () => {
  const { user, login, logout, getAuthHeaders, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('hero');

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-brand-gold" />
      </div>
    );
  }

  if (!user) {
    return <LoginScreen onLogin={login} />;
  }

  return (
    <div className="min-h-screen pt-20 pb-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-2">
              <Shield className="w-8 h-8 text-brand-gold" />
              Admin Dashboard
            </h1>
            <p className="text-white/50 mt-1">Welcome back, {user.username}</p>
          </div>
          <button onClick={logout} className="btn-secondary flex items-center gap-2">
            <LogOut className="w-4 h-4" /> Logout
          </button>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {[
            { id: 'hero', label: 'Hero', icon: Image },
            { id: 'products', label: 'Products', icon: Package },
            { id: 'messages', label: 'Messages', icon: MessageSquare },
            { id: 'settings', label: 'Settings', icon: Settings },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-all ${
                activeTab === tab.id 
                  ? 'bg-brand-gold text-brand-darker font-semibold' 
                  : 'glass hover:bg-white/10'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {activeTab === 'hero' && <HeroManager />}
            {activeTab === 'products' && <ProductManager />}
            {activeTab === 'messages' && <MessageManager />}
            {activeTab === 'settings' && <SettingsManager />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};

// ========== LOGIN SCREEN ==========
const LoginScreen = ({ onLogin }) => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await onLogin(credentials.username, credentials.password);
    } catch (err) {
      setError('Invalid username or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass-strong p-8 md:p-12 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <Shield className="w-12 h-12 text-brand-gold mx-auto mb-4" />
          <h2 className="text-2xl font-bold">Admin Login</h2>
          <p className="text-white/50 text-sm mt-1">Blagofu.k Dashboard</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder="Username"
            value={credentials.username}
            onChange={e => setCredentials({ ...credentials, username: e.target.value })}
            className="input-field"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={credentials.password}
            onChange={e => setCredentials({ ...credentials, password: e.target.value })}
            className="input-field"
            required
          />
          {error && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-red-400 text-sm">
              {error}
            </motion.p>
          )}
          <button type="submit" disabled={loading} className="w-full btn-primary flex items-center justify-center gap-2">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><LogIn className="w-5 h-5" /> Login</>}
          </button>
        </form>
      </motion.div>
    </div>
  );
};

// ========== HERO MANAGER ==========
const HeroManager = () => {
  const [settings, setSettings] = useState({ heroImage: '' });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const { getAuthHeaders } = useAuth();

  useEffect(() => {
    axios.get(`${API_URL}/api/settings`).then(res => {
      setSettings(res.data);
      if (res.data.heroImage) setPreview(`${API_URL}${res.data.heroImage}`);
    });
  }, []);

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    setLoading(true);
    const formData = new FormData();
    formData.append('heroImage', file);
    try {
      const res = await axios.put(`${API_URL}/api/settings`, formData, {
        ...getAuthHeaders(),
        headers: { ...getAuthHeaders().headers, 'Content-Type': 'multipart/form-data' }
      });
      setSettings(res.data);
      setFile(null);
      alert('Hero image updated successfully!');
    } catch {
      alert('Upload failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Hero Section</h3>
      <div className="glass p-6">
        <div className="aspect-video bg-brand-dark/50 rounded-xl overflow-hidden mb-4 relative">
          {preview ? (
            <img src={preview} alt="Hero preview" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-white/30">
              <Image className="w-16 h-16" />
            </div>
          )}
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <label className="btn-secondary cursor-pointer text-center flex-1">
            <span>Choose Image</span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
          {file && (
            <button onClick={handleUpload} disabled={loading} className="btn-primary flex items-center justify-center gap-2 flex-1">
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Update Hero</>}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

// ========== PRODUCT MANAGER ==========
const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', price: '', description: '', image: '' });
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const { getAuthHeaders } = useAuth();

  const fetchProducts = () => {
    axios.get(`${API_URL}/api/products`).then(res => setProducts(res.data));
  };

  useEffect(() => { fetchProducts(); }, []);

  const resetForm = () => {
    setForm({ name: '', price: '', description: '', image: '' });
    setFile(null);
    setPreview('');
    setEditing(null);
  };

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) {
      setFile(f);
      setPreview(URL.createObjectURL(f));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('price', form.price);
    formData.append('description', form.description);
    if (file) formData.append('image', file);
    else if (form.image) formData.append('image', form.image);

    try {
      if (editing) {
        await axios.put(`${API_URL}/api/products/${editing}`, formData, {
          ...getAuthHeaders(),
          headers: { ...getAuthHeaders().headers, 'Content-Type': 'multipart/form-data' }
        });
      } else {
        await axios.post(`${API_URL}/api/products`, formData, {
          ...getAuthHeaders(),
          headers: { ...getAuthHeaders().headers, 'Content-Type': 'multipart/form-data' }
        });
      }
      resetForm();
      fetchProducts();
    } catch {
      alert('Operation failed');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (product) => {
    setEditing(product.id);
    setForm({ name: product.name, price: product.price, description: product.description, image: product.image });
    setPreview(product.image ? `${API_URL}${product.image}` : '');
    setFile(null);
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this product?')) return;
    try {
      await axios.delete(`${API_URL}/api/products/${id}`, getAuthHeaders());
      fetchProducts();
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Products</h3>

      {/* Add/Edit Form */}
      <motion.form
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onSubmit={handleSubmit}
        className="glass p-6 space-y-4"
      >
        <div className="grid md:grid-cols-2 gap-4">
          <input
            placeholder="Product Name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
            className="input-field"
            required
          />
          <input
            type="number"
            placeholder="Price (₦)"
            value={form.price}
            onChange={e => setForm({ ...form, price: e.target.value })}
            className="input-field"
            required
          />
        </div>
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={e => setForm({ ...form, description: e.target.value })}
          className="input-field resize-none"
          rows={3}
          required
        />
        <div className="flex flex-col sm:flex-row gap-4 items-start">
          <label className="btn-secondary cursor-pointer">
            <span>{file || form.image ? 'Change Image' : 'Upload Image'}</span>
            <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
          </label>
          {preview && (
            <div className="w-24 h-24 rounded-lg overflow-hidden bg-brand-dark/50">
              <img src={preview} alt="Preview" className="w-full h-full object-cover" />
            </div>
          )}
        </div>
        <div className="flex gap-3">
          <button type="submit" disabled={loading} className="btn-primary flex items-center gap-2">
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> {editing ? 'Update' : 'Add'} Product</>}
          </button>
          {editing && (
            <button type="button" onClick={resetForm} className="btn-secondary flex items-center gap-2">
              <X className="w-5 h-5" /> Cancel
            </button>
          )}
        </div>
      </motion.form>

      {/* Products Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map(product => (
          <div key={product.id} className="glass p-4">
            <div className="aspect-square rounded-lg overflow-hidden bg-brand-dark/50 mb-3">
              {product.image ? (
                <img src={`${API_URL}${product.image}`} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white/20">
                  <Package className="w-12 h-12" />
                </div>
              )}
            </div>
            <h4 className="font-semibold truncate">{product.name}</h4>
            <p className="text-brand-gold font-bold">₦{product.price?.toLocaleString()}</p>
            <p className="text-white/50 text-sm line-clamp-2 mb-3">{product.description}</p>
            <div className="flex gap-2">
              <button onClick={() => handleEdit(product)} className="p-2 glass hover:bg-brand-gold/20 rounded-lg">
                <Edit2 className="w-4 h-4" />
              </button>
              <button onClick={() => handleDelete(product.id)} className="p-2 glass hover:bg-red-500/20 rounded-lg text-red-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// ========== MESSAGE MANAGER ==========
const MessageManager = () => {
  const [messages, setMessages] = useState([]);
  const { getAuthHeaders } = useAuth();

  const fetchMessages = () => {
    axios.get(`${API_URL}/api/messages`, getAuthHeaders()).then(res => setMessages(res.data));
  };

  useEffect(() => { fetchMessages(); }, []);

  const handleDelete = async (id) => {
    if (!confirm('Delete this message?')) return;
    try {
      await axios.delete(`${API_URL}/api/messages/${id}`, getAuthHeaders());
      fetchMessages();
    } catch {
      alert('Delete failed');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-semibold">Messages</h3>
        <span className="glass px-3 py-1 text-sm">{messages.length} total</span>
      </div>

      {messages.length === 0 ? (
        <div className="glass p-12 text-center text-white/40">
          <MessageSquare className="w-12 h-12 mx-auto mb-3" />
          <p>No messages yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {messages.map(msg => (
            <motion.div
              key={msg.id}
              layout
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="glass p-5"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 mb-3">
                <div>
                  <h4 className="font-semibold text-lg">{msg.name}</h4>
                  <div className="flex flex-wrap gap-3 text-sm text-white/50 mt-1">
                    <span className="flex items-center gap-1"><Mail className="w-3 h-3" /> {msg.email}</span>
                    <span className="flex items-center gap-1"><Phone className="w-3 h-3" /> {msg.phone}</span>
                    <span>{new Date(msg.date).toLocaleString()}</span>
                  </div>
                </div>
                <button onClick={() => handleDelete(msg.id)} className="p-2 glass hover:bg-red-500/20 rounded-lg text-red-400 self-start">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <p className="text-white/70 bg-white/5 p-3 rounded-lg">{msg.message}</p>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

// ========== SETTINGS MANAGER ==========
const SettingsManager = () => {
  const [settings, setSettings] = useState({ socialLinks: {}, whatsappNumber: '' });
  const [loading, setLoading] = useState(false);
  const { getAuthHeaders } = useAuth();

  useEffect(() => {
    axios.get(`${API_URL}/api/settings`).then(res => setSettings(res.data));
  }, []);

  const handleSave = async () => {
    setLoading(true);
    const formData = new FormData();
    formData.append('socialLinks', JSON.stringify(settings.socialLinks));
    formData.append('whatsappNumber', settings.whatsappNumber);

    try {
      const res = await axios.put(`${API_URL}/api/settings`, formData, {
        ...getAuthHeaders(),
        headers: { ...getAuthHeaders().headers, 'Content-Type': 'multipart/form-data' }
      });
      setSettings(res.data);
      alert('Settings saved!');
    } catch {
      alert('Save failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <h3 className="text-xl font-semibold">Settings</h3>

      <div className="glass p-6 space-y-6">
        {/* Social Links */}
        <div className="space-y-4">
          <h4 className="font-medium text-white/80">Social Media Links</h4>
          <div className="space-y-3">
            <div className="relative">
              <Instagram className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-pink-400" />
              <input
                placeholder="Instagram URL"
                value={settings.socialLinks?.instagram || ''}
                onChange={e => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, instagram: e.target.value } })}
                className="input-field pl-10"
              />
            </div>
            <div className="relative">
              <Facebook className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-400" />
              <input
                placeholder="Facebook URL"
                value={settings.socialLinks?.facebook || ''}
                onChange={e => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, facebook: e.target.value } })}
                className="input-field pl-10"
              />
            </div>
            <div className="relative">
              <Music2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-white" />
              <input
                placeholder="TikTok URL"
                value={settings.socialLinks?.tiktok || ''}
                onChange={e => setSettings({ ...settings, socialLinks: { ...settings.socialLinks, tiktok: e.target.value } })}
                className="input-field pl-10"
              />
            </div>
          </div>
        </div>

        {/* WhatsApp */}
        <div className="space-y-3">
          <h4 className="font-medium text-white/80">WhatsApp Number</h4>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-green-400" />
            <input
              placeholder="+2348012345678"
              value={settings.whatsappNumber || ''}
              onChange={e => setSettings({ ...settings, whatsappNumber: e.target.value })}
              className="input-field pl-10"
            />
          </div>
        </div>

        <button onClick={handleSave} disabled={loading} className="btn-primary flex items-center gap-2">
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <><Save className="w-5 h-5" /> Save Settings</>}
        </button>
      </div>
    </div>
  );
};

export default Admin;
