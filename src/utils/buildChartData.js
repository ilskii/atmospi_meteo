
// Funktio, joka rakentaa kaaviodatan annetusta historicalDatasta ja avaimesta

export function buildChartData(historicalData, key, color = 'rgb(249, 115, 22)') { // otetaan vastaan historicalData, avain (esim. 'temperature') ja väri
    const now = new Date();

    const last24h = historicalData.filter( // suodatetaan viimeisen 24 tunnin data
        row => now - row.timestamp <= 24 * 60 * 60 * 1000 // 24 tuntia millisekunteina
    );

    const sortedData = [...last24h].reverse(); // käännetään data niin, että vanhin on ensin

    const colorString = typeof color === 'string' ? color : 'rgb(249, 115, 22)'; // oletusväri oranssi, jos ei ole määritetty
    const bgColor = colorString.replace('rgb', 'rgba').replace(')', ', 0.3)'); // tehdään taustaväristä läpinäkyvä versio

    console.log('Using colors:', { borderColor: colorString, backgroundColor: bgColor });

    return {
        labels: sortedData.map(row => // luodaan x-akselin labelit
            new Date(row.timestamp).toLocaleTimeString('fi-FI', { // muutetaan aikaleima paikalliseksi ajaksi
                hour: '2-digit',
                minute: '2-digit',
            })
        ),
        datasets: [ // luodaan dataset, joka sisältää kaavion piirtämiseen tarvittavat tiedot
            {
                label: key, // datasetin nimi
                data: sortedData.map(row => row[key]), // tuodaan data kyseisellä avaimella
                borderColor: colorString, // viivan väri, käytetään parametrina saatua väriä
                backgroundColor: bgColor, // läpinäkyvä versio taustaväristä
                tension: 0.3, // kaarevuus
                pointRadius: 0 // pisteiden koko
            }
        ]
    }
}