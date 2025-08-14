import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import {Typography} from '@mui/material';

export default function InfoBox({info}){
    
    
    const HOT_URL="https://images.unsplash.com/photo-1737142928492-13e7b0efe912?q=80&w=1888&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
    const COLD_URL="https://plus.unsplash.com/premium_photo-1668792545129-72d876248c1b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8Q09MRCUyMElNQUdFfGVufDB8fDB8fHww";
    const RAIN_URL="https://plus.unsplash.com/premium_photo-1661715319384-437cc4d1bbfc?q=80&w=1887&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

    return(
        <div className="InfoBox">
      
            <div className="cardContainer">
            <Card sx={{ maxWidth: 345 }}>
              <CardMedia
                sx={{ height: 140 }}
                image={
                  info.humidity >80
                  ? RAIN_URL
                  :info.temp >15
                  ?HOT_URL
                  :COLD_URL
                }
                title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}
          
        </Typography>
        <Typography variant="body2"  color="text.secondary" component={"span"} >
            <div>temprature={info.temp}&deg;C</div>
            <div>Humidity={info.humidity}</div>
            <p>temprature={info.temp}</p>
            <p>temp Min={info.tempMin}</p>
            <p>temp Max={info.tempMax}</p>
            <p>The weathetr can be described as <i>{info.weather}</i> and feelslike={info.feelsLike}&deg;C</p>

        </Typography>
      </CardContent>
      
    </Card>
    </div>
    </div>
    );
};