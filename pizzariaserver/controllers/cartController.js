const Cart = require("../models/Cart");



exports.getCartItems = async (req, res) => {

    const cartItems = await Cart.find();

    res.json(cartItems);

};



exports.addToCart = async (req, res) => {

    const {

        pizzaId,

        pizzaName,

        image,

        type,

        basePrice,

        quantity,

        selectedIngredients,

        extraPrice,

        totalPrice

    } = req.body;



    const existingItem = await Cart.findOne({

        pizzaId: pizzaId,

        extraPrice: extraPrice

    });



    if (existingItem) {

        existingItem.quantity =

        existingItem.quantity + 1;



        existingItem.totalPrice =

        existingItem.totalPrice + totalPrice;



        await existingItem.save();



        res.json({

            message: "Quantity Updated"

        });

    }

    else {

        const newCart = new Cart({

            pizzaId,

            pizzaName,

            image,

            type,

            basePrice,

            quantity,

            selectedIngredients,

            extraPrice,

            totalPrice

        });



        await newCart.save();



        res.json({

            message: "Added To Cart"

        });

    }

};



exports.deleteItem = async (req, res) => {

    const id = req.params.id;



    await Cart.findByIdAndDelete(id);



    res.json({

        message: "Item Deleted"

    });

};