const mongoose = require('mongoose')
const comments=require("./COMMENTS")
const BLOG = new mongoose.Schema({
     author:{
        type:String

    },
    tital: {
        type:String,
        required: true,
    },
    body: {
        type:String,
        required: true,
    },
    comments:[comments]
   ,
}, {
    timestamps: true
})
module.exports = mongoose.model('BLOG', BLOG)