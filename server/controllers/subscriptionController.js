const mongoose = require('mongoose');

const Subscription = require('../models/Subscription');
const asyncHandler = require('../utils/asyncHandler');

const createSubscription = asyncHandler(async (req, res) => {
    const { name, startDate, amount, reminderDaysBefore } = req.body;

    if (!name || !startDate || amount === undefined || reminderDaysBefore === undefined) {
        res.status(400);
        throw new Error('All subscription fields are required');
    }

    const subscription = await Subscription.create({
        user: req.user._id,
        name,
        startDate,
        amount,
        reminderDaysBefore,
    });

    res.status(201).json({
        message: 'Subscription created successfully',
        subscription,
    });
});

const getSubscriptions = asyncHandler(async (req, res) => {
    const subscriptions = await Subscription.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json({ subscriptions });
});

const deleteSubscription = asyncHandler(async (req, res) => {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        res.status(400);
        throw new Error('Invalid subscription id');
    }

    const subscription = await Subscription.findOne({ _id: id, user: req.user._id });

    if (!subscription) {
        res.status(404);
        throw new Error('Subscription not found');
    }

    await subscription.deleteOne();

    res.json({ message: 'Subscription deleted successfully' });
});

module.exports = {
    createSubscription,
    deleteSubscription,
    getSubscriptions,
};
