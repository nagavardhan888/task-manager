const mongoose = require('mongoose');
const taskschema=new mongoose.Schema({
    task:String,
    completed:Boolean,
})
module.exports= mongoose.model('task',taskschema);