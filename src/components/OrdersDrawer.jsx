import React from 'react';
import { Truck, X, Package, CheckCircle2, Lock } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function OrdersDrawer() {
  const {
    theme,
    isAdmin,
    ordersOpen,
    setOrdersOpen,
    orders,
    adminOrders,
    ORDER_STATUS_STAGES,
    handleAdvanceOrderStatus
  } = useStore();

  if (!ordersOpen) return null;

  const displayedOrders = isAdmin ? adminOrders : orders;

  return (
    <div className="fixed inset-0 z-50">
      <div
        onClick={() => setOrdersOpen(false)}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />
      <div
        className={`absolute right-0 top-0 bottom-0 w-full max-w-lg ${theme.drawerSurface} shadow-2xl flex flex-col`}
      >
        <div
          className={`p-6 border-b ${
            theme.isDark ? 'border-white/10' : 'border-slate-900/10'
          } flex items-center justify-between`}
        >
          <div className="flex items-center gap-2.5">
            <Truck className="w-5 h-5 text-emerald-500" />
            <div>
              <h3
                className={`font-display text-lg font-bold ${theme.textPrimary}`}
              >
                {isAdmin
                  ? 'All Store Orders & Delivery'
                  : 'Order History & Tracking'}
              </h3>
              <p className={`text-[11px] ${theme.textMuted}`}>
                {isAdmin
                  ? 'Admin controls enabled for delivery status updates'
                  : 'Read-only live tracking updated by store admin'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setOrdersOpen(false)}
            className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary}`}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {displayedOrders.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <Package className={`w-10 h-10 ${theme.textMuted} mx-auto`} />
              <h4
                className={`font-display text-lg font-bold ${theme.textPrimary}`}
              >
                No orders yet
              </h4>
              <p className={`text-xs ${theme.textMuted}`}>
                {isAdmin
                  ? 'Customer orders placed across the storefront will appear here.'
                  : 'Your completed orders and delivery updates will appear here.'}
              </p>
            </div>
          ) : (
            displayedOrders.map((ord) => {
              const currentStep = Number(ord.statusStep ?? 1);
              const progressPct = Math.min(100, (currentStep + 1) * 25);
              return (
                <div
                  key={ord.id}
                  className={`${theme.cardSurface} p-4 rounded-2xl space-y-3`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <span
                        className={`font-mono text-xs font-bold ${theme.accentText} block`}
                      >
                        {ord.orderNumber}
                      </span>
                      {isAdmin && (ord.customerName || ord.customerEmail) && (
                        <span
                          className={`text-[10px] ${theme.textMuted} truncate block`}
                        >
                          {ord.customerName || 'Customer'} (
                          {ord.customerEmail || 'local'})
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-xs font-bold ${theme.textPrimary} shrink-0`}
                    >
                      ${Number(ord.total).toFixed(2)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-emerald-500 font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      {ord.status}
                    </span>

                    {isAdmin ? (
                      currentStep < ORDER_STATUS_STAGES.length - 1 && (
                        <button
                          type="button"
                          onClick={() => handleAdvanceOrderStatus(ord)}
                          className={`px-2.5 py-1 rounded-lg ${theme.accentSoft} text-[11px] font-bold hover:opacity-90 transition`}
                        >
                          Update Delivery Status
                        </button>
                      )
                    ) : (
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono ${theme.textMuted}`}
                      >
                        <Lock className="w-3 h-3" />
                        <span>Admin managed</span>
                      </span>
                    )}
                  </div>

                  <div className="space-y-1.5">
                    <div className="w-full h-1.5 bg-slate-500/20 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-cyan-500 transition-all duration-500"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                    <div className="grid grid-cols-4 gap-1 text-[9px] font-mono">
                      {ORDER_STATUS_STAGES.map((stageLabel, idx) => (
                        <span
                          key={stageLabel}
                          className={`truncate ${
                            idx <= currentStep
                              ? 'text-emerald-500 font-bold'
                              : theme.textMuted
                          }`}
                        >
                          {stageLabel.replace(' — In Transit', '')}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div
                    className={`space-y-1.5 pt-2 border-t ${
                      theme.isDark ? 'border-white/10' : 'border-slate-900/10'
                    }`}
                  >
                    {(ord.items || []).map((it, idx) => (
                      <div
                        key={idx}
                        className={`flex justify-between text-xs ${theme.textSecondary}`}
                      >
                        <span>
                          {it.qty}× {it.name} ({it.color})
                        </span>
                        <span>
                          ${(Number(it.price) * it.qty).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
