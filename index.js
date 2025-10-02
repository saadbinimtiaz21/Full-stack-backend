//here the app is production ready 
import { configDotenv } from 'dotenv'
configDotenv()
// require('dotenv').config();
import express from 'express'
const app=express()
const port=3010

// get response and connect 
app.get('/',(req,res) => {
    res.send('hello world')
})

app.get('/youtube' , (re,res) =>{
    res.send('saadbinimtiaz1')
})
//tip!! whenever you create new server you have to restart the production server
app.get('/login' , (req , res)=>{
    res.send('<h1>you are login to page</h1>')
})
app.get('/twitter' , (req ,res)=>{
    res.send('<h2>directing to twitter</h2>')
})
// now to listen that request coming is open for invite
app.listen(process.env.PORT ,() => {
    console.log(`Example app is listening ${port}`)
})



// console.log("Saad is learning node js with express")