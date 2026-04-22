import { ShoppingBag, ShoppingCart } from "lucide-react";

export default function ShopPage() {
  return (
    <div className="flex flex-col space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shop Affiliato</h1>
          <p className="text-gray-500 mt-2">Acquista la migliore attrezzatura consigliata da noi.</p>
        </div>
        <div className="bg-green-100 p-3 rounded-full text-green-600">
          <ShoppingBag className="w-8 h-8" />
        </div>
      </header>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {/* Product 1 */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col">
          <div className="aspect-square bg-gray-100 flex items-center justify-center p-4">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-inner">
              <span className="text-gray-400 text-xs text-center">Immagine<br/>Pallone</span>
            </div>
          </div>
          <div className="p-4 flex flex-col flex-1">
            <span className="text-xs text-gray-500 mb-1">Palloni</span>
            <h3 className="font-bold text-gray-900 leading-tight mb-2">Mikasa VLS300</h3>
            <div className="mt-auto flex items-center justify-between">
              <span className="font-bold text-lg text-gray-900">€ 65.00</span>
              <button className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors">
                <ShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Product 2 */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col">
          <div className="aspect-square bg-gray-100 flex items-center justify-center p-4">
            <div className="w-24 h-24 bg-white rounded-lg flex items-center justify-center shadow-inner">
              <span className="text-gray-400 text-xs text-center">Immagine<br/>Canotta</span>
            </div>
          </div>
          <div className="p-4 flex flex-col flex-1">
            <span className="text-xs text-gray-500 mb-1">Abbigliamento</span>
            <h3 className="font-bold text-gray-900 leading-tight mb-2">Canotta Beachfly Ufficiale</h3>
            <div className="mt-auto flex items-center justify-between">
              <span className="font-bold text-lg text-gray-900">€ 25.00</span>
              <button className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors">
                <ShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Product 3 */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm flex flex-col">
          <div className="aspect-square bg-gray-100 flex items-center justify-center p-4">
            <div className="w-24 h-16 bg-white rounded-full flex items-center justify-center shadow-inner">
              <span className="text-gray-400 text-xs text-center">Occhiali</span>
            </div>
          </div>
          <div className="p-4 flex flex-col flex-1">
            <span className="text-xs text-gray-500 mb-1">Accessori</span>
            <h3 className="font-bold text-gray-900 leading-tight mb-2">Occhiali Sport Oakley</h3>
            <div className="mt-auto flex items-center justify-between">
              <span className="font-bold text-lg text-gray-900">€ 120.00</span>
              <button className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors">
                <ShoppingCart className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
