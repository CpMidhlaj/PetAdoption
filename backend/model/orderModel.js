const mongoose = require('mongoose');

const ordersSchema = new mongoose.Schema({
    customer: {
    name: {
      type:String,
    },
    email:{
        type:String,
        required: [true,"enter your email "]
    },
    phone:{
        type:Number,
        required: [true,"Enter your number"]
    },
    address:{
        type:String,
        required: [true,"Enter your address"]
    }
  },
  products: [
    {
      productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
      name: String,
      quantity: Number,
      price: Number,
      subtotal: Number,
    }
  ],
  paymentMethod: String,
  upiId: String,
  cardNumber: String,
  totalAmount: Number,
  totalQuantity: Number,
  status: { 
    type: String,
    enum:["pending", "processing", "shipped", "delivered", "cancelled"],
    default: "pending" },
  createdAt: { type: Date, default: Date.now }
});
const Order = mongoose.model('Order',ordersSchema);
module.exports = Order;
