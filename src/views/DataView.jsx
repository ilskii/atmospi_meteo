
import { useState } from 'react';
import { Database } from 'lucide-react';

// Data-näkymä

export default function DataView({ historicalData }) { // otetaan historicalData propsina, viedään DataView-komponentti

    const [startDate, setStartDate] = useState(''); // Aloituspäivämäärä suodattimelle
    const [endDate, setEndDate] = useState(''); // Loppupäivämäärä suodattimelle

    // Suodatetaan data valittujen päivämäärien perusteella
    const filteredData = historicalData.filter((row) => { // käydään läpi jokainen rivi historicalData-taulukosta
        if (!startDate && !endDate) return true; // Jos kumpaakaan päivämäärää ei ole asetettu, näytetään kaikki rivit

        const rowDate = new Date(row.timestamp); // Muunnetaan rivin aikaleima rowDate-objektiksi

        // Muodostetaan alku- ja loppupäivä
        const start = startDate ? new Date(startDate) : null;
        const end = endDate ? new Date(endDate + 'T23:59:59') : null;

        if (start && rowDate < start) return false; // Jos rivin päivämäärä on ennen aloituspäivämäärää, sitä ei näytetä
        if (end && rowDate > end) return false; // Jos rivin päivämäärä on loppupäivän jälkeen, sitä ei näytetä

        return true;
    });

    return (
        <div>
            <div className='flex gap-6 mb-6 justify-center'>
                
                <div>
                    <label className='block text-slate-400 text-lg mb-1 text-center'>Set Start Date</label>
                    <input
                        type='date'
                        value={startDate}
                        onChange={(e) => setStartDate(e.target.value)}
                        className='bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white hover:border-blue-500 transition'
                    />
                </div>

                <div>
                    <label className='block text-slate-400 text-lg mb-1 text-center'>Set End Date</label>
                    <input
                        type='date'
                        value={endDate}
                        onChange={(e) => setEndDate(e.target.value)}
                        className='bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white hover:border-blue-500 transition'
                    />
                </div>

                <button
                    onClick={() => { setStartDate(''); setEndDate(''); }} // Nollaa päivämääräsuodattimet
                    className='self-end px-4 py-2 bg-red-900 text-white rounded-lg hover:bg-red-500 transition'
                >
                    Clear Filters

                </button>

                
            </div>

            <div className='bg-slate-800/50 border border-slate-700 rounded-2xl p-6 mt-4'>
                <h3 className='text-2xl font-bold text-white mb-6 flex items-center gap-2'>
                    <Database className='w-6 h-6 text-green-400'/>
                    All readings
                </h3>
                <div className='overflow-x-auto'>
                    <table className='w-full text-left table-fixed min-w-max'>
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
                            {filteredData.map((row, index) => (
                                <tr key={index} className='border-b border-slate-700/50'>
                                    <td className='py-3 text-slate-300'>
                                        <span className='hidden sm:inline'>{row.id}</span>
                                        <span className='inline sm:hidden'>{row.id.slice(0, 3)}...</span>
                                    </td>
                                    <td className='py-3 text-slate-300'>
                                        {new Date(row.timestamp).toLocaleDateString('fi-FI')}
                                    </td>
                                    <td className='py-3 text-slate-300'>
                                        {new Date(row.timestamp).toLocaleTimeString('fi-FI', {
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </td>
                                    <td className='py-3 text-orange-400 font-medium'>{row.temperature}°C</td>
                                    <td className='py-3 text-blue-400 font-medium'>{row.humidity}%</td>
                                    <td className='py-3 text-purple-400 font-medium'>{row.pressure} hPa</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}