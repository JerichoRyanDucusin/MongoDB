require('dotenv').config();
const express =require('express')
const mongoose =require('mongoose')
const cors = require('cors')

const app = express();
app.use(cors());//allows the angular app to use API to communicate
app.use(express.json());//to be able to use json file to the database

//connecting to mongodb using the MONGODB_URI


mongoose.connect(process.env.MONGODB_URI)

const Pokemon = mongoose.model('Pokemon', new mongoose.Schema(
{
    name: String,
    type: String,
    level: Number,
    nature: String
})) //all of this is attribute

//API Endpoints for the application
app.post('/api/pokemon',async(req,res) => {
    const pokemon = new Pokemon(req.body);
    await pokemon.save();
    res.status(201).send(pokemon);
    console.log("Added new Pokemon:",pokemon)//add a text or message

});// getting

app.get('api/pokemon',async(req,res)=>{
    const list = await Pokemon.find();
    res.send(list);
    console.log("Fetch a Pokemon",pokemon)// 
}); // reading

app.listen(3000,()=>console.log('API is running on port 3000'))