const mongoose = require('mongoose');

const pMessageSchema = new mongoose.Schema({
    from_user:{
        type: String,
        required: true
    },
    to_user:{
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

const PrivateMessage = mongoose.model('PrivateMessage', pMessageSchema);
module.exports = PrivateMessage;