// noudetaan säädata ulkoisesta API:sta
// tämä on funktio, jota käytetään src/App.jsx:ssä säädatan hakemiseen

export async function fetchWeatherData(lat, lon) {
    const url =
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,pressure_msl`;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Weather API error");

    return res.json();
}
