const mongoose = require('mongoose');
 
const onwerSchema = mongoose.Schema({
     fullname: String,
      email: String,
       password: String,
       
       products: {
        type: Array,
        default: []
       },
      
       picture: String,
}) 

module.exports = mongoose.model("owner", onwerSchema);