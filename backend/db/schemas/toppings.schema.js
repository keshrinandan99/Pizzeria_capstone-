import mongoose from 'mongoose'


const toppingsSchema=new mongoose.Schema({
    tid:{
        type:Number,
        required:true,
        unique:true
    },
    tname:{
        type:String,
        required:true,
        trim:true
    },
    price:{
        type:Number,
        required:true,
        min:0
    },
    image:{
        type:String,
        required:true
    }
})

export const Toppings=mongoose.model("Toppings",toppingsSchema)