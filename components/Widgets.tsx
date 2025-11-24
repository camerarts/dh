import React, { useEffect, useState } from 'react';
import { CloudSun, MapPin, CloudRain, CloudSnow, Sun, Cloud, Thermometer, Globe2, Server } from 'lucide-react';
import ClockWidget from './ClockWidget';
import { ThemeOption } from '../types';

interface ForecastDay {
  day: string;
  tempMax: number;
  tempMin: number;
  code: number;
}

interface WeatherState {
  temp: number | string;
  condition: string;
  code: number;
  tempMax: number | string;
  tempMin: number | string;
  forecast: ForecastDay[];
  loading: boolean;
}

interface IPInfo {
  ip: string;
  country: string;
  city: string;
  isp: string;
  loading: boolean;
}

interface WidgetsProps {
  theme: ThemeOption;
}

const Widgets: React.FC<WidgetsProps> = ({ theme }) => {
  const [ipData, setIpData] = useState<IPInfo>({ 
    ip: '--', 
    country: '...', 
    city: '', 
    isp: '',
    loading: true 
  });
  const [weather, setWeather] = useState<WeatherState>({ 
    temp: '--', 
    condition: '...', 
    code: 0,
    tempMax: '-',
    tempMin: '-',
    forecast: [],
    loading: true 
  });
  const [lunarDate, setLunarDate] = useState('');
  const isCyber = theme === 'cyberpunk';

  useEffect(() => {
    // Calculate Lunar Date using Intl API
    try {
      const date = new Date();
      const lunar = new Intl.DateTimeFormat('zh-CN', {
        calendar: 'chinese',
        day: 'numeric',
        month: 'long'
      }).format(date);
      setLunarDate(lunar.replace(/\d+.*年/, '')); 
    } catch (e) {
      setLunarDate('');
    }

    // IP Fetch
    fetch('https://ipwho.is/')
      .then(res => res.json())
      .then(data => {
        if(data.success) {
          setIpData({ 
            ip: data.ip, 
            country: data.country, 
            city: data.city,
            isp: data.connection?.isp || 'Unknown',
            loading: false 
          });
        } else {
          fetch('https://api.ipify.org?format=json')
            .then(res => res.json())
            .then(fallback => {
              setIpData(prev => ({ ...prev, ip: fallback.ip, country: '未知', loading: false }));
            });
        }
      })
      .catch(() => {
        setIpData(prev => ({ ...prev, ip: 'Error', country: 'Offline', loading: false }));
      });

    // Weather Fetch (Includes Daily Forecast)
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        // Fetch current + daily forecast (max, min, weathercode)
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`)
          .then(res => res.json())
          .then(data => {
            if (data.current_weather && data.daily) {
              const daily = data.daily;
              const forecastData: ForecastDay[] = [];
              
              // Map next 5 days
              for(let i = 0; i < 5; i++) {
                const date = new Date(daily.time[i]);
                const dayName = i === 0 ? '今天' : date.toLocaleString('zh-CN', { weekday: 'short' }).replace('周','');
                forecastData.push({
                  day: dayName,
                  tempMax: Math.round(daily.temperature_2m_max[i]),
                  tempMin: Math.round(daily.temperature_2m_min[i]),
                  code: daily.weathercode[i]
                });
              }

              setWeather({
                temp: Math.round(data.current_weather.temperature),
                condition: '当前',
                code: data.current_weather.weathercode,
                tempMax: Math.round(daily.temperature_2m_max[0]),
                tempMin: Math.round(daily.temperature_2m_min[0]),
                forecast: forecastData,
                loading: false
              });
            }
          })
          .catch(() => {
            setWeather(prev => ({ ...prev, loading: false }));
          });
      }, () => {
         setWeather(prev => ({ ...prev, temp: '--', loading: false }));
      });
    }
  }, []);

  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString('zh-CN', { month: 'short' });
  const weekday = today.toLocaleString('zh-CN', { weekday: 'long' });
  
  // Helper to get weather icon
  const getWeatherIcon = (code: number, size: number = 16) => {
    if (code <= 1) return <Sun size={size} className="text-orange-500" />;
    if (code <= 3) return <CloudSun size={size} className="text-yellow-500" />;
    if (code <= 48) return <Cloud size={size} className="text-slate-400" />;
    if (code <= 67) return <CloudRain size={size} className="text-blue-400" />;
    if (code <= 86) return <CloudSnow size={size} className="text-indigo-300" />;
    return <CloudSun size={size} className="text-slate-500" />;
  };

  // Common styling classes based on theme
  const cardBaseClass = `col-span-1 rounded-xl md:rounded-2xl shadow-sm h-24 md:h-32 overflow-hidden hover:shadow-md transition-shadow duration-300`;
  const cardBgClass = isCyber 
    ? 'bg-black border border-cyan-500/30 shadow-[0_0_10px_rgba(0,0,0,0.5)]' 
    : 'bg-white dark:bg-[#1e293b]';
  const textMainClass = isCyber ? 'text-cyan-400' : 'text-slate-800 dark:text-white';
  const textSubClass = isCyber ? 'text-cyan-700' : 'text-slate-400 dark:text-slate-500';

  return (
    // Container: 
    // Mobile: Grid 4 cols (one line). 
    // Desktop: Grid 4 cols (large cards).
    <div className="grid grid-cols-4 gap-2 lg:gap-6 mb-6 lg:mb-8">
      
      {/* 1. Date Widget */}
      <div className={`${cardBaseClass} ${cardBgClass} p-2 md:p-6 flex flex-col justify-center md:justify-between relative group`}>
        {/* Mobile View */}
        <div className="flex flex-col items-center justify-center h-full md:hidden">
             <span className="text-[10px] text-red-500 font-bold">{month}</span>
             <span className={`text-3xl font-bold -my-1 ${isCyber ? 'text-fuchsia-500' : 'text-slate-800 dark:text-slate-200'}`}>{day}</span>
             <span className="text-[9px] text-slate-400">{weekday.replace('星期','周')}</span>
        </div>

        {/* Desktop View */}
        <div className="hidden md:flex justify-between items-start">
          <span className={`text-xs font-medium px-2 py-1 rounded-md ${isCyber ? 'bg-slate-900 text-cyan-600' : 'text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-700/50'}`}>{weekday}</span>
          <div className="text-right">
            <p className="text-xs font-bold text-orange-500">2025</p>
            <p className={`text-sm font-medium ${isCyber ? 'text-slate-500' : 'text-slate-600 dark:text-slate-300'}`}>{month}</p>
          </div>
        </div>
        <div className="hidden md:flex items-baseline justify-between mt-auto">
          <h2 className={`text-5xl font-bold tracking-tighter ${textMainClass}`}>{day}</h2>
          {/* Lunar Date Display */}
          <span className={`text-xs font-medium tracking-wide ${textSubClass}`}>
             {lunarDate ? `农历 ${lunarDate}` : '农历 ...'}
          </span>
        </div>
      </div>

      {/* 2. Clock Widget */}
      <div className="col-span-1 h-24 md:h-32">
        <ClockWidget theme={theme} />
      </div>

      {/* 3. Weather Widget */}
      {/* Mobile: Simple | Desktop: Complex Split */}
      <div className={`${cardBaseClass} ${cardBgClass} relative`}>
        
        {/* Mobile View (Simple) */}
        <div className="flex flex-col items-center justify-center h-full md:hidden p-1">
            {getWeatherIcon(weather.code, 24)}
            <span className={`text-lg font-bold mt-1 ${textMainClass}`}>{weather.temp}°</span>
            <span className="text-[9px] text-slate-400 truncate w-full text-center">{ipData.city || '本地'}</span>
        </div>

        {/* Desktop View (Complex 1/4 | 3/4) */}
        <div className="hidden md:flex h-full w-full">
          {/* Left 1/4 */}
          <div className={`w-1/4 flex flex-col items-center justify-center p-2 space-y-1 border-r ${isCyber ? 'bg-slate-900 border-slate-800' : 'bg-slate-50 dark:bg-slate-800 border-slate-100 dark:border-slate-700'}`}>
            <div className="flex items-center space-x-1 text-slate-500 dark:text-slate-400">
               <MapPin size={10} />
               <span className="text-xs font-bold truncate max-w-[60px]" title={ipData.city}>{ipData.city || 'Loc'}</span>
            </div>
            <div className={`text-2xl font-light ${textMainClass}`}>{weather.temp}°</div>
          </div>
          
          {/* Right 3/4 */}
          <div className="w-3/4 flex flex-col p-3">
             {/* Top: Current Details */}
             <div className={`flex justify-between items-center mb-2 border-b pb-1 ${isCyber ? 'border-slate-800' : 'border-slate-50 dark:border-slate-700'}`}>
                <div className="flex items-center space-x-2">
                    {getWeatherIcon(weather.code, 18)}
                    <span className={`text-xs ${isCyber ? 'text-slate-400' : 'text-slate-600 dark:text-slate-400'}`}>{weather.tempMin}° ~ {weather.tempMax}°</span>
                </div>
                <div className="text-[10px] text-slate-400 flex items-center">
                    <Thermometer size={10} className="mr-1"/>
                    体感 {weather.temp}°
                </div>
             </div>
             
             {/* Bottom: 5 Day Forecast */}
             <div className="grid grid-cols-5 gap-1 flex-1 items-center">
                {weather.forecast.map((f, idx) => (
                    <div key={idx} className="flex flex-col items-center space-y-1">
                        <span className="text-[8px] text-slate-400">{f.day}</span>
                        {getWeatherIcon(f.code, 14)}
                        <span className={`text-[8px] ${isCyber ? 'text-slate-500' : 'text-slate-600 dark:text-slate-400'}`}>{f.tempMin}°</span>
                    </div>
                ))}
             </div>
          </div>
        </div>
      </div>

      {/* 4. IP Widget */}
      <div className={`${cardBaseClass} ${cardBgClass}`}>
        
        {/* Mobile View */}
        <div className="flex flex-col items-center justify-center h-full md:hidden p-1 space-y-1">
           <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isCyber ? 'bg-slate-900 text-cyan-500' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-500'}`}>
              <Globe2 size={14} />
           </div>
           <span className={`text-[9px] font-mono font-bold text-center leading-tight break-all ${textMainClass}`}>
             {ipData.ip.split('.').slice(0,2).join('.')}.*
           </span>
           <span className="text-[8px] text-slate-400">{ipData.country}</span>
        </div>

        {/* Desktop View */}
        <div className="hidden md:flex h-full">
            {/* Current IP */}
            <div className={`flex-1 p-4 border-r flex flex-col justify-center relative ${isCyber ? 'border-slate-800' : 'border-slate-100 dark:border-slate-700'}`}>
              <div className="absolute top-3 left-3">
                <div className={`w-6 h-6 rounded flex items-center justify-center ${isCyber ? 'bg-slate-900 text-cyan-400' : 'bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400'}`}>
                  <Globe2 size={14} />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Current</p>
                <p className={`text-sm font-bold font-mono truncate ${textMainClass}`} title={ipData.ip}>{ipData.loading ? '...' : ipData.ip}</p>
                <p className="text-[10px] text-slate-400 truncate">{ipData.country} {ipData.city}</p>
              </div>
            </div>

            {/* Proxy IP */}
            <div className={`flex-1 p-4 flex flex-col justify-center relative ${isCyber ? 'bg-slate-900/30' : 'bg-slate-50/50 dark:bg-slate-800/50'}`}>
              <div className="absolute top-3 left-3">
                <div className={`w-6 h-6 rounded flex items-center justify-center ${isCyber ? 'bg-slate-900 text-fuchsia-400' : 'bg-purple-50 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400'}`}>
                  <Server size={14} />
                </div>
              </div>
              <div className="mt-4">
                 <div className="flex items-center justify-between">
                   <p className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Proxy</p>
                   <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                 </div>
                <p className={`text-sm font-bold font-mono truncate ${textMainClass}`} title={ipData.ip}>{ipData.loading ? '...' : ipData.ip}</p>
                <p className="text-[10px] text-slate-400 truncate">{ipData.isp ? ipData.isp.split(' ')[0] : 'N/A'}</p>
              </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default Widgets;