const express = require('express')
const app = express()
const port = process.env.PORT || 3000
const path = require ("path")
const publicDirectory =  path.join(__dirname , '../public')
app.use (express.static (publicDirectory))
app.set('view engine', 'hbs');
const viewsDirectory = path.join (__dirname , '../views')
app.set('views', viewsDirectory);
const geocode = require('./data/geocode')
const forecast = require('./data/forecast')
app.get('/', (req, res) => {
    res.render('index')
})
app.get('/weather',(req,res)=>{
    if(!req.query.address){
        return res.send({
            error:'You must provide an address'
        })
    }
    geocode(req.query.address,(error,data)=>{
        if(error){
            return res.send({error})
        }
        forecast(data.latitude , data.longitude,(error,forecastData)=>{
            if(error){
                return res.send({error})
            }
            res.send({
                forecast:forecastData,
                location:req.query.address
            })
        })
    })
})

app.listen(port, () => {
    console.log("Server is running on port 3000");
})