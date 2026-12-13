import Swal from 'sweetalert2'

export const searchCities = async (term) => {
    try {
        const response = await fetch(`http://api.weatherapi.com/v1/search.json?lang=pt&key=${import.meta.env.VITE_TOKEN}&q=${term}`)
        if (!response.ok) throw new Error('City not found!')
        const data = await response.json()
        console.log(data)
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

export const getWeatherByCity = (/* cityURL */) => {
//   seu código aqui
};
