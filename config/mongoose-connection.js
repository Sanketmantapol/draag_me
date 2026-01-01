const mongoose = require('mongoose');
const dbgr = require("debug")("development:mongoose");
const config = require("config");


 mongoose.connect(`${config.get("MONGODB_URI")}/draagme`)
.then(()=> dbgr("Mongodb Connected"))
.catch((err)=> dbgr("Mongodb  Error", err));

module.exports = mongoose.connection;
