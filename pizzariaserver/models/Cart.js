const mongoose = require("mongoose");



const cartSchema = new mongoose.Schema({

    pizzaId: {
        type: String
    },

    pizzaName: {
        type: String
    },

    image: {
        type: String
    },

    type: {
        type: String
    },

    basePrice: {
        type: Number
    },

    quantity: {
        type: Number
    },

    selectedIngredients: [

        {

            tname: {
                type: String
            },

            price: {
                type: Number
            },

            image: {
                type: String
            },

            quantity: {
                type: Number,
                default: 1
            }

        }

    ],

    extraPrice: {
        type: Number
    },

    totalPrice: {
        type: Number
    }

});



module.exports = mongoose.model(

    "Cart",

    cartSchema

);