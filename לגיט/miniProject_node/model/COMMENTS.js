const mongoose = require('mongoose')
const COMMENTS = new mongoose.Schema({
     name:{
        type:String,
        default:"almoni"

    },
    content: {
        type:String,
        required: true,
    },
}, {
    timestamps: true
})
module.exports = COMMENTS