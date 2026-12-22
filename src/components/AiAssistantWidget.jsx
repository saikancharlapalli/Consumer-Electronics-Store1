import React from 'react';
import {
  MessageCircle,
  Loader2,
  X,
  Send,
  Eye,
  Plus
} from 'lucide-react';
import { useStore } from '../context/StoreContext';

const QUICK_PROMPTS = [
  'Best smartphone for photography?',
  'Compare 4K security cameras',
  'Recommend a smart pen',
  'Laptop and monitor setup'
];

export default function AiAssistantWidget() {
  const {
    theme,
    aiAssistantOpen,
    setAiAssistantOpen,
    aiInput,
    setAiInput,
    aiLoading,
    aiMessages,
    aiChatEndRef,
    handleSendAiMessage,
    products,
    openQuickView,
    handleAddToCart
  } = useStore();

  return (
    <>
      {!aiAssistantOpen && (
        <button
          type="button"
          onClick={() => setAiAssistantOpen(true)}
          className={`fixed bottom-5 right-5 z-40 flex items-center gap-2 px-4 py-3 rounded-2xl ${theme.ctaGradient} font-bold text-xs sm:text-sm shadow-[0_14px_34px_rgba(0,0,0,0.35)] hover:scale-105 transition-all`}
          title="Open Product Assistant"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Product Help</span>
        </button>
      )}

      {aiAssistantOpen && (
        <div
          className={`fixed bottom-5 right-5 z-50 w-[calc(100vw-2rem)] sm:w-[420px] max-h-[82vh] ${theme.panelSurface} rounded-3xl overflow-hidden flex flex-col shadow-2xl`}
        >
          <div
            className={`p-4 border-b ${
              theme.isDark ? 'border-white/10' : 'border-slate-900/10'
            } flex items-center justify-between gap-3`}
          >
            <div className="flex items-center gap-3">
              <div
                className={`w-9 h-9 rounded-xl ${theme.ctaGradient} flex items-center justify-center shadow-md`}
              >
                <MessageCircle className="w-5 h-5" />
              </div>
              <div>
                <h3
                  className={`font-display text-sm font-bold ${theme.textPrimary}`}
                >
                  Product Assistant
                </h3>
                <p
                  className={`text-[10px] font-mono uppercase tracking-wider ${theme.accentText}`}
                >
                  Krishna ElectroHub
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setAiAssistantOpen(false)}
              className={`p-2 rounded-xl ${theme.subSurface} ${theme.textPrimary} hover:opacity-80 transition`}
              title="Close"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {aiMessages.map((msg) => {
              const isUser = msg.role === 'user';
              const recommendedProducts = (msg.recommendedSkus || [])
                .map((sku) => products.find((p) => p.sku === sku))
                .filter(Boolean);

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isUser ? 'items-end' : 'items-start'
                  } gap-2`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed whitespace-pre-wrap ${
                      isUser
                        ? `${theme.accentBg} font-medium shadow-sm`
                        : `${theme.subSurface} ${theme.textPrimary}`
                    }`}
                  >
                    {msg.text}
                  </div>

                  {!isUser && recommendedProducts.length > 0 && (
                    <div className="w-full space-y-2">
                      {recommendedProducts.map((prod) => (
                        <div
                          key={`${msg.id}-${prod.sku}`}
                          className={`${theme.cardSurface} rounded-2xl p-2.5 flex items-center gap-3`}
                        >
                          <img
                            src={prod.image}
                            alt={prod.name}
                            className="w-12 h-12 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0">
                            <h4
                              className={`font-display text-xs font-bold ${theme.textPrimary} truncate`}
                            >
                              {prod.name}
                            </h4>
                            <div className="flex items-center gap-2 text-[11px] mt-0.5">
                              <span className={`font-bold ${theme.accentText}`}>
                                ${Number(prod.price).toLocaleString()}
                              </span>
                              <span className="text-emerald-500 font-mono">
                                {prod.stock} left
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              type="button"
                              onClick={() => openQuickView(prod)}
                              className={`p-1.5 rounded-lg ${theme.subSurface} ${theme.textPrimary}`}
                              title="Inspect Product"
                            >
                              <Eye className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              disabled={Number(prod.stock) <= 0}
                              onClick={() => handleAddToCart(prod)}
                              className={`px-2.5 py-1.5 rounded-lg ${theme.accentBg} text-[11px] font-bold flex items-center gap-1 disabled:opacity-40`}
                            >
                              <Plus className="w-3 h-3" />
                              <span>Add</span>
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {aiLoading && (
              <div
                className={`inline-flex items-center gap-2 px-3.5 py-2.5 rounded-2xl ${theme.subSurface} text-xs ${theme.textSecondary}`}
              >
                <Loader2
                  className={`w-3.5 h-3.5 ${theme.accentText} animate-spin`}
                />
                <span>Finding matching products...</span>
              </div>
            )}

            <div ref={aiChatEndRef} />
          </div>

          <div
            className={`px-4 py-2 border-t ${
              theme.isDark ? 'border-white/10' : 'border-slate-900/10'
            } flex items-center gap-1.5 overflow-x-auto`}
          >
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={aiLoading}
                onClick={() => handleSendAiMessage(null, prompt)}
                className={`px-2.5 py-1 rounded-full ${theme.subSurface} ${theme.textSecondary} text-[11px] whitespace-nowrap hover:opacity-85 transition shrink-0`}
              >
                {prompt}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => handleSendAiMessage(e)}
            className={`p-3 border-t ${
              theme.isDark ? 'border-white/10' : 'border-slate-900/10'
            } flex items-center gap-2`}
          >
            <input
              type="text"
              value={aiInput}
              onChange={(e) => setAiInput(e.target.value)}
              placeholder="Ask about phones, cameras, specs, budget..."
              className={`flex-1 ${theme.inputSurface} rounded-xl px-3.5 py-2.5 text-xs outline-none`}
            />
            <button
              type="submit"
              disabled={aiLoading || !aiInput.trim()}
              className={`p-2.5 rounded-xl ${theme.ctaGradient} font-bold shadow-md disabled:opacity-40 transition`}
              title="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
