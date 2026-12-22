import React, { useState } from 'react';
import { Layers, X, Minus, Plus, Edit3, Trash2, Truck, Package } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES } from '../data/catalog';

export default function AdminStudioModal() {
  const {
    theme,
    isAdmin,
    adminStudioOpen,
    setAdminStudioOpen,
    editingProduct,
    setEditingProduct,
    adminForm,
    setAdminForm,
    handleSaveAdminProduct,
    products,
    handleQuickStockAdjust,
    handleEditProductClick,
    handleDeleteProduct,
    adminOrders,
    ORDER_STATUS_STAGES,
    handleUpdateOrderStatus,
    handleAdvanceOrderStatus
  } = useStore();

  const [activeTab, setActiveTab] = useState('catalog');

  if (!adminStudioOpen || !isAdmin) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        onClick={() => setAdminStudioOpen(false)}
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
      />
      <div
        className={`relative z-10 w-full max-w-6xl ${theme.panelSurface} rounded-3xl overflow-hidden max-h-[92vh] flex flex-col`}
      >
        <div
          className={`p-6 border-b ${
            theme.isDark ? 'border-white/10' : 'border-slate-900/10'
          } flex flex-wrap items-center justify-between gap-4`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-10 h-10 rounded-xl ${theme.accentSoft} flex items-center justify-center`}
            >
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h3
                className={`font-display text-xl font-bold ${theme.textPrimary}`}
              >
                Krishna ElectroHub Admin Console
              </h3>
              <p className={`text-xs ${theme.textMuted}`}>
                Manage product inventory, stock levels, and customer delivery status
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className={`flex items-center p-1 rounded-xl ${theme.subSurface} gap-1`}>
              <button
                type="button"
                onClick={() => setActiveTab('catalog')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                  activeTab === 'catalog'
                    ? theme.accentBg
                    : `${theme.textSecondary} hover:opacity-85`
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Catalog ({products.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition ${
                  activeTab === 'orders'
                    ? theme.accentBg
                    : `${theme.textSecondary} hover:opacity-85`
                }`}
              >
                <Truck className="w-3.5 h-3.5" />
                <span>Orders &amp; Delivery ({adminOrders.length})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setAdminStudioOpen(false)}
              className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {activeTab === 'orders' ? (
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {adminOrders.length === 0 ? (
              <div className="py-16 text-center space-y-2">
                <Package className={`w-10 h-10 ${theme.textMuted} mx-auto`} />
                <h4 className={`font-display text-lg font-bold ${theme.textPrimary}`}>
                  No customer orders yet
                </h4>
                <p className={`text-xs ${theme.textMuted}`}>
                  Orders placed by customers will appear here for delivery updates.
                </p>
              </div>
            ) : (
              adminOrders.map((ord) => {
                const currentStep = Number(ord.statusStep ?? 1);
                return (
                  <div
                    key={ord.id}
                    className={`${theme.subSurface} p-4 rounded-2xl space-y-3`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`font-mono text-sm font-bold ${theme.accentText}`}>
                            {ord.orderNumber}
                          </span>
                          <span className={`text-xs font-bold ${theme.textPrimary}`}>
                            ${Number(ord.total).toFixed(2)}
                          </span>
                        </div>
                        <div className={`text-xs ${theme.textMuted} mt-0.5`}>
                          Customer: {ord.customerName || 'Guest'} • {ord.customerEmail || 'N/A'}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          value={currentStep}
                          onChange={(e) =>
                            handleUpdateOrderStatus(ord, Number(e.target.value))
                          }
                          className={`${theme.inputSurface} rounded-xl px-3 py-2 text-xs font-semibold outline-none`}
                        >
                          {ORDER_STATUS_STAGES.map((stage, idx) => (
                            <option key={stage} value={idx}>
                              {stage}
                            </option>
                          ))}
                        </select>

                        {currentStep < ORDER_STATUS_STAGES.length - 1 && (
                          <button
                            type="button"
                            onClick={() => handleAdvanceOrderStatus(ord)}
                            className={`px-3 py-2 rounded-xl ${theme.accentBg} text-xs font-bold`}
                          >
                            Advance Stage
                          </button>
                        )}
                      </div>
                    </div>

                    <div className={`text-xs ${theme.textSecondary} flex flex-wrap gap-x-4 gap-y-1 pt-2 border-t border-current/10`}>
                      {(ord.items || []).map((it, idx) => (
                        <span key={idx}>
                          {it.qty}× {it.name} ({it.color})
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <form
            onSubmit={handleSaveAdminProduct}
            className={`lg:col-span-5 ${theme.subSurface} p-5 rounded-2xl space-y-4`}
          >
            <div className="flex items-center justify-between">
              <h4
                className={`font-display text-base font-bold ${theme.accentText}`}
              >
                {editingProduct
                  ? `Editing: ${editingProduct.name}`
                  : 'Add New Product'}
              </h4>
              {editingProduct && (
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className={`text-xs ${theme.textMuted} hover:underline`}
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <div>
              <label className={`block text-xs ${theme.textMuted} mb-1`}>
                Product Name
              </label>
              <input
                type="text"
                required
                value={adminForm.name}
                onChange={(e) =>
                  setAdminForm({ ...adminForm, name: e.target.value })
                }
                placeholder="e.g., Wireless Studio Headphones"
                className={`w-full ${theme.inputSurface} rounded-xl px-3.5 py-2 text-sm outline-none`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Category
                </label>
                <select
                  value={adminForm.category}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, category: e.target.value })
                  }
                  className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-sm outline-none`}
                >
                  {CATEGORIES.filter((c) => c.id !== 'all').map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Badge Label
                </label>
                <input
                  type="text"
                  value={adminForm.badge}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, badge: e.target.value })
                  }
                  className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-sm outline-none`}
                />
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Price ($)
                </label>
                <input
                  type="number"
                  required
                  min="1"
                  value={adminForm.price}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, price: e.target.value })
                  }
                  className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-sm outline-none`}
                />
              </div>
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  MSRP ($)
                </label>
                <input
                  type="number"
                  value={adminForm.oldPrice}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, oldPrice: e.target.value })
                  }
                  className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-sm outline-none`}
                />
              </div>
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Stock Units
                </label>
                <input
                  type="number"
                  required
                  min="0"
                  value={adminForm.stock}
                  onChange={(e) =>
                    setAdminForm({ ...adminForm, stock: e.target.value })
                  }
                  className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-sm outline-none`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-xs ${theme.textMuted} mb-1`}>
                Product Image URL
              </label>
              <input
                type="url"
                required
                value={adminForm.image}
                onChange={(e) =>
                  setAdminForm({ ...adminForm, image: e.target.value })
                }
                className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-xs outline-none`}
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Key Spec 1
                </label>
                <input
                  type="text"
                  value={adminForm.spec1Value}
                  onChange={(e) =>
                    setAdminForm({
                      ...adminForm,
                      spec1Value: e.target.value
                    })
                  }
                  className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-xs outline-none`}
                />
              </div>
              <div>
                <label className={`block text-xs ${theme.textMuted} mb-1`}>
                  Key Spec 2
                </label>
                <input
                  type="text"
                  value={adminForm.spec2Value}
                  onChange={(e) =>
                    setAdminForm({
                      ...adminForm,
                      spec2Value: e.target.value
                    })
                  }
                  className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-xs outline-none`}
                />
              </div>
            </div>

            <div>
              <label className={`block text-xs ${theme.textMuted} mb-1`}>
                Product Description
              </label>
              <textarea
                rows="2"
                required
                value={adminForm.description}
                onChange={(e) =>
                  setAdminForm({
                    ...adminForm,
                    description: e.target.value
                  })
                }
                className={`w-full ${theme.inputSurface} rounded-xl px-3 py-2 text-xs outline-none`}
              />
            </div>

            <button
              type="submit"
              className={`w-full ${theme.ctaGradient} font-bold py-3 rounded-xl shadow-lg transition`}
            >
              {editingProduct ? 'Save Product Updates' : 'Add Product'}
            </button>
          </form>

          <div className="lg:col-span-7 space-y-3">
            <h4
              className={`font-display text-base font-bold ${theme.textPrimary}`}
            >
              Current Catalog ({products.length} Products)
            </h4>
            <div className="space-y-2.5 max-h-[540px] overflow-y-auto pr-1">
              {products.map((prod, prodIdx) => (
                <div
                  key={prod.id || prod.sku || `admin-prod-${prodIdx}`}
                  className={`${theme.subSurface} p-3.5 rounded-2xl flex flex-wrap sm:flex-nowrap items-center justify-between gap-3`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-12 h-12 rounded-xl object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <h5
                        className={`font-display text-sm font-bold ${theme.textPrimary} truncate`}
                      >
                        {prod.name}
                      </h5>
                      <div className={`text-xs ${theme.textMuted}`}>
                        ${Number(prod.price).toLocaleString()} •{' '}
                        <span className={theme.accentText}>
                          {prod.categoryLabel}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 ml-auto">
                    <div
                      className={`flex items-center gap-1.5 ${theme.cardSurface} px-2.5 py-1 rounded-xl`}
                    >
                      <button
                        type="button"
                        onClick={() => handleQuickStockAdjust(prod, -1)}
                        className={theme.textMuted}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-mono font-bold text-emerald-500 min-w-[44px] text-center">
                        {prod.stock} qty
                      </span>
                      <button
                        type="button"
                        onClick={() => handleQuickStockAdjust(prod, 1)}
                        className={theme.textMuted}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleEditProductClick(prod)}
                      className={`p-2 rounded-xl ${theme.cardSurface} ${theme.accentText} transition`}
                      title="Edit Product"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteProduct(prod)}
                      className={`p-2 rounded-xl ${theme.cardSurface} text-pink-500 transition`}
                      title="Delete Product"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        )}
      </div>
    </div>
  );
}
