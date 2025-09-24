const Product = require('../model/productModel');
const Order = require('../model/orderModel');
exports.buyProductsFromCart = async (req, res) => {
  try {
    const { Customerdetails, OrderItems } = req.body;

    if (!Customerdetails || !OrderItems || OrderItems.length === 0) {
      return res.status(400).json({ success: false, message: "Invalid request data" });
    }

    const { name, email, phone, address, paymentMethod, upiId, cardNumber } = Customerdetails;

     let orderProducts = [];
    let totalAmount = 0;
    let totalQuantity = 0; 

    for (const item of OrderItems) {
      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ success: false, message: `Product ${item.productId} not found` });
      }

      const subtotal = product.productPrice * item.quantity;
      totalAmount += subtotal;
       totalQuantity += item.quantity;

      orderProducts.push({
        productId: product._id,
        name: product.productName,
        quantity: item.quantity,
        price: product.productPrice,
        subtotal,
      });

      product.productStock -= item.quantity;
      await product.save();
    }

    const newOrder = new Order({
      customer: { name, email, phone, address },
      products: orderProducts,
      paymentMethod,
      upiId,
      cardNumber,
      totalAmount,
      totalQuantity,
    });

    await newOrder.save();

    res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order: newOrder,
    });
  } catch (error) {
  console.error("Error placing order:", error);
  res.status(500).json({ 
    success: false, 
    message: error.message, 
    stack: error.stack 
  });
}
};
exports.updateOrderStatus = async (req,res)=>{
  try {
    const {id} = req.params;
    const {status} = req.body;

    //  console.log("req.params ---.", req.params); // debug log
    // console.log("req.body -->", req.body);

    if (!id) {
      return res.status(400).json({
        success: false,
        message: "Order ID is required",
      });
    }

     const order = await Order.findByIdAndUpdate(id);
    if(!order){
       return res.status(404).json({
                success:false,
                message:"Order not found!",
            });
    }
    
    order.status = status;
    await order.save();

    res.status(200).json({
       success: true, 
       message: "Order status updated", 
       order 
      })
  } catch (error) {
     res.status(500).json({ 
     success: false, 
     message: error.message,
  });
  }
}



