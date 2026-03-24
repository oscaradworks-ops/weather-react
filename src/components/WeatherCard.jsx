import React from 'react';
import { Wind, Droplets, Thermometer, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

const WeatherCard = ({ data, highlighted }) => {
  if (!data) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -5 }}
      className={`relative overflow-hidden rounded-[2.5rem] p-8 transition-all flex flex-col items-center text-center ${
        highlighted 
        ? 'bg-gradient-to-br from-blue-600 to-indigo-700 shadow-2xl shadow-blue-500/20 ring-1 ring-white/30' 
        : 'bg-white/5 border border-white/10 hover:bg-white/15 shadow-xl backdrop-blur-md'
      }`}
    >
      {/* Contenedor de Ubicación */}
      <div className="flex items-center gap-2 mb-2 text-blue-300">
        <MapPin size={16} />
        <span className="text-xs font-bold uppercase tracking-widest">{data.sys.country}</span>
      </div>
      
      <h3 className="text-3xl font-black mb-4 tracking-tight">{data.name}</h3>

      {/* Temperatura Grande */}
      <div className="text-7xl font-black mb-6 tracking-tighter italic">
        {Math.round(data.main.temp)}°
      </div>

      {/* Descripción con fondo */}
      <div className="bg-black/20 px-4 py-1.5 rounded-full mb-8">
        <p className="text-sm font-semibold capitalize opacity-90">
          {data.weather[0].description}
        </p>
      </div>

      {/* Grid de Detalles (Inferior) */}
      <div className="w-full grid grid-cols-3 gap-2 border-t border-white/10 pt-6 mt-auto">
        <div className="flex flex-col items-center">
          <Droplets size={20} className="mb-2 text-blue-400" />
          <p className="text-lg font-bold">{data.main.humidity}%</p>
          <p className="text-[10px] uppercase opacity-50 font-medium">Hum.</p>
        </div>
        <div className="flex flex-col items-center border-x border-white/10 px-2">
          <Wind size={20} className="mb-2 text-slate-300" />
          <p className="text-lg font-bold">{Math.round(data.wind.speed * 3.6)}</p>
          <p className="text-[10px] uppercase opacity-50 font-medium">km/h</p>
        </div>
        <div className="flex flex-col items-center">
          <Thermometer size={20} className="mb-2 text-orange-400" />
          <p className="text-lg font-bold">{Math.round(data.main.feels_like)}°</p>
          <p className="text-[10px] uppercase opacity-50 font-medium">Sens.</p>
        </div>
      </div>

      {/* Decoración de fondo */}
      <div className="absolute -right-8 -top-8 w-24 h-24 bg-white/5 rounded-full blur-2xl" />
    </motion.div>
  );
};

export default WeatherCard;