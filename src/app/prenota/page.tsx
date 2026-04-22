import { CalendarDays, Clock, MapPin } from "lucide-react";

export default function PrenotaPage() {
  return (
    <div className="flex flex-col space-y-6">
      <header>
        <h1 className="text-3xl font-bold text-gray-900">Prenota Campo</h1>
        <p className="text-gray-500 mt-2">Scegli la data e l&apos;orario per la tua partita.</p>
      </header>

      <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm flex flex-col items-center justify-center space-y-4">
        <CalendarDays className="w-12 h-12 text-orange-500" />
        <p className="text-gray-600 text-center">Selettore della data qui</p>
        <button className="px-4 py-2 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors">
          Oggi, 24 Maggio
        </button>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-gray-900">Campi Disponibili</h2>

        {/* Dummy Court 1 */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Campo 1 - Centrale</h3>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <MapPin className="w-4 h-4 mr-1" />
                Sabbia bianca, Illuminazione
              </div>
            </div>
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Disponibile</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="flex items-center px-3 py-2 border border-gray-200 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors text-sm font-medium text-gray-700">
              <Clock className="w-4 h-4 mr-1.5" />
              18:00
            </button>
            <button className="flex items-center px-3 py-2 border border-gray-200 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors text-sm font-medium text-gray-700">
              <Clock className="w-4 h-4 mr-1.5" />
              19:30
            </button>
            <button className="flex items-center px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-400 cursor-not-allowed text-sm font-medium">
              <Clock className="w-4 h-4 mr-1.5" />
              21:00 (Prenotato)
            </button>
          </div>
        </div>

        {/* Dummy Court 2 */}
        <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm flex flex-col space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-bold text-gray-900 text-lg">Campo 2</h3>
              <div className="flex items-center text-sm text-gray-500 mt-1">
                <MapPin className="w-4 h-4 mr-1" />
                Sabbia mista
              </div>
            </div>
            <span className="bg-green-100 text-green-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Disponibile</span>
          </div>

          <div className="flex flex-wrap gap-2">
            <button className="flex items-center px-3 py-2 border border-gray-200 rounded-lg hover:border-orange-500 hover:text-orange-600 transition-colors text-sm font-medium text-gray-700">
              <Clock className="w-4 h-4 mr-1.5" />
              18:00
            </button>
            <button className="flex items-center px-3 py-2 border border-gray-200 rounded-lg bg-gray-50 text-gray-400 cursor-not-allowed text-sm font-medium">
              <Clock className="w-4 h-4 mr-1.5" />
              19:30 (Prenotato)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
