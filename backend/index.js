require('dotenv').config()
const express = require("express")
const mongoose = require("mongoose")
const HoldingsModel = require("./model/HoldingsModel");
const PositionModel = require("./model/PositionsModel")
const OrdersModel = require("./model/OrdersModel")
const bodyParser = require('body-parser')
const cors = require('cors')

const session = require('express-session')
const passport = require('passport')
const LocalStrategy = require('passport-local')
const User = require('./model/UserModel')


const app = express()
const port = process.env.PORT || 3000
const url = process.env.MONGO_URL

const sessionOptions = {
    secret:"secretkey",
    resave:false,
    saveUninitialized:true,
    cookie : {
        expires : Date.now() + 7 * 24 * 60 * 60 * 1000,
        maxAge : 7 * 24 * 60 * 60 * 1000,
        httpOnly : true
    }
}

app.use(cors())
app.use(bodyParser.json())
app.use(session(sessionOptions))
// app.use("/",authRoute);
app.use(express.json());
app.use(cors({
    origin: [
        "http://localhost:3000",
        "http://localhost:3001",
    ],
    credentials: true,
}));

app.use(passport.initialize())
app.use(passport.session())
passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser())
passport.deserializeUser(User.deserializeUser())


app.get("/allHoldings", async(req,res)=>{
    let allHoldings = await HoldingsModel.find({})
    res.json(allHoldings)
})

app.get("/allPositions", async(req,res)=>{
    let allPositions = await PositionModel.find({})
    res.json(allPositions)
})

app.post('/newOrder', async(req,res)=>{
    let newOrder = new OrdersModel({
        name: req.body.name,
        qty: req.body.qty,
        price: req.body.price,
        mode: req.body.mode,
    });
    newOrder.save()
    res.send("order saved")
})

app.post('/signup',async(req,res)=>{
    try{
        const {username,email,password} = req.body
        const newUser = new User({email,username})
        const data = await User.register(newUser,password)
        console.log(data)
        res.status(201).json({
            success: true,
            message: "Signup successful",
            user: data,
        });
    }catch(err){
        res.status(400).json({
            success: false,
            message: err.message,
        });
    }
})

app.post("/login", (req, res, next) => {
    passport.authenticate("local", (err, user, info) => {
        if (err) {
            return next(err);
        }

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid username or password",
            });
        }

        req.logIn(user, (err) => {
            if (err) {
                return next(err);
            }

            return res.status(200).json({
                success: true,
                message: "Login successful",
                user,
            });
        });

    })(req, res, next);
});

app.get("/",(req,res)=>{
    res.send("backend chalu")
})

mongoose.connect(url)
.then(() => {
    console.log("Database Connected");

    app.listen(port, () => {
        console.log("Server Started");
    });
})
.catch((err) => {
    console.error(err);
});