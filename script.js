async function zoekWeer() {
  const stad = document.getElementById("stadInput").value;
  const resultaat = document.getElementById("resultaat");

  if (stad === "") {
    resultaat.textContent = "Vul eerst een stad in";
  } else {
    resultaat.textContent = "Even laden...";

    const stadUrl = "https://geocoding-api.open-meteo.com/v1/search?name=" + stad + "&count=1&language=nl&format=json";

    const stadAntwoord = await fetch(stadUrl);
    const stadData = await stadAntwoord.json();
    if (!stadData.results) {
  resultaat.textContent = "Stad niet gevonden";
  return;
}

    const latitude = stadData.results[0].latitude;
    const longitude = stadData.results[0].longitude;
    const naam = stadData.results[0].name;

    const weerUrl = "https://api.open-meteo.com/v1/forecast?latitude=" + latitude + "&longitude=" + longitude + "&current_weather=true";

    const weerAntwoord = await fetch(weerUrl);
    const weerData = await weerAntwoord.json();

    const temperatuur = weerData.current_weather.temperature;

    resultaat.textContent = "Het is " + temperatuur + " graden in " + naam;
  }
}