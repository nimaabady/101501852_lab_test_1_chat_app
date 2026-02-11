const mongoose = require('mongoose');

const GroupMessageSchema = new mongoose.Schema({
    from_user:{
        type: String,
        required: true
    },
    room:{
        type: String,
        required: true
    },
    message:{
        type: String,
        required: true
    },
    dateSent: {
        type: Date,
        default: Date.now
    }
});

const GroupMessage = mongoose.model('GroupMessage', GroupMessageSchema);
module.exports = GroupMessage;