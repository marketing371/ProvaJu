import { GraduationCap, Users, CalendarDays, CheckCircle2 } from "lucide-react";

export default function CorsiPage() {
  return (
    <div className="flex flex-col space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Corsi e Lezioni</h1>
          <p className="text-gray-500 mt-2">Migliora il tuo gioco con i nostri istruttori.</p>
        </div>
        <div className="bg-blue-100 p-3 rounded-full text-blue-600">
          <GraduationCap className="w-8 h-8" />
        </div>
      </header>

      <div className="grid gap-6">
        {/* Course 1 */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="bg-blue-50 px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Corso Principianti</h2>
            <p className="text-blue-600 font-medium text-sm mt-1">Livello Base</p>
          </div>
          <div className="p-6">
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                <span className="text-sm text-gray-600">Impara i fondamentali: bagher, palleggio, battuta.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                <span className="text-sm text-gray-600">Regole del gioco e posizionamento.</span>
              </li>
              <li className="flex items-center text-sm text-gray-500 mt-4">
                <CalendarDays className="w-4 h-4 mr-2" />
                Lunedì e Mercoledì, 19:00 - 20:30
              </li>
              <li className="flex items-center text-sm text-gray-500">
                <Users className="w-4 h-4 mr-2" />
                Max 8 persone
              </li>
            </ul>
            <button className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-xl transition-colors">
              Richiedi Iscrizione
            </button>
          </div>
        </div>

        {/* Course 2 */}
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
          <div className="bg-orange-50 px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl font-bold text-gray-900">Corso Avanzato</h2>
            <p className="text-orange-600 font-medium text-sm mt-1">Livello Agonistico</p>
          </div>
          <div className="p-6">
            <ul className="space-y-3 mb-6">
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                <span className="text-sm text-gray-600">Tattiche di gioco avanzate.</span>
              </li>
              <li className="flex items-start">
                <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 shrink-0" />
                <span className="text-sm text-gray-600">Preparazione atletica specifica.</span>
              </li>
              <li className="flex items-center text-sm text-gray-500 mt-4">
                <CalendarDays className="w-4 h-4 mr-2" />
                Martedì e Giovedì, 20:00 - 21:30
              </li>
              <li className="flex items-center text-sm text-gray-500">
                <Users className="w-4 h-4 mr-2" />
                Max 6 persone
              </li>
            </ul>
            <button className="w-full py-3 px-4 bg-orange-500 hover:bg-orange-600 text-white font-medium rounded-xl transition-colors">
              Richiedi Iscrizione
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
