import { useState, useEffect } from 'react';
import timezones from "../data/timezone.json";
import AnalogClock from './AnalogClock';

const Greeting = () => {
    const [utc, setUTC] = useState((new Date()).getUTCHours());
    const [morningCity, setMorCity] = useState(null);
    const [morningCountry, setMorCountry] = useState(null);

    useEffect(() => {
        const utcClock = setInterval(() => {
            setUTC((new Date()).getUTCHours());
        }, 60000);
        return () => clearInterval(utcClock);
    }, []);

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect, react-hooks/immutability
        setMorCity(getMorCityName(utc).name);
        setMorCountry(getMorCityName(utc).country);
    }, [utc]);

    function getMorCityName(utcH) {
        const cities = timezones[0].cities[(18 - utcH + 24) % 24].cityCountry;
        return cities[Math.floor(Math.random() * cities.length)];
    }

    return (
        <div className='header'>
            <AnalogClock />
            <div id='greet'>Good Morning
                {morningCountry && <img
                    src={`/source/flags/${morningCountry.toLowerCase()}.svg`}
                    alt={morningCountry}
                    className="flag"
                />}{morningCity}</div>
        </div>
    );
};

export default Greeting;