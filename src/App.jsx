
// tuodaan useState-hookki. useState antaa tallentaa dataa joka muuttuu, kuten esimerkiksi sensoridataa
import { useEffect, useState } from 'react';

import { fetchWeatherData } from './services/fetchWeatherData';

// tuodaan Lucide-ikonit käyttöön
import { Activity, Wifi, WifiOff } from 'lucide-react';

// tuodaan kuva
import backgroundImage from './assets/images/thunderstorm.jpg';

// tuodaan eri näkymät
import DashboardView from './views/DashboardView';
import TemperatureView from './views/TemperatureView';
import HumidityView from './views/HumidityView';
import PressureView from './views/PressureView';
import DataView from './views/DataView';

function AtmosPiApp() {

    // luodaan sensorData objekti, joka sisältää lämpötila-, kosteus- ja painearvot

    const [sensorData, setSensorData] = useState({
        temperature: 21.5,
        humidity: 60,
        pressure: 1020,
    });

    const [historicalData, setHistoricalData] = useState([ // esimerkkihistoriadataa taulukossa
        { id: '4d9f1b22-6c4e-4a88-83f7-9e1c0d2b7a66', timestamp: new Date('2026-01-26T18:00:00').getTime(), temperature: -10.0, humidity: 80, pressure: 1013},
        { id: 'e72b9c44-1f8a-4c3e-92d1-0abf6e3d9c55', timestamp: new Date('2026-01-26T16:00:00').getTime(), temperature: -9.0, humidity: 75, pressure: 1012 },
        { id: 'c1a4e8f2-9d33-4f0b-8a6e-12d9c4b7f5a1', timestamp: new Date('2026-01-26T14:00:00').getTime(), temperature: -8.0, humidity: 72, pressure: 1011 },
        { id: '8f3c2a91-4b7e-4d8e-9c12-3f6a8b2d4e77', timestamp: new Date('2026-01-26T12:00:00').getTime(), temperature: -4.0, humidity: 68, pressure: 1010 },
    ]);

    const [lastUpdate, setLastUpdate] = useState(null); // viimeisin päivitysaika

    const [isConnected, setIsConnected] = useState(true); // yhteyden tila

    const [isLoading, setIsLoading] = useState(false); // Refresh now -napin lataustila

    const [errorMessage, setErrorMessage] = useState(null); // virheviesti

    const [locationName, setLocationName] = useState('Vantaa, Finland'); // sijainnin nimi, staattinen toistaiseksi

    const [coords, setCoords] = useState({ lat: 60.2934, lon: 25.0378 }); // koordinaatit, staattinen toistaiseksi

    const formatTime = () => { // funktio joka kertoo milloin data on viimeksi päivitetty
        if (!lastUpdate) return 'Never';

        const hours = lastUpdate.getHours().toString().padStart(2, '0');
        const minutes = lastUpdate.getMinutes().toString().padStart(2, '0');

        return `Updated at ${hours}:${minutes}`;
    }

    // Funktio joka päivittää Reactin tilat hakemalla dataa fetchWeatherData-funktiolta

    const fetchWeather = async () => {
    setIsLoading(true);

    try {
        const data = await fetchWeatherData(coords.lat, coords.lon);
        
        if (!data?.current) {
            throw new Error("Invalid data from API");
        }

        const now = new Date(); // määritetään nykyhetki
        const nowEpoch = now.getTime(); // nykyhetki epoch-muodossa

        const temperature = Math.round(data.current.temperature_2m);
        const humidity = Math.round(data.current.relative_humidity_2m);
        const pressure = Math.round(data.current.pressure_msl);

        setSensorData({ temperature, humidity, pressure });

        setHistoricalData(prev => {
            const newEntry = {
                id: crypto.randomUUID(),
                timestamp: nowEpoch,
                temperature,
                humidity,
                pressure
            };
            // rajoita max 100 mittaukseen
            return [newEntry, ...prev].slice(0, 100);
        });

        setLastUpdate(now);
        setIsConnected(true);
        setErrorMessage(null);
    } catch (err) {
        console.error("Error fetching data:", err); // lokitetaan virhe konsoliin
        setIsConnected(false);
        setErrorMessage(err.message || "Failed to fetch data."); // asetetaan virheviesti tilaan
    } finally { // lopuksi asetetaan lataustila falseksi
        setIsLoading(false);
    }
};



    useEffect(() => { // reactin efektihookki, joka suoritetaan komponentin mounttautuessa
    
    // haetaan tiedot sovelluksen käynnistyessä
    fetchWeather();

    // haetaan uutta dataa joka minuutti (60 000 ms)
    const interval = setInterval(fetchWeather, 60_000);

    // siivotaan intervalli komponentin unmountatessa
    return () => clearInterval(interval);

    }, []);


    // mikä näkymä on aktiivinen

    const [currentView, setCurrentView] = useState('dashboard');

    return (
        <div className='min-h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 p-4'
            style={{
                backgroundImage: `linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url(${backgroundImage})`, // taustakuva ja tumma liukuväri sen päälle
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
                
            }}
        >
        <div className='max-w-6xl mx-auto backdrop-blur-sm mt-6'>

                {/* otsikko */}
                
                <div className='mb-6'>

                    <h1 
                    onClick={() => setCurrentView('dashboard')} // klikkaamalla otsikkoa pääsee dashboard-näkymään
                    className='text-4xl font-bold text-white mb-2 cursor-pointer inline-block'
                    >
                        AtmosPi
                    </h1>

                    <p className='text-slate-300'>
                        Open-Meteo Weather Data Dashboard
                    </p>

                </div>

                {/* navigaatio */}

                <nav className='mb-6 bg-slate-800/50 border border-slate-600 rounded-xl p-2'>
                    <div className='flex flex-wrap gap-2 justify-center'>
                        <button
                            onClick={() => setCurrentView('dashboard')} // asettaa dashboard-näkymän aktiiviseksi buttonilla
                            className={`px-4 py-2 rounded-lg font-medium w-full sm:w-auto transition-colors ${
                                currentView === 'dashboard'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
                            }`}
                        >
                            Dashboard
                        </button>
                        <button
                            onClick={() => setCurrentView('temperature')} // asettaa temperature-näkymän aktiiviseksi
                            className={`px-4 py-2 rounded-lg font-medium w-full sm:w-auto transition-colors ${
                                currentView === 'temperature'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
                            }`}
                        >
                            Temperature
                        </button>
                        <button
                            onClick={() => setCurrentView('humidity')} // asettaa humidity-näkymän aktiiviseksi
                            className={`px-4 py-2 rounded-lg font-medium w-full sm:w-auto transition-colors ${
                                currentView === 'humidity'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
                            }`}
                        >
                            Humidity
                        </button>
                        <button
                            onClick={() => setCurrentView('pressure')} // asettaa pressure-näkymän aktiiviseksi
                            className={`px-4 py-2 rounded-lg font-medium w-full sm:w-auto transition-colors ${
                                currentView === 'pressure'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
                            }`}
                        >
                            Pressure
                        </button>

                        <button
                            onClick={() => setCurrentView('data')} // asettaa data-näkymän aktiiviseksi
                            className={`px-4 py-2 rounded-lg font-medium w-full sm:w-auto transition-colors ${
                                currentView === 'data'
                                    ? 'bg-blue-500 text-white'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-600/50'
                            }`}
                        >
                            Data
                        </button>
                    </div>
                </nav>

                {/* yhteyden tila */}
                <div className='flex items-center justify-between mb-6 bg-slate-800/50 border border-slate-700 rounded-xl px-6 py-3'>
                    <div className='flex items-center gap-2 text-slate-300'>
                        <Activity className='w-5 h-5' />
                        <span>
                            {locationName} ({coords.lat}, {coords.lon}) — {formatTime()}
                        </span>
                    </div>

                    <div className='flex items-center gap-3'>
                         {/* refresh now -nappi */}
                        <button
                            onClick={fetchWeather}
                            className='flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/20 text-blue-300 hover:bg-blue-500/40 transition'
                        >
                            {isLoading && (
                                <span className="w-4 h-4 border-2 border-blue-300 border-t-transparent rounded-full animate-spin"></span>
                            )}
                            Refresh Now
                        </button>


                        {isConnected ? (
                               <div className='flex items-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 text-green-400'>
                                   <Wifi className='w-5 h-5' />
                                   <span className='text-sm font-medium'>Connected</span>
                              </div>
                         ) : (
                            <div className='flex items-center gap-2 px-4 py-2 rounded-lg bg-red-500/20 text-red-400'>
                                 <WifiOff className='w-5 h-5' />
                                  <span className='text-sm font-medium'>Disconnected</span>
                             </div>
                          )}
                     </div>
                </div>

                    {/* Virheilmoitus */}
                    {errorMessage && (
                        <div className='mb-4 px-4 py-2 bg-red-500/20 text-red-300 border border-red-500/30 rounded-lg'>
                            {errorMessage}
                        </div>
                    )}


                {/* Näkymät - näytetään yksi kerrallaan */}

                {currentView === 'dashboard' && <DashboardView sensorData={sensorData} historicalData={historicalData} setCurrentView={setCurrentView} />}
                {currentView === 'temperature' && <TemperatureView sensorData={sensorData} historicalData={historicalData} />}
                {currentView === 'humidity' && <HumidityView sensorData={sensorData} historicalData={historicalData} />}
                {currentView === 'pressure' && <PressureView sensorData={sensorData} historicalData={historicalData} />}
                {currentView === 'data' && <DataView historicalData={historicalData} />}
            </div>
        </div>
    );
}


export default AtmosPiApp;