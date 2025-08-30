const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const cors = require('cors');

const userRoute = require('./routes/userRoute');
const productRoute = require('./routes/productRoute');
const petRoute = require('./routes/petRoute');
const adoptionRoute = require('./routes/adoptinRoute');
const orderRoute = require('./routes/orderRoute')


app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials:true,origin:true}));

app.use('/api/v1/user',userRoute);
app.use('/api/v1/product',productRoute);
app.use('/api/v1/pet',petRoute);
app.use('/api/v1/adoption',adoptionRoute);
app.use('/api/v1/order',orderRoute)


app.use((err,req,res,next)=>{
    res.send(err.message)
})

module.exports = app;