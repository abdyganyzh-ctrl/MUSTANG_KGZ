import React, { useState } from 'react';
import { X, Lock, FileText, Plus, Edit, Trash2, CheckCircle, RefreshCw, ShoppingBag, Eye, ExternalLink, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';
import { Product, Order } from '../types';

interface AdminPanelProps {
  lang: Language;
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  onClose: () => void;
}

export default function AdminPanel({
  lang,
  products,
  setProducts,
  orders,
  setOrders,
  onClose
}: AdminPanelProps) {
  const t = TRANSLATIONS[lang];
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  // Active Admin Tab
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');

  // Product Form States
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formPrice, setFormPrice] = useState(0);
  const [formImage, setFormImage] = useState('');
  const [formCategory, setFormCategory] = useState<'electronics' | 'chemistry' | 'insurance'>('electronics');
  const [formCatalogType, setFormCatalogType] = useState<'offline' | 'import'>('offline');
  const [formSpecs, setFormSpecs] = useState('');
  const [formInStock, setFormInStock] = useState(true);

  // Authentication handler
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.toLowerCase() === 'admin' && password === 'admin123') {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError(t.admin_error || 'Неверный логин или пароль!');
    }
  };

  // Open form for adding product
  const handleAddClick = () => {
    setEditingProduct(null);
    setFormName('');
    setFormDesc('');
    setFormPrice(0);
    setFormImage('https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800');
    setFormCategory('electronics');
    setFormCatalogType('offline');
    setFormSpecs('Экран: 9 дюймов, IPS\nЭс тутуму: 2GB RAM + 32GB ROM\nФункциялар: GPS, WiFi, Bluetooth');
    setFormInStock(true);
    setIsFormOpen(true);
  };

  // Open form for editing product
  const handleEditClick = (product: Product) => {
    setEditingProduct(product);
    setFormName(product.name);
    setFormDesc(product.description);
    setFormPrice(product.price);
    setFormImage(product.image);
    setFormCategory(product.category);
    setFormCatalogType(product.catalogType || 'offline');
    setFormSpecs(product.specs.join('\n'));
    setFormInStock(product.inStock);
    setIsFormOpen(true);
  };

  // Save product (Add or Edit)
  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const specsArray = formSpecs.split('\n').map(s => s.trim()).filter(s => s.length > 0);

    if (editingProduct) {
      // Edit existing
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? {
        ...p,
        name: formName,
        description: formDesc,
        price: formPrice,
        image: formImage,
        category: formCategory,
        catalogType: formCatalogType,
        specs: specsArray,
        inStock: formInStock
      } : p));
    } else {
      // Add new
      const newProduct: Product = {
        id: `custom-prod-${Date.now()}`,
        name: formName,
        description: formDesc,
        price: formPrice,
        image: formImage,
        category: formCategory,
        catalogType: formCatalogType,
        specs: specsArray,
        inStock: formInStock
      };
      setProducts(prev => [newProduct, ...prev]);
    }
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  // Delete product
  const handleDeleteProduct = (id: string) => {
    if (confirm('Бул товарды өчүрүүнү каалайсызбы? / Вы действительно хотите удалить этот товар?')) {
      setProducts(prev => prev.filter(p => p.id !== id));
    }
  };

  // Change order status
  const handleChangeOrderStatus = (orderId: string, status: 'new' | 'processing' | 'completed') => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // Delete order
  const handleDeleteOrder = (orderId: string) => {
    if (confirm('Бул заказды өчүрүүнү каалайсызбы? / Вы действительно хотите удалить этот заказ?')) {
      setOrders(prev => prev.filter(o => o.id !== orderId));
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-5xl bg-neutral-900 border border-blue-500/20 rounded-2xl shadow-2xl shadow-blue-500/10 overflow-hidden my-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950">
          <div className="flex items-center space-x-2">
            <Lock className="h-5 w-5 text-blue-500" />
            <h3 className="font-sans font-black text-lg tracking-wider text-white uppercase">
              {t.admin_panel_title || 'Панель администратора'}
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Auth form if not authenticated */}
        {!isAuthenticated ? (
          <div className="p-8 max-w-md mx-auto my-12 bg-neutral-950 border border-neutral-800 rounded-xl">
            <div className="flex flex-col items-center mb-6">
              <div className="p-3 bg-blue-600/10 text-blue-500 rounded-full mb-3">
                <Settings className="h-8 w-8 animate-spin-slow" />
              </div>
              <h4 className="text-xl font-bold text-white mb-1">Mustang Admin Access</h4>
              <p className="text-xs text-neutral-500 text-center">
                Логин: <span className="text-blue-400 font-mono">admin</span> | Пароль: <span className="text-blue-400 font-mono">admin123</span>
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-neutral-400 tracking-wider mb-1">
                  {t.admin_username || 'Логин'}
                </label>
                <input
                  type="text"
                  required
                  value={username}
                  onChange={e => setUsername(e.target.value)}
                  className="w-full px-4 py-2.5 bg-neutral-900 border border-neutral-800 focus:border-blue-500 text-white rounded-xl outline-none text-sm transition-all font-mono"
                  placeholder="admin"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-neutral-400 tracking-wider mb-1">
                  {t.admin_password || 'Пароль'}
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="w-full px-4 py-2.5 bg-neutral-900 border border-neutral-800 focus:border-blue-500 text-white rounded-xl outline-none text-sm transition-all font-mono"
                  placeholder="••••••••"
                />
              </div>

              {loginError && (
                <p className="text-xs text-red-500 font-medium text-center">{loginError}</p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white font-bold text-sm uppercase tracking-wider rounded-xl transition-all shadow-md shadow-blue-500/10"
              >
                {t.admin_login_btn || 'Войти'}
              </button>
            </form>
          </div>
        ) : (
          /* Authenticated Admin Workspace */
          <div className="flex flex-col min-h-[500px]">
            {/* Top Stats and Tabs */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between px-6 py-4 border-b border-neutral-800 bg-neutral-950/50 gap-4">
              {/* Navigation Tabs */}
              <div className="flex bg-neutral-900 p-1 rounded-xl border border-neutral-800 self-start">
                <button
                  onClick={() => setActiveTab('products')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'products'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <ShoppingBag className="h-4 w-4" />
                  <span>{t.admin_products_tab || 'Товары'} ({products.length})</span>
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${
                    activeTab === 'orders'
                      ? 'bg-blue-600 text-white shadow-md shadow-blue-500/10'
                      : 'text-neutral-400 hover:text-white'
                  }`}
                >
                  <FileText className="h-4 w-4" />
                  <span>{t.admin_orders_tab || 'Заказы'} ({orders.length})</span>
                </button>
              </div>

              {/* Add Product Button / Actions */}
              <div className="flex items-center space-x-2">
                {activeTab === 'products' && (
                  <button
                    onClick={handleAddClick}
                    className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                  >
                    <Plus className="h-4 w-4 mr-1.5" />
                    {t.admin_add_product || 'Добавить товар'}
                  </button>
                )}
                <button
                  onClick={() => setIsAuthenticated(false)}
                  className="px-4 py-2 border border-neutral-800 hover:border-red-500/30 hover:bg-red-500/10 text-neutral-400 hover:text-red-500 text-xs font-bold uppercase tracking-wider rounded-xl transition-all"
                >
                  {t.admin_logout_btn || 'Выйти'}
                </button>
              </div>
            </div>

            {/* Main Workspace Content Area */}
            <div className="p-6 flex-1 max-h-[50vh] overflow-y-auto">
              <AnimatePresence mode="wait">
                {activeTab === 'products' ? (
                  /* Products management view */
                  <motion.div
                    key="products-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    <div className="overflow-x-auto rounded-xl border border-neutral-800">
                      <table className="w-full text-left border-collapse bg-neutral-950/40">
                        <thead>
                          <tr className="border-b border-neutral-800 bg-neutral-950 text-[10px] uppercase tracking-wider text-neutral-400 font-semibold font-mono">
                            <th className="py-3.5 px-4">Сүрөт / Фото</th>
                            <th className="py-3.5 px-4">Аты / Название</th>
                            <th className="py-3.5 px-4">Бөлүм / Категория</th>
                            <th className="py-3.5 px-4">Түрү / Каталог</th>
                            <th className="py-3.5 px-4">Баасы / Цена</th>
                            <th className="py-3.5 px-4">Абал / Статус</th>
                            <th className="py-3.5 px-4 text-right">Аракет / Действие</th>
                          </tr>
                        </thead>
                      </table>
                      <div className="max-h-[350px] overflow-y-auto">
                        <table className="w-full text-left border-collapse bg-neutral-950/40">
                          <tbody>
                            {products.map(product => (
                              <tr key={product.id} className="border-b border-neutral-800/60 hover:bg-neutral-800/30 transition-colors text-sm text-neutral-200">
                                <td className="py-3 px-4 w-16">
                                  <img
                                    src={product.image}
                                    alt={product.name}
                                    className="h-10 w-10 object-cover rounded-lg border border-neutral-800"
                                    referrerPolicy="no-referrer"
                                  />
                                </td>
                                <td className="py-3 px-4 font-bold max-w-[200px] truncate">
                                  {product.name}
                                </td>
                                <td className="py-3 px-4 text-xs font-mono text-neutral-400">
                                  {product.category === 'electronics' ? 'Электроника' : product.category === 'chemistry' ? 'Автохимия' : 'Камсыздандыруу'}
                                </td>
                                <td className="py-3 px-4 text-xs">
                                  <span className={`px-2 py-0.5 rounded-full font-semibold font-sans ${
                                    product.catalogType === 'import'
                                      ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                  }`}>
                                    {product.catalogType === 'import' ? 'Импорт (Заказ)' : 'Офлайн дүкөн'}
                                  </span>
                                </td>
                                <td className="py-3 px-4 font-mono font-bold text-blue-400 text-xs">
                                  {product.price.toLocaleString()} сом
                                </td>
                                <td className="py-3 px-4 text-xs">
                                  <span className={`px-2 py-0.5 rounded-full ${
                                    product.inStock
                                      ? 'bg-green-500/10 text-green-400'
                                      : 'bg-yellow-500/10 text-yellow-400'
                                  }`}>
                                    {product.inStock ? 'Бар' : 'Жок'}
                                  </span>
                                </td>
                                <td className="py-3 px-4 text-right">
                                  <div className="inline-flex space-x-1">
                                    <button
                                      onClick={() => handleEditClick(product)}
                                      className="p-1.5 bg-neutral-800 hover:bg-neutral-700 text-blue-400 rounded-lg transition-colors"
                                      title="Редактировать"
                                    >
                                      <Edit className="h-4 w-4" />
                                    </button>
                                    <button
                                      onClick={() => handleDeleteProduct(product.id)}
                                      className="p-1.5 bg-neutral-800 hover:bg-neutral-700 text-red-400 rounded-lg transition-colors"
                                      title="Удалить"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  /* Orders management view */
                  <motion.div
                    key="orders-view"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-4"
                  >
                    {orders.length === 0 ? (
                      <div className="text-center py-12 bg-neutral-950/40 border border-neutral-800 rounded-xl">
                        <ShoppingBag className="h-12 w-12 text-neutral-600 mx-auto mb-3" />
                        <h4 className="font-bold text-white mb-1">Заказдар жок</h4>
                        <p className="text-xs text-neutral-500">
                          Сайттан кардарлар заказ бергенде, алар ушул жерде пайда болот.
                        </p>
                      </div>
                    ) : (
                      <div className="overflow-x-auto rounded-xl border border-neutral-800">
                        <table className="w-full text-left border-collapse bg-neutral-950/40">
                          <thead>
                            <tr className="border-b border-neutral-800 bg-neutral-950 text-[10px] uppercase tracking-wider text-neutral-400 font-semibold font-mono">
                              <th className="py-3.5 px-4">Кардар / Клиент</th>
                              <th className="py-3.5 px-4">Телефон</th>
                              <th className="py-3.5 px-4">Товар</th>
                              <th className="py-3.5 px-4">Каталог</th>
                              <th className="py-3.5 px-4">Баасы / Цена</th>
                              <th className="py-3.5 px-4">Статус</th>
                              <th className="py-3.5 px-4 text-right">Аракеттер / Действия</th>
                            </tr>
                          </thead>
                          <tbody>
                            {orders.map(order => (
                              <tr key={order.id} className="border-b border-neutral-800/60 hover:bg-neutral-800/30 transition-colors text-sm text-neutral-200">
                                <td className="py-4 px-4 font-bold">
                                  {order.customerName}
                                </td>
                                <td className="py-4 px-4 font-mono text-neutral-300">
                                  <a
                                    href={`https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="hover:text-green-400 underline decoration-green-500/40 inline-flex items-center space-x-1"
                                  >
                                    <span>{order.customerPhone}</span>
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                </td>
                                <td className="py-4 px-4 font-medium max-w-[180px] truncate" title={order.productName}>
                                  {order.productName}
                                </td>
                                <td className="py-4 px-4 text-xs">
                                  <span className={`px-2 py-0.5 rounded-full font-semibold ${
                                    order.catalogType === 'import'
                                      ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20'
                                      : 'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                  }`}>
                                    {order.catalogType === 'import' ? 'Заказга (Импорт)' : 'Дүкөндө бар'}
                                  </span>
                                </td>
                                <td className="py-4 px-4 font-mono font-black text-blue-400 text-xs">
                                  {order.productPrice.toLocaleString()} сом
                                </td>
                                <td className="py-4 px-4">
                                  <select
                                    value={order.status}
                                    onChange={e => handleChangeOrderStatus(order.id, e.target.value as any)}
                                    className={`px-2 py-1 rounded-lg text-xs font-bold uppercase outline-none border transition-all ${
                                      order.status === 'new'
                                        ? 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                                        : order.status === 'processing'
                                        ? 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30'
                                        : 'bg-green-500/10 text-green-400 border-green-500/30'
                                    }`}
                                  >
                                    <option value="new" className="bg-neutral-900 text-white">Жаңы / Новый</option>
                                    <option value="processing" className="bg-neutral-900 text-white">Иштетилуудо / В работе</option>
                                    <option value="completed" className="bg-neutral-900 text-white">Бүттү / Завершен</option>
                                  </select>
                                </td>
                                <td className="py-4 px-4 text-right">
                                  <div className="inline-flex space-x-1">
                                    <a
                                      href={`https://wa.me/${order.customerPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Саламатсызбы, ${order.customerName}! Сиздин Mustang_kgz унаа дүкөнүнө берген заказыңыз боюнча жазып жатам. Сиз тандаган товар: ${order.productName}`)}`}
                                      target="_blank"
                                      rel="noreferrer"
                                      className="p-1.5 bg-neutral-800 hover:bg-green-500/10 hover:text-green-400 text-neutral-400 rounded-lg transition-colors"
                                      title="WhatsApp аркылуу байланышуу"
                                    >
                                      <ExternalLink className="h-4 w-4" />
                                    </a>
                                    <button
                                      onClick={() => handleDeleteOrder(order.id)}
                                      className="p-1.5 bg-neutral-800 hover:bg-neutral-700 text-red-400 rounded-lg transition-colors"
                                      title="Удалить"
                                    >
                                      <Trash2 className="h-4 w-4" />
                                    </button>
                                  </div>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}

        {/* Floating Product Add/Edit Form Overlay */}
        <AnimatePresence>
          {isFormOpen && (
            <div className="absolute inset-0 z-50 bg-neutral-950/95 overflow-y-auto p-6 flex flex-col justify-start">
              <div className="max-w-2xl mx-auto w-full my-4 bg-neutral-900 border border-blue-500/20 rounded-2xl p-6 shadow-2xl">
                <div className="flex items-center justify-between pb-4 border-b border-neutral-800 mb-6">
                  <h4 className="font-sans font-black text-lg text-white uppercase flex items-center space-x-2">
                    <Plus className="h-5 w-5 text-blue-500" />
                    <span>{editingProduct ? t.admin_edit_product : t.admin_add_product}</span>
                  </h4>
                  <button
                    onClick={() => setIsFormOpen(false)}
                    className="p-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white rounded-lg"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <form onSubmit={handleSaveProduct} className="space-y-4 text-sm text-neutral-300">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Товардын аты / Название:</label>
                      <input
                        type="text"
                        required
                        value={formName}
                        onChange={e => setFormName(e.target.value)}
                        className="w-full px-4 py-2 bg-neutral-950 border border-neutral-800 focus:border-blue-500 rounded-xl outline-none text-white"
                        placeholder="Android Monitor Mustang CC"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Баасы (сом) / Цена (сом):</label>
                      <input
                        type="number"
                        required
                        value={formPrice}
                        onChange={e => setFormPrice(Number(e.target.value))}
                        className="w-full px-4 py-2 bg-neutral-950 border border-neutral-800 focus:border-blue-500 rounded-xl outline-none text-white font-mono"
                        placeholder="12500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Мүнөздөмөсү / Описание:</label>
                    <textarea
                      required
                      value={formDesc}
                      onChange={e => setFormDesc(e.target.value)}
                      rows={3}
                      className="w-full px-4 py-2 bg-neutral-950 border border-neutral-800 focus:border-blue-500 rounded-xl outline-none text-white leading-relaxed"
                      placeholder="Акыркы үлгүдөгү премиум класс монитору..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Категория / Бөлүм:</label>
                      <select
                        value={formCategory}
                        onChange={e => setFormCategory(e.target.value as any)}
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 focus:border-blue-500 rounded-xl outline-none text-white font-medium"
                      >
                        <option value="electronics">Электроника / Мониторлор</option>
                        <option value="chemistry">Автохимия / Чехолдор</option>
                        <option value="insurance">Камсыздандыруу / Страхование</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Каталогдун Түрү:</label>
                      <select
                        value={formCatalogType}
                        onChange={e => setFormCatalogType(e.target.value as any)}
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 focus:border-blue-500 rounded-xl outline-none text-white font-medium"
                      >
                        <option value="offline">Офлайн дүкөндө бар (В наличии)</option>
                        <option value="import">Чет өлкөдөн заказга (Импорт)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Кампада барбы (Статус):</label>
                      <select
                        value={formInStock ? 'true' : 'false'}
                        onChange={e => setFormInStock(e.target.value === 'true')}
                        className="w-full px-3 py-2 bg-neutral-950 border border-neutral-800 focus:border-blue-500 rounded-xl outline-none text-white font-medium"
                      >
                        <option value="true">Бар (В наличии)</option>
                        <option value="false">Жок (Под заказ)</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Сүрөт URL / Изображение URL:</label>
                    <input
                      type="text"
                      required
                      value={formImage}
                      onChange={e => setFormImage(e.target.value)}
                      className="w-full px-4 py-2 bg-neutral-950 border border-neutral-800 focus:border-blue-500 rounded-xl outline-none text-white font-mono"
                      placeholder="https://images.unsplash.com/..."
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-neutral-400 uppercase mb-1">Техникалык Мүнөздөмөсү (Ар бир сапта бирден жазыңыз):</label>
                    <textarea
                      value={formSpecs}
                      onChange={e => setFormSpecs(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-2 bg-neutral-950 border border-neutral-800 focus:border-blue-500 rounded-xl outline-none text-white font-mono leading-relaxed text-xs"
                      placeholder="Экран: 9 жана 10 дюйм, IPS&#10;Эс тутуму: 4GB RAM + 64GB ROM&#10;Операциялык система: Android 13"
                    />
                  </div>

                  <div className="flex justify-end space-x-2 pt-4">
                    <button
                      type="button"
                      onClick={() => setIsFormOpen(false)}
                      className="px-5 py-2.5 bg-neutral-800 hover:bg-neutral-750 text-white rounded-xl font-bold uppercase text-xs tracking-wider"
                    >
                      {t.close_btn}
                    </button>
                    <button
                      type="submit"
                      className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold uppercase text-xs tracking-wider shadow-lg shadow-blue-500/10"
                    >
                      {t.admin_save || 'Сохранить'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
