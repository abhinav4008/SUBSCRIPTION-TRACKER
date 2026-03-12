const express = require('express');

const {
    createSubscription,
    deleteSubscription,
    getSubscriptions,
} = require('../controllers/subscriptionController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.use(authMiddleware);
router.route('/').post(createSubscription).get(getSubscriptions);
router.delete('/:id', deleteSubscription);

module.exports = router;
