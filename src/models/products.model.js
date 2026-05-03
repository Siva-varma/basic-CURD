const mongoose = require("mongoose")

const productSchema = new mongoose.Schema({
    name:String,
    price:Number,
    description:String,
    category:String,
    stock:Number
},{
    timestamps:true
})


const productsModel = mongoose.model("products", productSchema)

module.exports = productsModel