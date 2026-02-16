
import { Thermometer } from 'lucide-react';
import '../utils/chartConfig'
import ChartWrapper from '../components/ChartWrapper';
import { buildChartData } from '../utils/buildChartData';
import { THEME_COLORS } from '../utils/constants';

// Temperature-näkymä

export default function TemperatureView({ sensorData, historicalData }) { // otetaan sensorData ja historicalData propseina, viedään TemperatureView-komponentti

    const now = new Date(); // määritetään nykyhetki

    const last24h = historicalData.filter( // suodatetaan viimeisen 24 tunnin data
        row => now - row.timestamp <= 24 * 60 * 60 * 1000
    ); 

    const temps = last24h.map(row => row.temperature); // otetaan lämpötilat taulukkoon

    const minTemp = temps.length ? Math.min(...temps) : null; // lasketaan minimi

    const maxTemp = temps.length ? Math.max(...temps) : null; // lasketaan maksimi

    const avgTemp = temps.length  // lasketaan keskiarvo
        ? Math.round(temps.reduce((sum, t) => sum + t, 0) / temps.length)
        : null;
        
    return (
        <div>
            <h2 className='text-3xl font-bold text-white mb-6 flex items-center gap-3'>
                <Thermometer className='w-8 h-8 text-orange-400' />
                Temperature details
            </h2>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Nykyinen lämpötila */}
                <div className='bg-linear-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-2xl p-8'>
                    <h3 className='text-orange-300 text-lg font-medium mb-4'>Current Temperature</h3>
                    <div className='text-7xl font-bold text-white'>
                        {sensorData.temperature}°C
                    </div>
                    <div className='text-orange-300/60 text-2xl mt-4'>
                        {((sensorData.temperature * 9/5) + 32).toFixed(1)}°F {/* lämpötila Fahrenheit-asteina */}
                    </div>
                </div>

                {/* Lisätietoja */}
                <div className='bg-slate-800/50 border border-slate-700 rounded-2xl p-8'>
                    <h3 className='text-slate-300 text-lg font-medium mb-8'>Additional Info</h3>
                    <div className='grid grid-cols-3'>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Min</div>
                            <div className='text-white text-2xl font-semibold'>
                                {minTemp !== null ? `${minTemp}°C` : '-'}
                            </div>
                        </div>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Max</div>
                            <div className='text-white text-2xl font-semibold'>
                                {maxTemp !== null ? `${maxTemp}°C` : '-'}
                            </div>
                        </div>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Average</div>
                            <div className='text-white text-2xl font-semibold'>
                                {avgTemp !== null ? `${Math.round(avgTemp)}°C` : '-'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Kaavio */}
            <div className='mt-6 bg-slate-800/50 border border-slate-700 rounded-2xl p-8'>
                <h3 className='text-white text-xl font-semibold mb-4'>24-Hour Temperature Trend</h3>
                {historicalData.length > 0 ? (
                    <ChartWrapper
                        data={buildChartData(historicalData, 'temperature', THEME_COLORS.temperature)}
                    />
                ) : (
                    <div className='h-64 flex items-center justify-center text-slate-500'>
                        No data available.
                    </div>
                )}
            </div>
        </div>
    );
}