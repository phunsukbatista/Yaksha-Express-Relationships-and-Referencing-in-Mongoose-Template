const mongoose = require('mongoose');

// RoomType Schema definition
const roomTypeSchema = new mongoose.Schema();

const RoomType = mongoose.model('RoomType', roomTypeSchema);

module.exports = RoomType;
