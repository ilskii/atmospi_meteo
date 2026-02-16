
import { Gauge } from 'lucide-react';
import '../utils/chartConfig'
import ChartWrapper from '../components/ChartWrapper';
import { buildChartData } from '../utils/buildChartData';
import { THEME_COLORS } from '../utils/constants';

// Pressure-näkymä

export default function PressureView({ sensorData, historicalData }) { // otetaan sensorData ja historicalData propseina, viedään PressureView-komponentti

    const now = new Date(); // määritetään nykyhetki

    const last24h = historicalData.filter( // suodatetaan viimeisen 24 tunnin data
        row => now - row.timestamp <= 24 * 60 * 60 * 1000
    ); 

    const press = last24h.map(row => row.pressure); // otetaan lämpötilat taulukkoon

    const minPress = press.length ? Math.min(...press) : null; // lasketaan minimi

    const maxPress = press.length ? Math.max(...press) : null; // lasketaan maksimi

    const avgPress = press.length // lasketaan keskiarvo
        ? Math.round(press.reduce((sum, t) => sum + t, 0) / press.length)
        : null;

    return (
        <div>
            <h2 className='text-3xl font-bold text-white mb-6 flex items-center gap-3'>
                <Gauge className='w-8 h-8 text-purple-400' />
                Pressure details
            </h2>

            <div className='grid grid-cols-1 md:grid-cols-2 gap-6'>
                {/* Nykyinen ilmanpaine */}
                <div className='bg-linear-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-2xl p-8'>
                    <h3 className='text-purple-300 text-lg font-medium mb-4'>Current Pressure</h3>
                        <div className='text-7xl font-bold text-white'>
                            {sensorData.pressure} hPa
                        </div>
                        <div className='text-purple-300/60 text-2xl mt-4'>
                            {sensorData.pressure > 1019 ? 'High' : sensorData.pressure > 1010 ? 'Normal' : 'Low'} {/* arvio ilmanpaineen tilasta*/}
                        </div>
                </div>

                {/* Lisätietoja */}
                <div className='bg-slate-800/50 border border-slate-700 rounded-2xl p-8'>
                    <h3 className='text-slate-300 text-lg font-medium mb-8'>Additional Info</h3>
                    <div className= 'grid grid-cols-3'>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Min</div>
                            <div className='text-white text-2xl font-semibold'>
                                {minPress !== null ? `${minPress} hPa` : '-'}
                            </div>
                        </div>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Max</div>
                            <div className='text-white text-2xl font-semibold'>
                                {maxPress !== null ? `${maxPress} hPa` : '-'}
                            </div>
                        </div>
                        <div>
                            <div className='text-slate-400 text-sm'>24h Average</div>
                            <div className='text-white text-2xl font-semibold'>
                                {avgPress !== null ? `${avgPress} hPa` : '-'}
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
                        data={buildChartData(historicalData, 'pressure', THEME_COLORS.pressure)}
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