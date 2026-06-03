const express = require("express");

const router = express.Router();

const Pizza = require("../models/Pizza");

router.get("/", (req, res) => {

    Pizza.find()

    .then((pizzas) => {

        res.json(pizzas);

    })

    .catch((error) => {

        res.json({
            message: error.message
        });

    });

});

module.exports = router;