import React, { useState } from 'react';

export const VendorAddProduct: React.FC = () => {
  const [product, setProduct] = useState({
    name: '',
    price: 0,
    category: 'Home Decor',
    description: '',
    location: '',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500&q=80' // Default preview image
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setProduct(prev => ({
      ...prev,
      [name]: name === 'price' ? parseFloat(value) || 0 : value
    }));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background font-body-md">
      <main className="max-w-[800px] mx-auto px-6 pt-24 pb-20">
        {/* Page Header */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="font-h1 text-4xl text-on-surface mb-2 font-bold tracking-tight">Add New Product</h1>
          <p className="text-on-surface-variant text-lg">Create a new listing to showcase your items to thousands of shoppers.</p>
        </div>

        <div className="grid grid-cols-1 gap-10">
          {/* Main Form Card */}
          <section className="bg-surface-container-lowest rounded-[2rem] p-8 shadow-[0_20px_50px_-12px_rgba(0,88,188,0.05)] border border-outline-variant/10">
            <form className="space-y-6">
              {/* Product Name */}
              <div className="space-y-2">
                <label className="font-label-sm text-on-surface-variant ml-4 text-xs font-semibold uppercase tracking-wider">Product Name</label>
                <input 
                  name="name"
                  value={product.name}
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-full bg-surface-container-low border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary outline-none transition-all placeholder:text-outline/50" 
                  placeholder="e.g. Minimalist Ceramic Vase" 
                  type="text"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Price */}
                <div className="space-y-2">
                  <label className="font-label-sm text-on-surface-variant ml-4 text-xs font-semibold uppercase tracking-wider">Price (USD)</label>
                  <div className="relative">
                    <span className="absolute left-6 top-1/2 -translate-y-1/2 text-on-surface-variant">$</span>
                    <input 
                      name="price"
                      value={product.price || ''}
                      onChange={handleChange}
                      className="w-full pl-10 pr-6 py-4 rounded-full bg-surface-container-low border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary outline-none transition-all" 
                      placeholder="0.00" 
                      type="number"
                    />
                  </div>
                </div>
                {/* Category */}
                <div className="space-y-2">
                  <label className="font-label-sm text-on-surface-variant ml-4 text-xs font-semibold uppercase tracking-wider">Category</label>
                  <select 
                    name="category"
                    value={product.category}
                    onChange={handleChange}
                    className="w-full px-6 py-4 rounded-full bg-surface-container-low border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary outline-none transition-all appearance-none cursor-pointer"
                  >
                    <option>Home Decor</option>
                    <option>Electronics</option>
                    <option>Apparel</option>
                    <option>Gourmet</option>
                  </select>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <label className="font-label-sm text-on-surface-variant ml-4 text-xs font-semibold uppercase tracking-wider">Description</label>
                <textarea 
                  name="description"
                  value={product.description}
                  onChange={handleChange}
                  className="w-full px-6 py-4 rounded-[1.5rem] bg-surface-container-low border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary outline-none transition-all resize-none min-h-[120px]" 
                  placeholder="Tell shoppers about the unique features and craftsmanship of your product..."
                ></textarea>
              </div>

              {/* Location */}
              <div className="space-y-2">
                <label className="font-label-sm text-on-surface-variant ml-4 text-xs font-semibold uppercase tracking-wider">Shipping Origin</label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-6 top-1/2 -translate-y-1/2 text-outline/60">location_on</span>
                  <input 
                    name="location"
                    value={product.location}
                    onChange={handleChange}
                    className="w-full pl-14 pr-6 py-4 rounded-full bg-surface-container-low border-none ring-1 ring-outline-variant/20 focus:ring-2 focus:ring-primary outline-none transition-all" 
                    placeholder="San Francisco, CA" 
                    type="text"
                  />
                </div>
              </div>

              {/* Image Upload Area */}
              <div className="space-y-2">
                <label className="font-label-sm text-on-surface-variant ml-4 text-xs font-semibold uppercase tracking-wider">Product Media</label>
                <div className="w-full h-64 border-2 border-dashed border-outline-variant/30 rounded-[1.5rem] flex flex-col items-center justify-center gap-4 bg-surface-container-low cursor-pointer hover:bg-surface-container-high transition-all group">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-[32px]">cloud_upload</span>
                  </div>
                  <div className="text-center">
                    <p className="text-lg font-bold text-on-surface">Drag & drop or click to upload</p>
                    <p className="text-on-surface-variant text-sm mt-1">High-resolution PNG or JPG preferred (Max 10MB)</p>
                  </div>
                </div>
              </div>
            </form>
          </section>

          {/* Live Preview Section */}
          <section className="mt-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-h2 text-2xl font-bold text-on-surface">Live Preview</h2>
              <span className="px-4 py-1.5 bg-primary/5 text-primary text-xs font-bold rounded-full">Real-time sync</span>
            </div>
            
            <div className="flex justify-center md:justify-start">
              {/* Preview Card */}
              <div className="w-full max-w-[340px] bg-surface-container-lowest rounded-[1.5rem] overflow-hidden shadow-[0px_20px_40px_rgba(0,88,188,0.06)] transition-all hover:scale-[1.02] duration-500 border border-outline-variant/10">
                <div className="aspect-square bg-surface-container-low relative overflow-hidden">
                  <img 
                    src={product.image} 
                    alt="Preview Product" 
                    className="w-full h-full object-cover transition-transform duration-700" 
                  />
                  <div className="absolute top-4 right-4 bg-white/80 backdrop-blur-md w-10 h-10 rounded-full flex items-center justify-center shadow-sm">
                    <span className="material-symbols-outlined text-primary">favorite</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2 gap-4">
                    <h3 className="font-h2 text-xl font-bold text-on-surface truncate flex-grow">
                      {product.name || 'Product Title'}
                    </h3>
                    <span className="font-h2 text-xl text-primary font-bold">
                      ${product.price ? product.price.toFixed(2) : '0.00'}
                    </span>
                  </div>
                  <p className="text-on-surface-variant text-sm line-clamp-2 mb-4 min-h-[40px]">
                    {product.description || 'Enter your product description to see how it appears to customers in the marketplace.'}
                  </p>
                  <div className="flex items-center gap-2 text-outline-variant text-xs font-semibold">
                    <span className="material-symbols-outlined text-sm">location_on</span>
                    <span>Shipping from {product.location || 'Your Location'}</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Action Button */}
          <div className="py-10 text-center md:text-left">
            <button className="w-full md:w-auto md:min-w-[280px] px-10 py-5 rounded-full bg-gradient-to-r from-primary to-secondary text-on-primary font-h2 text-lg font-bold shadow-xl hover:shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-4 group">
              <span>Publish Product</span>
              <span className="material-symbols-outlined group-hover:translate-x-1 transition-transform">send</span>
            </button>
            <p className="text-on-surface-variant text-xs mt-4">By publishing, you agree to the AskBuy Vendor Marketplace Terms.</p>
          </div>
        </div>
      </main>

      {/* Simplified Footer */}
      <footer className="w-full py-10 mt-10 bg-surface-container-low border-t border-outline-variant/10">
        <div className="flex flex-col md:flex-row justify-between items-center px-6 max-w-[1200px] mx-auto gap-6">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-xs font-bold text-primary tracking-widest uppercase">AskBuy Vendor</span>
            <p className="text-on-surface-variant text-sm">© 2026 AskBuy Vendor Portal. All rights reserved.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Terms</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Privacy</a>
            <a href="#" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Support</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
