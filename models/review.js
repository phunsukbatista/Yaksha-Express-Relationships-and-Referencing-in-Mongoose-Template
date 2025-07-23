const mongoose = require('mongoose');

// Review Schema definition
const reviewSchema = new mongoose.Schema();

const Review = mongoose.model('Review', reviewSchema);

module.exports = Review;
