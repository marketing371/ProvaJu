import { Newspaper, Bell } from "lucide-react";

export default function NewsPage() {
  return (
    <div className="flex flex-col space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">News & Eventi</h1>
          <p className="text-gray-500 mt-2">Rimani aggiornato su tutto quello che succede.</p>
        </div>
        <div className="bg-orange-100 p-3 rounded-full text-orange-500">
          <Newspaper className="w-8 h-8" />
        </div>
      </header>

      <div className="space-y-4">
        {/* Article 1 */}
        <article className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <span className="bg-orange-100 text-orange-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Torneo</span>
            <span className="text-xs text-gray-500 flex items-center">
              <Bell className="w-3 h-3 mr-1" />
              2 giorni fa
            </span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Torneo Estivo 2024: Aperte le iscrizioni!</h2>
          <p className="text-gray-600 text-sm mb-4">
            Partecipa al nostro torneo annuale con premi fantastici. Iscrizioni aperte fino al 15 Luglio. Sarà un weekend all&apos;insegna dello sport e del divertimento!
          </p>
          <button className="text-orange-500 font-medium text-sm hover:text-orange-600 transition-colors">
            Leggi tutto &rarr;
          </button>
        </article>

        {/* Article 2 */}
        <article className="bg-white p-5 rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
          <div className="flex justify-between items-start mb-3">
            <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded-full">Corsi</span>
            <span className="text-xs text-gray-500 flex items-center">
              <Bell className="w-3 h-3 mr-1" />
              1 settimana fa
            </span>
          </div>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Nuovi corsi per principianti in arrivo</h2>
          <p className="text-gray-600 text-sm mb-4">
            Non hai mai giocato a beach volley ma vorresti provare? Abbiamo in programma dei nuovi corsi pensati apposta per chi parte da zero.
          </p>
          <button className="text-orange-500 font-medium text-sm hover:text-orange-600 transition-colors">
            Leggi tutto &rarr;
          </button>
        </article>
      </div>
    </div>
  );
}
