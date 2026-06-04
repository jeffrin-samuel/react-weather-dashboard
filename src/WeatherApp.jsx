// For detailed notes (Architecture, Component Design, Async/Await & Error Handling), refer learning-notes.md

import { useState, useEffect } from 'react'

import InfoBox from './InfoBox'
import SearchBox from './SearchBox'

import { getCoordinates } from './helper'

export default function WeatherApp(){
    let [weatherInfo, setWeatherInfo] = useState( {} );
    
    //Display the latest weather of Mumbai City as the initial data
    useEffect(() => { 
        async function getInitialWeatherData(){    
            let initialWeatherObj = await getCoordinates("Mumbai");
            setWeatherInfo(initialWeatherObj)
        }
        getInitialWeatherData();
    }, []);

    
    //This func will be passed as a prop to child component - SearchBox.jsx
    let updateWeather = ( weatherObj ) => {
        setWeatherInfo(weatherObj);
    }

    return(
        <div>
            <h2 style={{padding:"20px 20px"}}> Weather Dashboard </h2>
            <SearchBox updateWeather = {updateWeather} />
            <InfoBox info={weatherInfo}/>
        </div>
    )
}

