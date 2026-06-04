// For detailed notes (Architecture, Component Design, Async/Await & Error Handling), refer learning-notes.md 

import { useState } from 'react';

import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Alert from '@mui/material/Alert';

import './SearchBox.css';

import { getCoordinates } from './helper';

export default function SearchBox( {updateWeather} ){

    let [city, setCity] = useState("");

    let [error, setError] = useState("");

    let handleChange = (event) => {
        let newVal = event.target.value;

        setCity(newVal);
    }


   let handleSubmit = async(event) => {
    event.preventDefault();

    try {
        let weatherObj = await getCoordinates(city);  // if this fails — error caught (Calls the helper function)
                                                     // getWeatherInfo (Another helper func) errors bubble up too 

        updateWeather(weatherObj); //Indirectly updates parent's state variable 

        setCity("");             // only runs if everything succeeded (clears the input field)
        setError("");            // clear error on success (if previously displayed due to any error)

    } catch(err) {
        console.error("Error: ", err.message);      // catches ALL errors from entire chain
        setError(err.message);
    }
}
  

    return(
        <div className="SearchBox">

            <form onSubmit={handleSubmit}>

                <TextField
                    id="city"
                    label="City Name"
                    variant="outlined"
                    onChange={handleChange}
                    value={city}
                    required
                    sx={{
                        input: {
                            color: "white",
                        },
                        label: {
                            color: "white",
                        },
                        "& .MuiOutlinedInput-root": {
                            "& fieldset": {
                                borderColor: "white",
                            },
                            "&:hover fieldset": {
                                borderColor: "white",
                            },
                            "&.Mui-focused fieldset": {
                                borderColor: "white",
                            },
                        },
                    }}
                />  <br/><br/>

                 <Button variant="contained" type="submit">  
                    Send  
                 </Button>

            </form>

            {error && <Alert severity="error"> {error} </Alert>}
        </div>
    )
}