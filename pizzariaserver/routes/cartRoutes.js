const express = require("express");

const router = express.Router();

const Cart = require("../models/Cart");



/* =========================================
   GET ALL CART ITEMS
========================================= */

router.get("/", async (req, res) => {

    try {

        const cartItems = await Cart.find();



        res.json(cartItems);

    }

    catch (error) {

        res.json({

            message: error.message

        });

    }

});



/* =========================================
   ADD TO CART
========================================= */

router.post("/", async (req, res) => {

    try {

        const existingItem = await Cart.findOne({

            pizzaName: req.body.pizzaName

        });



        /* SAME PIZZA EXISTS */

        if (existingItem) {



            existingItem.quantity =

            existingItem.quantity + 1;



            existingItem.totalPrice =

            existingItem.totalPrice +

            req.body.totalPrice;



            await existingItem.save();



            return res.json(existingItem);

        }



        /* NEW PIZZA */

        const cartItem = new Cart({

            pizzaId: req.body.pizzaId,

            pizzaName: req.body.pizzaName,

            image: req.body.image,

            type: req.body.type,

            basePrice: req.body.basePrice,

            quantity: req.body.quantity,

            selectedIngredients:

            req.body.selectedIngredients,

            extraPrice: req.body.extraPrice,

            totalPrice: req.body.totalPrice

        });



        const savedItem =

        await cartItem.save();



        res.json(savedItem);

    }

    catch (error) {

        res.json({

            message: error.message

        });

    }

});



/* =========================================
   UPDATE CART ITEM
========================================= */

router.put("/update/:id", async (req, res) => {

    try {

        const updatedItem =

        await Cart.findByIdAndUpdate(

            req.params.id,

            req.body,

            {

                new: true

            }

        );



        res.json(updatedItem);

    }

    catch (error) {

        res.json({

            message: error.message

        });

    }

});



/* =========================================
   INCREASE QUANTITY
========================================= */

router.put("/increase/:id", async (req, res) => {

    try {

        const cartItem =

        await Cart.findById(

            req.params.id

        );



        cartItem.quantity =

        cartItem.quantity + 1;



        cartItem.totalPrice =

        cartItem.totalPrice +

        cartItem.basePrice;



        const updatedItem =

        await cartItem.save();



        res.json(updatedItem);

    }

    catch (error) {

        res.json({

            message: error.message

        });

    }

});



/* =========================================
   DECREASE QUANTITY
========================================= */

router.put("/decrease/:id", async (req, res) => {

    try {

        const cartItem =

        await Cart.findById(

            req.params.id

        );



        if (cartItem.quantity > 1) {



            cartItem.quantity =

            cartItem.quantity - 1;



            cartItem.totalPrice =

            cartItem.totalPrice -

            cartItem.basePrice;



            const updatedItem =

            await cartItem.save();



            res.json(updatedItem);

        }

        else {



            await Cart.findByIdAndDelete(

                req.params.id

            );



            res.json({

                message: "Item Removed"

            });

        }

    }

    catch (error) {

        res.json({

            message: error.message

        });

    }

});



/* =========================================
   DELETE ITEM
========================================= */

router.delete("/:id", async (req, res) => {

    try {

        const deletedItem =

        await Cart.findByIdAndDelete(

            req.params.id

        );



        res.json(deletedItem);

    }

    catch (error) {

        res.json({

            message: error.message

        });

    }

});



module.exports = router;