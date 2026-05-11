import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockProducts as initialMockProducts } from '../data/mockProducts';
import type { Product } from '../data/mockProducts';

const CATEGORIES = ['Electronics', 'Shoes', 'Fashion', 'Laptops', 'Earbuds', 'Phones'];

export const VendorDashboard: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [productForm, setProductForm] = useState({
    name: '',
    price: '',
    category: 'Electronics',
    description: '',
    image: ''
  });

  const navigate = useNavigate();

  // Auth Guard & Persistence
  useEffect(() => {
    const token = localStorage.getItem('askbuy_vendor_token');
    if (!token) navigate('/vendor/auth');

    const saved = localStorage.getItem('askbuy_vendor_products');
    setProducts(saved ? JSON.parse(saved) : initialMockProducts);
  }, [navigate]);

  useEffect(() => {
    if (products.length > 0) {
      localStorage.setItem('askbuy_vendor_products', JSON.stringify(products));
    }
  }, [products]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProductForm(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const result = reader.result as string;
        setImagePreview(result);
        setProductForm(prev => ({ ...prev, image: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (editingId) {
      setProducts(prev => prev.map(p => p.id === editingId ? {
        ...p,
        name: productForm.name,
        price: parseFloat(productForm.price) || 0,
        category: productForm.category,
        description: productForm.description,
        image: productForm.image || p.image
      } : p));
      setEditingId(null);
    } else {
      const newProduct: Product = {
        id: Date.now(),
        name: productForm.name,
        price: parseFloat(productForm.price) || 0,
        category: productForm.category,
        description: productForm.description,
        image: productForm.image || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80'
      };
      setProducts(prev => [newProduct, ...prev]);
    }
    
    setIsAdding(false);
    setProductForm({ name: '', price: '', category: 'Electronics', description: '', image: '' });
    setImagePreview(null);
  };

  const startEdit = (product: Product) => {
    setProductForm({
      name: product.name,
      price: product.price.toString(),
      category: product.category,
      description: product.description,
      image: product.image
    });
    setImagePreview(product.image);
    setEditingId(product.id);
    setIsAdding(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const deleteProduct = (id: number) => {
    if (window.confirm('Are you sure you want to remove this product?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  const stats = [
    { 
      label: 'Total Products', 
      value: products.length, 
      icon: 'inventory', 
      gradient: 'from-blue-600/10 via-indigo-600/5 to-purple-600/10',
      iconBg: 'bg-blue-600/10 text-blue-700',
      link: '/vendor/history/products'
    },
    { 
      label: 'Total Sales', 
      value: (products.length * 42).toLocaleString(), 
      icon: 'shopping_bag',
      gradient: 'from-fuchsia-600/10 via-pink-600/5 to-rose-600/10',
      iconBg: 'bg-pink-600/10 text-pink-700',
      link: '/vendor/history/sales'
    },
    { 
      label: 'Revenue', 
      value: `$${(products.length * 1250).toLocaleString()}`, 
      icon: 'payments',
      gradient: 'from-emerald-600/10 via-teal-600/5 to-cyan-600/10',
      iconBg: 'bg-emerald-600/10 text-emerald-700',
      link: '/vendor/history/revenue'
    },
    { 
      label: 'Active Customers', 
      value: (products.length * 15).toLocaleString(), 
      icon: 'groups', 
      gradient: 'from-amber-600/10 via-orange-600/5 to-yellow-600/10',
      iconBg: 'bg-amber-600/10 text-amber-700',
      link: '/vendor/history/customers'
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selections:bg-blue-100">
      
      {/* 📱 TOP BAR */}
      <header className="sticky top-0 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200/60 px-6 py-4 flex items-center justify-between">
        <div 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <span className="material-symbols-outlined text-blue-600 font-bold text-2xl group-hover:scale-110 transition-transform">storefront</span>
          <h1 className="font-bold text-lg tracking-tight group-hover:text-blue-600 transition-colors">AskBuy Vendor</h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 overflow-hidden shadow-inner">
          <img 
            src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" 
            alt="Profile" 
            className="w-full h-full object-cover"
          />
        </div>
      </header>

      <div className="flex flex-col lg:flex-row">
        
        {/* 💻 DESKTOP SIDEBAR (Visible only on lg) */}
        <aside className="hidden lg:flex w-72 h-[calc(100vh-73px)] sticky top-[73px] border-r border-slate-200 bg-white flex-col p-6 gap-2">
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-3 w-full p-4 rounded-xl bg-blue-50 text-blue-700 font-semibold shadow-sm text-left"
          >
            <span className="material-symbols-outlined">dashboard</span> Dashboard
          </button>
          <button 
            onClick={() => document.getElementById('inventory-section')?.scrollIntoView({ behavior: 'smooth' })}
            className="flex items-center gap-3 w-full p-4 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors font-medium text-left"
          >
            <span className="material-symbols-outlined">inventory_2</span> Products
          </button>
          <button 
            onClick={() => navigate('/')}
            className="flex items-center gap-3 w-full p-4 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors font-medium text-left"
          >
            <span className="material-symbols-outlined">home</span> Go to Storefront
          </button>
          <button className="flex items-center gap-3 w-full p-4 rounded-xl text-slate-500 hover:bg-slate-50 transition-colors font-medium mt-auto text-left">
            <span className="material-symbols-outlined">settings</span> Settings
          </button>
        </aside>

        {/* 🏠 MAIN CONTENT */}
        <main className="flex-1 p-6 md:p-10 max-w-6xl mx-auto w-full space-y-12 animate-slide-up">
          
          {/* QUICK STATS (Business Card Glassmorphism Style) */}
          <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
            {stats.map((stat, i) => (
              <div 
                key={i} 
                onClick={() => navigate(stat.link)}
                className={`relative overflow-hidden p-5 md:p-8 rounded-[1.5rem] md:rounded-[2rem] backdrop-blur-2xl border border-white/60 shadow-[0_8px_32px_rgba(0,0,0,0.04)] bg-gradient-to-br ${stat.gradient} flex flex-col justify-between aspect-[1.4/1] group hover:shadow-xl transition-all duration-500 hover:-translate-y-2 cursor-pointer active:scale-95 animate-scale-in`}
                style={{ animationDelay: `${i * 100}ms` }}
              >
                {/* Glossy highlight effect */}
                <div className="absolute -top-24 -right-24 w-48 h-48 bg-white/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000"></div>
                
                <div className="flex items-center justify-between relative z-10">
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.iconBg} shadow-sm backdrop-blur-md`}>
                    <span className="material-symbols-outlined font-bold">{stat.icon}</span>
                  </div>
                  <span className="material-symbols-outlined text-slate-300 text-base group-hover:text-slate-500 transition-colors">arrow_forward</span>
                </div>

                <div className="relative z-10">
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.15em] mb-1 opacity-70">{stat.label}</p>
                  <p className="text-4xl font-black tracking-tighter text-slate-900 leading-none">{stat.value}</p>
                </div>
              </div>
            ))}
          </section>

          {/* ANALYTICS PREVIEW (New Premium Section) */}
          <section className="bg-white rounded-[2.5rem] p-8 md:p-10 border border-slate-200/60 shadow-sm relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
              <span className="material-symbols-outlined text-[120px]">monitoring</span>
            </div>
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10 relative z-10">
              <div>
                <h2 className="text-2xl font-black tracking-tighter text-slate-900">Revenue Insights</h2>
                <p className="text-slate-500 text-sm font-medium">Daily performance metrics for your store</p>
              </div>
              <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-2xl border border-slate-100">
                {['Day', 'Week', 'Month'].map(t => (
                  <button key={t} className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${t === 'Week' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-7 gap-2 md:gap-4 items-end h-48 relative z-10">
              {[65, 45, 75, 55, 90, 70, 85].map((h, i) => (
                <div key={i} className="flex flex-col items-center gap-3 group/bar">
                  <div 
                    className="w-full bg-blue-600/10 rounded-full relative overflow-hidden transition-all duration-700 hover:bg-blue-600/20 h-0 animate-fade-in"
                    style={{ height: `${h}%`, animationDelay: `${500 + (i * 100)}ms`, opacity: 0 }}
                  >
                    <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-blue-600 to-indigo-500 rounded-full transition-all duration-1000 delay-300" style={{ height: '100%' }}></div>
                    <div className="absolute top-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white/40 rounded-full blur-[1px]"></div>
                  </div>
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-tighter">Day {i+1}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-8 border-t border-slate-100 flex flex-wrap gap-8 relative z-10">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-blue-600"></div>
                <p className="text-sm font-bold text-slate-700">Gross Sales <span className="text-slate-400 ml-1">+$4.2k</span></p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                <p className="text-sm font-bold text-slate-700">Conversions <span className="text-slate-400 ml-1">+12%</span></p>
              </div>
            </div>
          </section>

          {/* PRIMARY ACTION */}
          <section>
            {!isAdding ? (
              <button 
                onClick={() => setIsAdding(true)}
                className="w-full py-5 rounded-full bg-blue-600 text-white font-bold text-lg shadow-lg shadow-blue-600/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-3"
              >
                <span className="material-symbols-outlined">add</span> Add Product
              </button>
            ) : (
              <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100 animate-in zoom-in-95 duration-500">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="text-2xl font-bold tracking-tight">{editingId ? 'Edit Product' : 'New Product Details'}</h2>
                  <button onClick={() => { setIsAdding(false); setEditingId(null); }} className="text-slate-400 hover:text-slate-600">
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Product Name</label>
                    <input 
                      required name="name" value={productForm.name} onChange={handleInputChange}
                      className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all placeholder:text-slate-400" 
                      placeholder="e.g. Wireless Noise-Cancelling Headphones"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">Price ($)</label>
                      <input 
                        required type="number" name="price" value={productForm.price} onChange={handleInputChange}
                        className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all" 
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-semibold text-slate-700 ml-1">Category</label>
                      <select 
                        name="category" value={productForm.category} onChange={handleInputChange}
                        className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all appearance-none cursor-pointer"
                      >
                        {CATEGORIES.map(c => <option key={c} value={c}>{c}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Description</label>
                    <textarea 
                      required name="description" value={productForm.description} onChange={handleInputChange}
                      rows={3}
                      className="w-full p-4 rounded-xl bg-slate-50 border border-slate-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all resize-none" 
                      placeholder="Tell us about your product..."
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Product Media</label>
                    <div className="relative group">
                      <input type="file" accept="image/*" onChange={handleImageChange} className="absolute inset-0 w-full h-full opacity-0 z-10 cursor-pointer" />
                      <div className={`h-48 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all ${imagePreview ? 'border-blue-500 bg-blue-50' : 'border-slate-300 bg-slate-50 group-hover:border-blue-400 group-hover:bg-slate-100'}`}>
                        {imagePreview ? (
                          <img src={imagePreview} alt="Preview" className="h-full w-full object-contain p-2 rounded-2xl" />
                        ) : (
                          <>
                            <span className="material-symbols-outlined text-4xl text-slate-400 group-hover:text-blue-500 transition-colors">cloud_upload</span>
                            <p className="text-sm font-medium text-slate-500">Tap to upload image</p>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  <button type="submit" className="w-full py-5 rounded-2xl bg-slate-900 text-white font-bold text-lg hover:bg-slate-800 active:scale-[0.98] transition-all shadow-xl">
                    {editingId ? 'Update Product' : 'Publish Product'}
                  </button>
                </form>
              </div>
            )}
          </section>

          {/* PRODUCT LIST */}
          <section id="inventory-section" className="space-y-6">
            <div className="flex items-end justify-between">
              <div>
                <h2 className="text-2xl font-bold tracking-tight">Active Inventory</h2>
                <p className="text-slate-500 text-sm">Managing {products.length} items</p>
              </div>
            </div>

            {/* Mobile/Tablet Card Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:hidden">
              {products.map((p, i) => (
                <div 
                  key={p.id} 
                  className="bg-white p-5 rounded-[2rem] border border-slate-100 flex flex-col gap-5 hover:shadow-xl hover:shadow-blue-900/5 transition-all group animate-slide-up"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <div className="flex gap-4">
                    <div className="w-20 h-20 rounded-2xl bg-slate-100 overflow-hidden flex-shrink-0 border border-slate-100">
                      <img src={p.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt="" />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-center py-1">
                      <h3 className="font-black text-slate-900 truncate leading-tight">{p.name}</h3>
                      <p className="text-slate-400 text-xs font-bold uppercase tracking-widest mt-1">{p.category}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Price</span>
                      <p className="text-blue-600 font-black text-lg tracking-tighter">${p.price.toFixed(2)}</p>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => startEdit(p)} className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-blue-50 hover:text-blue-600 transition-all">
                        <span className="material-symbols-outlined text-lg">edit</span>
                      </button>
                      <button onClick={() => deleteProduct(p.id)} className="w-10 h-10 rounded-xl bg-slate-50 text-slate-400 flex items-center justify-center hover:bg-red-50 hover:text-red-600 transition-all">
                        <span className="material-symbols-outlined text-lg">delete</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop Table View */}
            <div className="hidden lg:block bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
              <table className="w-full text-left border-collapse">
                <thead className="bg-slate-50 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Product</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Price</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                    <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-4">
                          <div className="w-12 h-12 rounded-lg overflow-hidden border border-slate-100">
                            <img src={p.image} className="w-full h-full object-cover" alt="" />
                          </div>
                          <span className="font-semibold text-slate-900">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-slate-500 font-medium">{p.category}</td>
                      <td className="px-6 py-4 font-bold text-slate-900">${p.price.toFixed(2)}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 rounded-full bg-green-50 text-green-600 text-[10px] font-black uppercase tracking-wider">Active</span>
                      </td>
                      <td className="px-6 py-4 text-right space-x-2">
                        <button onClick={() => startEdit(p)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><span className="material-symbols-outlined">edit</span></button>
                        <button onClick={() => deleteProduct(p.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors"><span className="material-symbols-outlined">delete</span></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

        </main>
      </div>
    </div>
  );
};


