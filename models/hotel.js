const mongoose = require('mongoose');

// Hotel Schema definition
const hotelSchema = new mongoose.Schema();

const Hotel = mongoose.model('Hotel', hotelSchema);

module.exports = Hotel;
