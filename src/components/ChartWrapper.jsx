
import { color } from 'chart.js/helpers'; // importataan color apufunktio Chart.js:stä
import { Line } from 'react-chartjs-2'; // importataan Line-komponentti react-chartjs-2:sta


// ChartWrapper-komponentti, joka renderöi kaavion annetulla datalla

export default function ChartWrapper({ data }) { // otetaan data propsina
    return (
        <div className="h-64">
            <Line
                data={data}
                options={{
                    responsive: true, // kaavio mukautuu konttinsa kokoon
                    maintainAspectRatio: false, // ei säilytä alkuperäistä kuvasuhdetta
                    scales: { // akselit
                        x: { 
                            ticks: { color: '#94a3b8' }, // x-akselin tekstit
                            grid: { color: '#334155' } // lisätty grid-väri
                        },

                        y: { ticks: { color: '#94a3b8' },
                            grid: { color: '#334155' }

                        },
                    },
                    plugins: {
                        legend: { // legenda on kaavion selite
                            labels: { color: 'white' },
                            display: false // voidaan piilottaa selitteet halutettaessa
                        },
                        tooltip: { // tooltip on työkalu, joka näyttää tietoja pisteistä
                            borderColor: '#334155',
                            borderWidth: 1,
                            backgroundColor: '#1e293b'
                        }
                    }
                }}
            />
        </div>
    );
}