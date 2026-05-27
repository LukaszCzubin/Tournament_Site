import { CalendarDays } from 'lucide-react';
import { MapPin } from 'lucide-react';
import { User } from 'lucide-react';
import { Trophy } from 'lucide-react';

function Card({
  title = "Pokemon",
  image = "./src/assets/pokemon-logo.webp",
  date = "20.05.2026r.",
  place = "Pszczyna",
  players = "8000",
  prize = "$20 000",
  onJoin
} = {}) {
    return (

        <div className="Card">
            <div className="image_cont">
                <img src={image} alt={title} />
            </div>
            <div className="card_title">
                <h1>{title}</h1>
            </div>
            <div className="card_cont">
            <div className="card_info">
                <div className="card_date">
                    <CalendarDays style={{color:'#848695',padding:'0 10px 0 0'}}/>
                    <p>{date}</p>
                </div>
                <div className="card_place"> 
                    <MapPin style={{color:'#848695',padding:'0 10px 0 0'}}/>
                    <p>{place}</p>
                </div>
            </div>
            <hr />
            <div className="card_row">
                <div className="card_players">
                    <div className="players_title">
                        <p>Player count</p>
                    </div>
                    <div className="players">
                        <User style={{color:'#848695'}}/>
                        <p>{players}</p>
                    </div>
                </div>
                <div className="card_prizepool">
                    <div className="prize_title">
                        <p>Prize count</p>
                    </div>
                    <div className="prize">
                        <Trophy style={{color:'#848695'}}/>
                        <p>{prize}</p>
                    </div>
                </div>
            </div>
            <div className="card_button">
                <button onClick={onJoin}>JOIN</button>
            </div>
            </div>

            
        </div>
    )
}
export default Card