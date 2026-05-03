const mongoose = require("mongoose")

async function connectDb() {
    await mongoose.connect('mongodb://localhost:27017/').then(()=>{
        console.log('Connected to MongoDb')
    })
    .catch((err)=>{
        console.log( "failed to connect MongoDb", err)
    })
}



module.exports = connectDb