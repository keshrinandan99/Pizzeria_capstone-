import mongoose from 'mongoose'

const ingredientSchema= new mongoose.model({
    id:{
        type:Number,
        required:true,
        trim:true
    },
    iname:{
        type:String,
        required:true,
        trim:true
    },

},
{_id:false}

)

const pizzaSchema=new mongoose.model({
    pid:{
        type:Number,
        required:true,
        unique:true
    },
    type:{
        type:String,
        required:true,
        enum:["veg","nonveg"]
    },
    price:{
        type:Number,
        required:true,
        min:0
    },
    name:{
        type:String,
        required:true,
        trim:true
    },
    image:{
        type:String,
        required:true

    },
    description:{
        type:String,
        requried:true
    },
    ingredients:{
        type:[ingredientSchema],
        default:[]
    },
    toppings:[
        {
            type:mongoose.Schema.Types.ObjectId,
            ref:"Toppings"
        }
    ]

},{timestamps:true})

export const Pizza=mongoose.model("Pizzas",pizzaSchema);