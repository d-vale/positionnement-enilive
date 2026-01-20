import { useState } from 'react';

interface Competitor {
  name: string;
  x: number;
  y: number;
  category: string;
  color: string;
  details: string;
}

const PositioningMatrix = () => {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const competitors: Competitor[] = [
    // Suisse
    { name: 'Migrolino', x: 55, y: 35, category: 'suisse', color: '#FF6B35', details: 'Leader convenience Suisse, tech ok mais food générique' },
    { name: 'Coop Pronto', x: 40, y: 30, category: 'suisse', color: '#FF6B35', details: 'Réseau dense mais expérience froide' },
    { name: 'SPAR Express', x: 35, y: 28, category: 'suisse', color: '#FF6B35', details: 'Praticité mais sans âme' },
    { name: 'Avec', x: 65, y: 60, category: 'suisse', color: '#FF6B35', details: 'Meilleur positionnement Suisse, expérience café' },
    { name: 'TopShop/K Kiosk', x: 25, y: 25, category: 'suisse', color: '#FF6B35', details: 'Kiosque traditionnel, vieillissant' },

    // Europe
    { name: 'Autogrill 🇮🇹', x: 75, y: 85, category: 'europe', color: '#4ECDC4', details: 'Référence food italienne, expérience complète' },
    { name: 'Total Café 🇫🇷', x: 50, y: 45, category: 'europe', color: '#4ECDC4', details: 'Bon café mais food moyenne' },
    { name: 'BP Wild Bean', x: 45, y: 40, category: 'europe', color: '#4ECDC4', details: 'Café correct, snacking basique' },
    { name: 'Shell Select', x: 50, y: 38, category: 'europe', color: '#4ECDC4', details: 'Convenience standard, pas différencié' },
    { name: 'Eni Italie 🇮🇹', x: 55, y: 55, category: 'europe', color: '#4ECDC4', details: 'ADN italien mais modernisation lente' },

    // International
    { name: '7-Eleven 🇯🇵', x: 80, y: 97, category: 'international', color: '#9B59B6', details: 'RÉFÉRENCE MONDIALE - Food niveau restaurant' },
    { name: 'Wawa 🇺🇸', x: 90, y: 80, category: 'international', color: '#9B59B6', details: 'Cult brand, fans hardcore, deli premium' },
    { name: "Buc-ee's 🇺🇸", x: 95, y: 70, category: 'international', color: '#9B59B6', details: 'Destination, merchandising fort' },
    { name: 'Circle K', x: 60, y: 45, category: 'international', color: '#9B59B6', details: 'Durabilité, mais food moyenne' },
    { name: 'Esso On The Run 🇺🇸', x: 70, y: 20, category: 'international', color: '#9B59B6', details: 'CONTRE-EXEMPLE - Rapide mais junk food assumée, cheap' },

    // Position cible EniLive
    { name: '🎯 ENILIVE CIBLE', x: 85, y: 88, category: 'cible', color: '#E74C3C', details: 'Position stratégique visée : Food exceptionnelle + Forte attractivité' },
  ];

  const filteredCompetitors = selectedCategory === 'all'
    ? competitors
    : competitors.filter(c => c.category === selectedCategory || c.category === 'cible');

  const categories = [
    { id: 'all', label: 'Tous', color: '#333' },
    { id: 'suisse', label: '🇨🇭 Suisse', color: '#FF6B35' },
    { id: 'europe', label: '🇪🇺 Europe', color: '#4ECDC4' },
    { id: 'international', label: '🌍 International', color: '#9B59B6' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 text-center">
          Matrice de Positionnement - Benchmark EniLive
        </h1>
        <p className="text-gray-600 text-center mb-6">
          Positionnement des concurrents selon la qualité food et l'attractivité
        </p>

        {/* Filtres */}
        <div className="flex justify-center gap-3 mb-6">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full font-medium transition-all ${
                selectedCategory === cat.id
                  ? 'bg-gray-800 text-white shadow-lg'
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Matrice */}
        <div className="relative bg-white rounded-2xl shadow-xl p-8">
          {/* Quadrants avec couleurs */}
          <div className="absolute inset-8 grid grid-cols-2 grid-rows-2 rounded-xl overflow-hidden">
            <div className="bg-green-50 border-r border-b border-gray-200" />
            <div className="bg-blue-50 border-b border-gray-200" />
            <div className="bg-orange-50 border-r border-gray-200" />
            <div className="bg-red-50" />
          </div>

          {/* Zone de la matrice */}
          <div className="relative h-[500px] border-2 border-gray-300 rounded-xl">
            {/* Axes */}
            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gray-800" />
            <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gray-800" />

            {/* Flèches */}
            <div className="absolute left-1/2 -top-3 -translate-x-1/2 text-gray-800 text-2xl">▲</div>
            <div className="absolute left-1/2 -bottom-3 -translate-x-1/2 text-gray-800 text-2xl">▼</div>
            <div className="absolute -left-3 top-1/2 -translate-y-1/2 text-gray-800 text-2xl">◀</div>
            <div className="absolute -right-3 top-1/2 -translate-y-1/2 text-gray-800 text-2xl">▶</div>

            {/* Labels des axes */}
            <div className="absolute left-1/2 -translate-x-1/2 -top-10 bg-gray-800 text-white px-4 py-2 rounded-full font-bold text-sm">
              Food exceptionnelle
            </div>
            <div className="absolute left-1/2 -translate-x-1/2 -bottom-10 bg-gray-800 text-white px-4 py-2 rounded-full font-bold text-sm">
              Food industrielle
            </div>
            <div className="absolute -left-2 top-1/2 -translate-y-1/2 -translate-x-full bg-gray-800 text-white px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap">
              Attractivité faible
            </div>
            <div className="absolute -right-2 top-1/2 -translate-y-1/2 translate-x-full bg-gray-800 text-white px-4 py-2 rounded-full font-bold text-sm whitespace-nowrap">
              Attractivité forte
            </div>

            {/* Labels des quadrants */}
            <div className="absolute top-4 left-4 text-green-700 font-semibold text-xs opacity-60">
              Food top / Peu attractif
            </div>
            <div className="absolute top-4 right-4 text-blue-700 font-semibold text-xs opacity-60 text-right">
              🏆 ZONE IDÉALE
            </div>
            <div className="absolute bottom-4 left-4 text-orange-700 font-semibold text-xs opacity-60">
              À éviter
            </div>
            <div className="absolute bottom-4 right-4 text-red-700 font-semibold text-xs opacity-60 text-right">
              Attractif mais food faible
            </div>

            {/* Points des concurrents */}
            {filteredCompetitors.map((comp, index) => (
              <div
                key={comp.name}
                className="absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer transition-all duration-300"
                style={{
                  left: `${comp.x}%`,
                  top: `${100 - comp.y}%`,
                  zIndex: hoveredItem === index ? 50 : 10,
                }}
                onMouseEnter={() => setHoveredItem(index)}
                onMouseLeave={() => setHoveredItem(null)}
              >
                {/* Point */}
                <div
                  className={`w-4 h-4 rounded-full border-2 border-white shadow-lg transition-transform ${
                    hoveredItem === index ? 'scale-150' : ''
                  } ${comp.category === 'cible' ? 'w-6 h-6 animate-pulse' : ''}`}
                  style={{ backgroundColor: comp.color }}
                />

                {/* Label */}
                <div
                  className={`absolute left-6 top-1/2 -translate-y-1/2 whitespace-nowrap text-xs font-semibold px-2 py-1 rounded shadow-sm transition-all ${
                    hoveredItem === index
                      ? 'bg-gray-800 text-white scale-110'
                      : comp.category === 'cible'
                      ? 'bg-red-600 text-white font-bold shadow-lg border-2 border-white'
                      : 'bg-white text-gray-700'
                  }`}
                >
                  {comp.name}
                </div>

                {/* Tooltip on hover */}
                {hoveredItem === index && (
                  <div className="absolute left-6 top-8 w-64 bg-gray-900 text-white text-xs p-3 rounded-lg shadow-xl z-50">
                    <div className="font-bold mb-1">{comp.name}</div>
                    <div className="text-gray-300">{comp.details}</div>
                    <div className="mt-2 text-gray-400">
                      Attractivité: {comp.x}% | Food: {comp.y}%
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Légende */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6">
          <h3 className="font-bold text-gray-800 mb-4">Légende des catégories</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-orange-500" />
              <span className="text-sm text-gray-600">🇨🇭 Concurrents Suisses</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-teal-500" />
              <span className="text-sm text-gray-600">🇪🇺 Concurrents Européens</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-purple-500" />
              <span className="text-sm text-gray-600">🌍 Best-in-class Internationaux</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full bg-red-500 animate-pulse" />
              <span className="text-sm text-gray-600 font-bold">🎯 Position cible EniLive</span>
            </div>
          </div>
        </div>

        {/* Insights */}
        <div className="mt-6 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <h3 className="font-bold text-xl mb-4">💡 Insights clés</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div className="bg-white/10 rounded-lg p-4">
              <div className="font-bold mb-2">🏆 Zone à viser</div>
              <p>Quadrant supérieur droit : Food exceptionnelle + Forte attractivité. Seuls 7-Eleven Japon et Wawa y sont !</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="font-bold mb-2">🇨🇭 Gap en Suisse</div>
              <p>Aucun acteur suisse dans le quadrant supérieur droit = opportunité majeure pour EniLive !</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="font-bold mb-2">🎯 Modèle EniLive</div>
              <p>Viser : "L'âme d'Autogrill + L'efficacité de 7-Eleven + La chaleur suisse"</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="font-bold mb-2">⚠️ À éviter</div>
              <p>Quadrant inférieur gauche (Migrolino, Coop Pronto) = générique et sans différenciation</p>
            </div>
          </div>
        </div>

        {/* Tableau récapitulatif */}
        <div className="mt-6 bg-white rounded-xl shadow-lg p-6 overflow-x-auto">
          <h3 className="font-bold text-gray-800 mb-4">📊 Données de positionnement</h3>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-gray-200">
                <th className="text-left py-2 px-3">Concurrent</th>
                <th className="text-left py-2 px-3">Catégorie</th>
                <th className="text-center py-2 px-3">Attractivité</th>
                <th className="text-center py-2 px-3">Qualité Food</th>
                <th className="text-left py-2 px-3">Quadrant</th>
              </tr>
            </thead>
            <tbody>
              {competitors.map((comp) => (
                <tr key={comp.name} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-2 px-3 font-medium">{comp.name}</td>
                  <td className="py-2 px-3">
                    <span
                      className="px-2 py-1 rounded-full text-xs text-white"
                      style={{ backgroundColor: comp.color }}
                    >
                      {comp.category === 'suisse' ? '🇨🇭 Suisse' :
                       comp.category === 'europe' ? '🇪🇺 Europe' :
                       comp.category === 'international' ? '🌍 International' : '🎯 Cible'}
                    </span>
                  </td>
                  <td className="py-2 px-3 text-center">{comp.x}%</td>
                  <td className="py-2 px-3 text-center">{comp.y}%</td>
                  <td className="py-2 px-3">
                    <span className="flex items-center gap-2">
                      {comp.x >= 50 && comp.y >= 50 ? (
                        <>
                          <div className="w-3 h-3 rounded-full bg-green-500" />
                          <span className="text-green-700 font-medium">Excellent</span>
                        </>
                      ) : comp.x < 50 && comp.y >= 50 ? (
                        <>
                          <div className="w-3 h-3 rounded-full bg-orange-500" />
                          <span className="text-orange-700 font-medium">Moyen</span>
                        </>
                      ) : comp.x >= 50 && comp.y < 50 ? (
                        <>
                          <div className="w-3 h-3 rounded-full bg-red-500" />
                          <span className="text-red-700 font-medium">Mauvais</span>
                        </>
                      ) : (
                        <>
                          <div className="w-3 h-3 rounded-full bg-red-500" />
                          <span className="text-red-700 font-medium">Mauvais</span>
                        </>
                      )}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PositioningMatrix;
