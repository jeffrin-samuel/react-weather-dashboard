import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

import './InfoBox.css';
import { getWeatherImgUrl } from './helper';

//Material UI Icons (Weather Icons)
import AcUnitIcon from '@mui/icons-material/AcUnit';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';


export default function InfoBox( {info} ){

    const weatherImgUrl = getWeatherImgUrl(info.temp, info.humidity);

    return(
    <div className="InfoBox">
        
        <div className="cardContainer">

            <Card sx={{ maxWidth: 345 }}>
                <CardMedia
                    sx={{ height: 160 }}
                    image={weatherImgUrl}
                    title="green iguana"
                />
                <CardContent>
                    <Typography gutterBottom variant="h5" component="div">
                    {info.city}  

                    {  //Using Ternanry Operator to show the correct weather icons

                        info.humidity > 80 
                          ? <ThunderstormIcon />
                          : info.temp > 20 
                          ? <SunnyIcon />
                          : <AcUnitIcon />
                    }

                    </Typography>
                    <Typography variant="body2" sx={{ color: 'text.secondary' }} component='span'>
                        <p> Temperature: {info.temp}&deg; C </p>
                        <p> Humidity: {info.humidity} </p>
                        <p> Max Temp: {info.tempMax}&deg; C </p>
                        <p> Min Temp: {info.tempMin}&deg; C </p>
                        <p>The weather can be described as <i> {info.weather} </i> and feels like {info.feelsLike}&deg; C </p>
                    
                    </Typography>
                </CardContent>
            </Card>
        </div>

    </div>
    )
}