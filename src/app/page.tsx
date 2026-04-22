import Link from "next/link";
import { ArrowRight, Calendar, GraduationCap, ShoppingBag } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col space-y-8">
      <header className="text-center py-8">
        <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl">
          Benvenuto in <span className="text-orange-500">Beachfly</span>
        </h1>
        <p className="mt-4 text-lg text-gray-500">
          Il tuo centro di Beach Volley preferito.
        </p>
      </header>

      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link href="/prenota" className="group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-all hover:border-orange-200">
          <div className="flex items-center gap-4">
            <div className="bg-orange-100 p-3 rounded-lg text-orange-600">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-orange-600 transition-colors">Prenota Campo</h3>
              <p className="text-sm text-gray-500 mt-1">Trova un campo libero e gioca</p>
            </div>
            <ArrowRight className="w-5 h-5 ml-auto text-gray-400 group-hover:text-orange-500 transition-colors" />
          </div>
        </Link>

        <Link href="/corsi" className="group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-all hover:border-blue-200">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-lg text-blue-600">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">Iscriviti ai Corsi</h3>
              <p className="text-sm text-gray-500 mt-1">Migliora con i nostri maestri</p>
            </div>
            <ArrowRight className="w-5 h-5 ml-auto text-gray-400 group-hover:text-blue-500 transition-colors" />
          </div>
        </Link>

        <Link href="/shop" className="group relative rounded-2xl border border-gray-200 bg-white p-6 shadow-sm hover:shadow-md transition-all hover:border-green-200 sm:col-span-2">
          <div className="flex items-center gap-4">
            <div className="bg-green-100 p-3 rounded-lg text-green-600">
              <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 group-hover:text-green-600 transition-colors">Shop Affiliato</h3>
              <p className="text-sm text-gray-500 mt-1">Acquista palloni, abbigliamento e accessori</p>
            </div>
            <ArrowRight className="w-5 h-5 ml-auto text-gray-400 group-hover:text-green-500 transition-colors" />
          </div>
        </Link>
      </section>

      <section>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Ultime News</h2>
          <Link href="/news" className="text-orange-500 hover:text-orange-600 text-sm font-medium">Vedi tutte</Link>
        </div>
        <div className="space-y-4">
          <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
            <span className="text-xs font-semibold text-orange-500 uppercase tracking-wider">Tornei</span>
            <h4 className="font-semibold text-gray-900 mt-1">Torneo Estivo 2024: Aperte le iscrizioni!</h4>
            <p className="text-sm text-gray-500 mt-2 line-clamp-2">Partecipa al nostro torneo annuale con premi fantastici. Iscrizioni aperte fino al 15 Luglio.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
