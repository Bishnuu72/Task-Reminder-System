const mongoose = require("mongoose");
const {Schema} = mongoose;

const TaskSchema = new Schema({
    UserId : {type: mongoose.Schema.Types.ObjectId, ref: "User", required: true},
    taskUser : {type: String, required: true},
    taskTitle : {type: String, required: true},
    taskDesc : {type: String, required: true},
    taskRemindFrom : {type: String, required: true},
    taskRemindTo : {type: String, required: true},
    taskStatus : {type: String, required: true},
    date : {type:Date, default: Date.now},
})

module.exports = mongoose.model("Task", TaskSchema);