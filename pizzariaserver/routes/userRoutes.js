const express = require("express");

const router = express.Router();

const bcrypt = require("bcryptjs");

const jwt = require("jsonwebtoken");

const User = require("../models/User");



/* REGISTER */

router.post("/register", async (req, res) => {

    try {

        const existingUser = await User.findOne({

            email: req.body.email

        });



        if (existingUser) {

            return res.json({

                message: "User already exists"

            });

        }



        const hashedPassword = await bcrypt.hash(

            req.body.password,

            10

        );



        const user = new User({

            username: req.body.username,

            email: req.body.email,

            password: hashedPassword

        });



        await user.save();



        res.json({

            message: "Registration successful"

        });

    }

    catch (error) {

        res.json({

            message: error.message

        });

    }

});



/* LOGIN */

router.post("/login", async (req, res) => {

    try {

        const user = await User.findOne({

            email: req.body.email

        });



        if (!user) {

            return res.json({

                message: "User not found"

            });

        }



        const validPassword = await bcrypt.compare(

            req.body.password,

            user.password

        );



        if (!validPassword) {

            return res.json({

                message: "Invalid password"

            });

        }



        const token = jwt.sign(

            {

                id: user._id

            },

            "pizzaria_secret_key"

        );



        res.json({

            token: token,

            username: user.username,

            message: "Login successful"

        });

    }

    catch (error) {

        res.json({

            message: error.message

        });

    }

});



module.exports = router;