
// chartConfig.js

// Tämä tiedosto konfiguroi Chart.js-kirjaston asetukset sovellukselle

import { // importataan tarvittavat osat Chart.js:stä

    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
}   from 'chart.js';

ChartJS.register( // rekisteröidään tarvittavat osat Chart.js:ään
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Title,
    Tooltip,
    Filler,
    Legend
);