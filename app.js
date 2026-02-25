

// Récupérer la méteo
// Afficher la météo 

let place = "maroc";
let meteo;

window.addEventListener("load",()=>{
  requete("argenteuil");
})


function requete(place){
  let API_KEY = "8GXQY9VRM2YFW7ZK56ZYNE9EY";
  fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${place}?key=${API_KEY}`)
.then((response)=>response.json())
.then((data)=>{
  meteo = data;
  console.log(meteo);
  displayMeteo(meteo);
  logo.src = tabId(meteo.currentConditions.icon);
});



}


let temperature = document.querySelector(".temperature");
let city = document.querySelector(".city-name");
let logo = document.querySelector(".logo");


function displayMeteo(meteo){
  temperature.textContent = toCelsius(meteo.currentConditions.temp) + " °C";
  city.textContent = meteo.address;
}

function toCelsius(far){
  return Math.floor (((far - 32) / (9/5) )* 100)/ 100;
}

function tabId(id){
  let src;
  switch(id){
    case "clear-day":
    return src = "WeatherIcons/SVG/1st Set - Color/clear-day.svg";
    case "clear-night":
    return src = "WeatherIcons/SVG/1st Set - Color/clear-night.svg";
    case "cloudy":
    return src = "WeatherIcons/SVG/1st Set - Color/cloudy.svg";
    case "fog":
    return src = "WeatherIcons/SVG/1st Set - Color/fog.svg";
    case "hail":
    return src = "WeatherIcons/SVG/1st Set - Color/hail.svg";
    case "partly-cloudy-day":
    return src = "WeatherIcons/SVG/1st Set - Color/partly-cloudy-day.svg";
    case "partly-cloudy-night":
    return src = "WeatherIcons/SVG/1st Set - Color/partly-cloudy-night.svg";
    case "rain-snow-showers-day":
    return src = "WeatherIcons/SVG/1st Set - Color/rain-snow-showers-day.svg";
    case "rain-snow-showers-night":
    return src = "WeatherIcons/SVG/1st Set - Color/rain-snow-showers-night.svg";
    case "rain-snow":
    return src = "WeatherIcons/SVG/1st Set - Color/rain-snow.svg";
    case "rain":
    return src = "WeatherIcons/SVG/1st Set - Color/rain.svg";
    case "showers-day":
    return src = "WeatherIcons/SVG/1st Set - Color/showers-day.svg";
    case "showers-night":
    return src = "WeatherIcons/SVG/1st Set - Color/showers-night.svg";
    case "sleet":
    return src = "WeatherIcons/SVG/1st Set - Color/sleet.svg";
    case "snow-showers-day":
    return src = "WeatherIcons/SVG/1st Set - Color/snow-showers-day.svg";
    case "snow-showers-night":
    return src = "WeatherIcons/SVG/1st Set - Color/snow-showers-night.svg";
    case "snow":
    return src = "WeatherIcons/SVG/1st Set - Color/snow.svg";
    case "thunder-rain":
    return src = "WeatherIcons/SVG/1st Set - Color/thunder-rain.svg";
    case "thunder-showers-day":
    return src = "WeatherIcons/SVG/1st Set - Color/thunder-showers-day.svg";
    case "thunder-showers-night":
    return src = "WeatherIcons/SVG/1st Set - Color/thunder-showers-night.svg";
    case "thunder":
    return src = "WeatherIcons/SVG/1st Set - Color/thunder.svg";
    case "wind":
    return src = "WeatherIcons/SVG/1st Set - Color/wind.svg";
  }
}



let choose = document.querySelector("#city-choice");

choose.addEventListener("keyup",(e)=>{
  if (e.code == "Enter"){

    place = choose.value;
    choose.value = "";
    requete(place);



    
  }
})