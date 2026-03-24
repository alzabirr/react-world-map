import React, { useState } from 'react';
import './Country.css'
const Country = ({country }) => {
    const [Visited, setVisited] = useState(false);
    
    const handleVisited = ()=>{
        // setVisited(true)
        if(Visited){
            setVisited (false)
        }
        else{
            setVisited(true)
        }
        
        
    }
    return (
        <div className='country'>
            <img src={country.flags.flags.png} alt="country.flags.flags.alt" />
            <h3>Name: {country.name.common}</h3>
            <h3>Population: {country.population.population}</h3>
            <h3>Language: {country.population.population}</h3>
            <h3>Area: {country.area.area}
            {country.area.area > 300000 ? " Big Country": " Small country"}</h3>
            <button onClick={handleVisited}>
                {Visited ? 'visited': 'Not Visited'}
            </button>

        </div>
    );
};

export default Country;