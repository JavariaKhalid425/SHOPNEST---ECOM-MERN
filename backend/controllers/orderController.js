const Order = require('../model/Order')

const sendEmail = require('../utils/sendEmail')

const createOrder = async (req, res) => {
  try {
    const { items, totalAmount, address, paymentId } = req.body
    if (!items || items.length == 0 || !totalAmount || !address) {
      res.status(400).json({ message: 'Invalid order data' })
    } else {
      const order = new Order({
        user: req.user._id,
        items,
        totalAmount,
        address,
        paymentId
      })
      await order.save()

      const message = `Dear ${req.user.name},\n\n Thank you for your order!Your order has been successfully created with the following details :\n\nOrder ID:${order._id}\nTotal Amount:${totalAmount}\nShipping Address:${address}\n\nWe will notify you once your order is shipped.\n\nBest regards,\nShopNest Team`;
      await sendEmail(req.user.email, 'Order Created', message)
      res.status(201).json({ message: 'Order created successfully', order })
    }
  } catch (error) {
    console.error('Create Order Error:', error); 
    res.status(500).json({ message: error.message || 'Server Error' });
  }
};

const myOrders=async(req,res)=>{
  try{
    const orders=await Order.find({user:req.user._id}).populate('items.productId','name price');
    res.json(orders);
  }
  catch(error){
   res.status(500).json({message:'Error Fetching Orders',error});
  }
};

const getOrders=async(req,res)=>{
  try{
    const orders=await Order.find({}).populate('user', '_id name email')
    res.json(orders);
  }
  catch(error){
    console.error("Get Orders Error:", error);
    res.status(500).json({message:'Error Fetching Orders',error});
  }
};

const updateOrderStatus=async(req,res)=>{
  try{
    const {status}=req.body;
    const order=await Order.findById(req.params.id);
    if(order){
      order.status=status;
      await order.save();
      res.json({message:'Order updated successfully'});
    }
    else{
      res.status(404).json({message:'Order not found'});
    }
  }
  catch(error){
     res.status(500).json({message:'Error updating order status',error});
  }
}

module.exports={createOrder,myOrders,getOrders,updateOrderStatus};