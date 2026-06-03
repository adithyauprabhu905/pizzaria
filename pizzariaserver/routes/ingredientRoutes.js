const express = require("express");

const router = express.Router();

const Ingredient = require("../models/Ingredient");

router.get("/", (req, res) => {

    Ingredient.find()

    .then((ingredients) => {

        res.json(ingredients);

    })

    .catch((error) => {

        res.json({
            message: error.message
        });

    });

});

module.exports = router;