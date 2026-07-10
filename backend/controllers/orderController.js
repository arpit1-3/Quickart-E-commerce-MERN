const Order = require('../model/Order');

const sendEmail = require('../utils/sendEmail');

const createOrder = async (req, res) => {
    try {
        const { items, totalPrice, address, paymentID } = req.body;
        if (!items || items.length === 0 || !totalPrice || !address) {
            return res.status(400).json({ message: 'Invalid order data' });
        }
        else {
            const order = new Order({
                user: req.user._id,
                items,
                totalPrice,
                address,
                paymentID
            });
            await order.save();
            const message = `Dear ${req.user.name}, Your order has been placed successfully. With following details: Order ID: ${order._id}. Total amount: $${totalPrice}. Shipping address: ${address}. We will notify you once it's shipped. Thank you for shopping with us!`;

            await sendEmail(req.user.email, 'Order Created', message);
            res.status(201).json({ message: 'Order Created Successfully', order });
        }           
    } catch (error) {
        res.status(500).json({ message: 'Error creating order', error });
    }       
};

const myOrders = async (req, res) => {  
    try {
        const orders = await Order.find({ user: req.user._id }).populate('items.product', 'name price');    
        res.status(200).json(orders);
    }
    catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error });
    }   
};

const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({}).populate('user', 'id name') 
        res.status(200).json(orders);
    }   
    catch (error) {
        res.status(500).json({ message: 'Error fetching orders', error });
    }   
};

const  updateOrderStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const order = await Order.findById(req.params.id);
        if (order) {
            order.status = status;
            await order.save();
            res.status(200).json({ message: 'Order status updated successfully', order });
        } else {
            res.status(404).json({ message: 'Order not found' });
        }       
    } catch (error) {
        res.status(500).json({ message: 'Error updating order status', error });
    }   
};


module.exports = { createOrder, myOrders, getOrders, updateOrderStatus }; 
