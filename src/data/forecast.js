const request = require("request")
const forecast = (latitude,longitude,callback) => {
    const url = "http://api.weatherapi.com/v1/current.json?key=a505d39df920403bad4131644252911&q="+latitude + "," + longitude
    request ({url , json : true} , (error , response) => {
        if (error) {
            callback ( "Error while connecting to Weather Api service" , undefined )
        } else if (response.body.error){
            callback (response.body.error.message , undefined )
        }else {
            callback (undefined ,"\nCountry: "+response.body.location.name + "\n"
            + "Temperature: "+ response.body.current.temp_c )
        }
    })
      }

    module.exports = forecast

