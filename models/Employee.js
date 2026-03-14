const mongoose = require("mongoose");

const StudentSchema = new mongoose.Schema({
 name: String,
 id: Number,
 city: String
});

module.exports = mongoose.model("Student", StudentSchema);