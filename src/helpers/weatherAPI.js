import Swal from 'sweetalert2'

export const searchCities = async (term) => {
    try {
        const response = await fetch(`http://api.weatherapi.com/v1/search.json?lang=pt&key=${import.meta.env.VITE_TOKEN}&q=${term}`)
        if (!response.ok) throw new Error('City not found!')
        const data = await response.json()
        // console.log(data)
        return data
    }
    catch (error) {
        Swal.fire({
            icon:'error',
            title:'ERROR!',
            text: error.message
        })
    }
};


export const getWeatherByCity = async (cityURL) => {
//   seu código aqui
    try {
        const response = await fetch(`http://api.weatherapi.com/v1/current.json?lang=pt&key=${import.meta.env.VITE_TOKEN}&q=${cityURL}`)
        if (!response.ok) throw new Error ('URL not found!')
        const data = await response.json();
        return {
            temp: data.current.temp_c,
            condition: data.current.condition.text,
            icon: data.current.condition.icon,
        }
    }
    catch (error) {
        Swal.fire({
            icon:'error',
            title:'ERROR!',
            text: error.message
        })
    }
};

export const getWeatherForecastBy7Days = async (cityURL) => {
    try {
        const response = await fetch(`http://api.weatherapi.com/v1/forecast.json?lang=pt&key=${import.meta.env.VITE_TOKEN}&q=${cityURL}&days=7`)
        if (!response.ok) throw new Error ('Weather forecast not found.')

        const data = await response.json() 
        const dataFormated = data.forecast.forecastday.map((item) => ({
            date: item.date,
            maxTemp: item.day.maxtemp_c,
            minTemp: item.day.mintemp_c,
            condition: item.day.condition.text,
            icon: item.day.condition.icon,
        }))
        return dataFormated;
    }
    catch (error) {
        console.log(error.message)
    }
}

getWeatherForecastBy7Days('recife-pernambuco-brazil');