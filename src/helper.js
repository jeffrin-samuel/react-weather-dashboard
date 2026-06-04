//Vite uses import.meta.env
let GEO_API_URL = import.meta.env.VITE_GEO_API_URL;
let WEATHER_API_URL = import.meta.env.VITE_WEATHER_API_URL;
let API_KEY = import.meta.env.VITE_API_KEY;

let getCoordinates = async( city ) => {
    let response = await fetch(`${GEO_API_URL}?q=${city}&appid=${API_KEY}`);

    if(!response.ok) {
        throw new Error("Failed to reach Geocoding API!"); // network/server error
    }

    let jsonResponse = await response.json();

    if(!jsonResponse.length) {
    throw new Error("City not found!");  // thrown here (Error bubbles up ↑)
    }        

    let lat = jsonResponse[0].lat;
    let lon = jsonResponse[0].lon;

    console.log("Info gathered from Geocoding API");
    console.log(`Latitude of ${city}: `, lat);
    console.log(`Longitude of ${city}: `, lon);  

    let weatherObj = await getWeatherInfo(city, lat, lon);    // errors here also bubble up ↑
    return weatherObj;

}



let getWeatherInfo = async(city, lat, lon) => {
    let response = await fetch(`${WEATHER_API_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);

    if(!response.ok) {
        throw new Error("Weather fetch failed!"); //thrown here (Error bubbles up ↑)
    } 

    let jsonResponse = await response.json();

    console.log(jsonResponse);

    let resultObj = {
        city : city,
        temp : jsonResponse.main.temp,
        tempMin : jsonResponse.main.temp_min,
        tempMax : jsonResponse.main.temp_max,
        humidity: jsonResponse.main.humidity,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
    }

    console.log(resultObj);

    return resultObj;
}


let getWeatherImgUrl = (temp, humidity) => {
    const HOT_WEATHER_IMG_URL='https://static.toiimg.com/thumb/msid-124470964,imgsize-652410,width-400,height-225,resizemode-72/image-used-for-representative-purpose-only.jpg';
    const COLD_WEATHER_IMG_URL = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZ3OjnEU9pBBcBILssiuxwAH7i8pBLD5urrA&s';
    const RAINY_WEATHER_IMG_URL = 'https://img.magnific.com/free-photo/weather-effects-composition_23-2149853295.jpg';

    return humidity > 80 ? RAINY_WEATHER_IMG_URL : temp > 20 ? HOT_WEATHER_IMG_URL : COLD_WEATHER_IMG_URL;
}


export {getCoordinates, getWeatherImgUrl};
