
import { Thermometer, Droplets, Gauge, Database, SquareMenu } from 'lucide-react';

// Dashboard-näkymä

export default function DashboardView({ sensorData, historicalData, setCurrentView }) { // otetaan sensorData, historicalData ja setCurrentView vastaan propseina,
                                                                                        // eli React lähettää nämä arvot tälle komponentille, viedään DashboardView-komponentti
    return (
        <div>
            <h2 className='text-3xl font-bold text-white mb-6 flex items-center gap-3'>
                <SquareMenu className='w-8 h-8 text-green-400' />
                Dashboard
            </h2>
            
            {/* Kortit */}
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8'>
                {/* Lämpötila */}
                <button
                    onClick={() => setCurrentView('temperature')}
                    className='bg-linear-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-2xl p-8 text-left w-full hover:brightness-140 transition'
                >
                
                    <div className='flex items-center justify-between mb-4'>
                        <span className='text-orange-300 text-sm font-medium'>Temperature</span>
                        <Thermometer className='w-6 h-6 text-orange-400' />
                    </div>
                    <div className='text-4xl font-bold text-white mb-1'>
                        {sensorData.temperature} °C
                    </div>
                </button>

                {/* Kosteus */}
                <button
                    onClick={() => setCurrentView('humidity')}
                    className='bg-linear-to-br from-blue-500/20 to-cyan-500/20 
                            border border-blue-500/30 rounded-2xl p-8 
                            text-left w-full hover:brightness-140 transition'
                >
                    <div className='flex items-center justify-between mb-4'>
                        <span className='text-blue-300 text-sm font-medium'>Humidity</span>
                        <Droplets className='w-6 h-6 text-blue-400' />
                    </div>

                    <div className='text-4xl font-bold text-white mb-1'>
                        {sensorData.humidity} %
                    </div>
                </button>


                {/* Ilmanpaine */}
                <button
                    onClick={() => setCurrentView('pressure')}
                    className='bg-linear-to-br from-purple-500/20 to-pink-500/20 
                            border border-purple-500/30 rounded-2xl p-8 
                            text-left w-full hover:brightness-140 transition'
                >
                    <div className='flex items-center justify-between mb-4'>
                        <span className='text-purple-300 text-sm font-medium'>Pressure</span>
                        <Gauge className='w-6 h-6 text-purple-400' />
                    </div>

                    <div className='text-4xl font-bold text-white mb-1'>
                        {sensorData.pressure} hPa
                    </div>
                </button>

            </div>

            {/* Historiataulukko */}
            <div className='bg-slate-800/50 border border-slate-700 rounded-2xl p-6'>
                <h3 className='text-2xl font-bold text-white mb-6 flex items-center gap-2'>
                    <Database className='w-6 h-6' />
                    Latest readings
                </h3>
                <div className='overflow-x-auto'>
                    <table className='min-w-max w-full text-left table-fixed'>
                        <thead>
                            <tr className='border-b border-slate-700'>
                                <th className='pb-3 text-slate-400 font-medium'>ID</th>
                                <th className='pb-3 text-slate-400 font-medium'>Date</th>
                                <th className='pb-3 text-slate-400 font-medium'>Time</th>
                                <th className='pb-3 text-slate-400 font-medium'>Temperature</th>
                                <th className='pb-3 text-slate-400 font-medium'>Humidity</th>
                                <th className='pb-3 text-slate-400 font-medium'>Pressure</th>
                            </tr>
                        </thead>
                        <tbody>
                            {historicalData.slice(0, 8).map((row, index) => (
                                <tr key={index} className='border-b border-slate-700/50'>
                                    <td className='py-3 text-slate-300'>
                                        <span className='hidden sm:inline'>{row.id?.slice(0, 8) ?? '-'}...</span>
                                        <span className='inline sm:hidden'>{row.id?.slice(0, 3) ?? '-'}...</span>
                                    </td>
                                    <td className='py-3 text-slate-300 whitespace-nowrap'>{new Date(row.timestamp).toLocaleDateString('fi-FI')}</td>
                                    <td className='py-3 text-slate-300 whitespace-nowrap'>{new Date(row.timestamp).toLocaleTimeString('fi-FI', {
                                        hour: '2-digit',
                                        minute: '2-digit'
                                        })}
                                    </td>
                                    <td className='py-3 text-orange-400 font-medium whitespace-nowrap'>{row.temperature}°C</td>
                                    <td className='py-3 text-blue-400 font-medium whitespace-nowrap'>{row.humidity}%</td>
                                    <td className='py-3 text-purple-400 font-medium whitespace-nowrap'>{row.pressure} hPa</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}