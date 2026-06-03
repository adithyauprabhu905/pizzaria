const mongoose = require("mongoose");

const ingredientSchema = new mongoose.Schema({

    id: {
        type: Number
    },

    tname: {
        type: String
    },

    price: {
        type: Number
    },

    image: {
        type: String
    }

});

module.exports = mongoose.model("Ingredient", ingredientSchema);