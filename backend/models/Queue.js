const mongoose = require("mongoose");
const QueueSchema = new mongoose.Schema({

tokenNumber: Number,
userId: String,
status:{
type:String,
default:"waiting"
}

});

module.exports = mongoose.model("Queue",QueueSchema);