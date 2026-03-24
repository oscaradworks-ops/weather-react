import { useState, useEffect } from 'react';
import axios from 'axios';
import WeatherCard from './components/WeatherCard';
import { Search, Loader2, CloudSun } from 'lucide-react';

function App() {
  const [citiesData, setCitiesData] = useState([]); // 3 fixed cities
  const [searchData, setSearchData] = useState(null); // For search result
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);

  // ⚠️ openweather API
  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const defaultCities = ["Toronto", "Montreal", "Calgary"];

  // This function fetches weather data for the default cities in Canada when the app loads
  const fetchDefaultCities = async () => {
    setLoading(true);
    try {
      const promises = defaultCities.map(c => 
        axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${c}&units=metric&lang=es&appid=${API_KEY}`)
      );
      const responses = await Promise.all(promises);
      setCitiesData(responses.map(res => res.data));
    } catch (err) {
      console.error("Error loading cities:", err);
    } finally {
      setLoading(false);
    }
  };
  // This function searches for a specific city
  const handleSearch = async (e) => {
    if (e.key === 'Enter' && city.trim() !== '') {
      setSearching(true);
      try {
        const res = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&lang=es&appid=${API_KEY}`);
        setSearchData(res.data);
      } catch (err) {
        alert("City not found. Please try a valid name.");
        setSearchData(null);
      } finally {
        setSearching(false);
      }
    }
  };

  useEffect(() => {
    fetchDefaultCities();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#0f172a] text-slate-50 font-sans selection:bg-blue-500/30">
      
      {/* Capa de luces de fondo (Glow effect) */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute bottom-[10%] right-[-5%] w-[30%] h-[30%] rounded-full bg-emerald-600/10 blur-[100px]" />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        
        {/* HEADER & SEARCH */}
        <header className="flex flex-col items-center mb-16">
          <div className="flex items-center gap-3 mb-4">
            <CloudSun className="text-blue-400" size={40} />
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
              Oscar's Weather <span className="text-blue-500">Pro</span>
            </h1>
          </div>
          <p className="text-slate-400 mb-8 font-medium">Awesome Meteorology Dashboard</p>
          
          <div className="relative w-full max-w-lg group">
            <div className="absolute inset-0 bg-blue-500/20 rounded-2xl blur-xl group-focus-within:bg-blue-500/40 transition-all duration-500" />
            <div className="relative">
              <input 
                type="text"
                placeholder="Search for a city and press Enter to start..."
                className="w-full bg-slate-900/80 border border-slate-700/50 rounded-2xl py-4 px-14 outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/50 transition-all text-lg backdrop-blur-md"
                onChange={(e) => setCity(e.target.value)}
                onKeyDown={handleSearch}
              />
              <Search className="absolute left-5 top-4.5 text-slate-500" size={24} />
              {searching && <Loader2 className="absolute right-5 top-4.5 animate-spin text-blue-500" size={24} />}
            </div>
          </div>
        </header>

        {/* SECCIÓN: RESULTADO DE BÚSQUEDA */}
        {searchData && (
          <section className="mb-20">
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-gradient-to-r from-transparent to-slate-800" />
              <span className="text-xs font-bold uppercase tracking-[0.3em] text-blue-400">Search Result</span>
              <div className="h-px flex-1 bg-gradient-to-l from-transparent to-slate-800" />
            </div>
            <div className="flex justify-center">
              <div className="w-full max-w-md">
                <WeatherCard data={searchData} highlighted={true} />
              </div>
            </div>
          </section>
        )}

        {/* SECCIÓN: CIUDADES DE CANADÁ */}
        <section>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-xl font-bold tracking-tight">Canadá <span className="text-slate-500 font-normal">Featured</span></h2>
            <div className="flex gap-1">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <div className="w-2 h-2 rounded-full bg-blue-500/50" />
              <div className="w-2 h-2 rounded-full bg-blue-500/20" />
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-64 bg-slate-800/20 rounded-[2rem] animate-pulse border border-slate-800" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {citiesData.map((data, i) => (
                <WeatherCard key={data.id || i} data={data} />
              ))}
            </div>
          )}
        </section>

        <footer className="mt-20 text-center text-slate-600 text-sm">
          <p>© 2026 Oscar's Weather Pro • Powered by </p>
        </footer>
      </main>
    </div>
  );
}

export default App;