
import { Droplets } from 'lucide-react';
import '../utils/chartConfig'
import ChartWrapper from '../components/ChartWrapper';
import { buildChartData } from '../utils/buildChartData';
import { THEME_COLORS } from '../utils/constants';

// Humidity-näkymä

export default function HumidityView({ sensorData, historicalData }) { // otetaan sensorData ja historicalData propseina, viedään HumidityView-komponentti

    const now = new Date(); // määritetään nykyhetki

    const last24h = historicalData.filter( // suodatetaan viimeisen 24 tunnin data
        row => now - row.timestamp <= 24 * 60 * 60 * 1000
    ); 

    const humid = last24h.map(row => row.humidity).filter(h => typeof h === 'number'); // otetaan lämpötilat taulukkoon

    const minHumid = humid.length ? Math.min(...humid) : null; // lasketaan minimi

    const maxHumid = humid.length ? Math.max(...humid) : null; // lasketaan maksimi

    const avgHumid = humid.length // lasketaan keskiarvo
        ? Math.round(humid.reduce((sum, t) => sum + t, 0) / humid.length)
        : null;

    return (
        <div>
            <h2 className='text-3xl font-bold text-white mb-6 flex items-center gap-3'>
                <Droplets className='w-8 h-8 text-blue-400' />
                Humidity details
            </h2>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Nykyinen kosteus */}
                <div className='bg-linear-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-2xl p-8'>
                    <h3 className='text-blue-300 text-lg font-medium mb-4'>Current Humidity</h3>
                    <div className='text-7xl font-bold text-white mb-2'>
                        {sensorData.humidity}%
                    </div>
                    <div className='text-blue-300/60 text-2xl mt-4'>
                        {sensorData.humidity > 70 ? 'High' : sensorData.humidity > 40 ? 'Normal' : 'Low'} {/* arvio ilmankosteuden tilasta*/}
                    </div>
                </div>

                {/* Lisätietoja */}
                <div className='bg-slate-800/50 border border-slate-700 rounded-2xl p-8'>
                    <h3 className='text-slate-300 text-lg font-medium mb-8'>Additional Info</h3>
                    <div className='grid grid-cols-3'>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Min</div>
                            <div className='text-white text-2xl font-semibold'>
                                {minHumid !== null ? `${minHumid}%` : '-'}
                            </div>
                        </div>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Max</div>
                            <div className='text-white text-2xl font-semibold'>
                                {maxHumid !== null ? `${maxHumid}%` : '-'}
                            </div>
                        </div>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Average</div>
                            <div className='text-white text-2xl font-semibold'>
                                {avgHumid !== null ? `${avgHumid}%` : '-'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Kaavio */}
            <div className='mt-6 bg-slate-800/50 border border-slate-700 rounded-2xl p-8'>
                <h3 className='text-white text-xl font-semibold mb-4'>24-Hour Humidity Trend</h3>
                {historicalData.length > 0 ? (
                    <ChartWrapper
                        data={buildChartData(historicalData, 'humidity', THEME_COLORS.humidity)}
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