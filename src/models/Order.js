const mongoose =
require("mongoose");

const orderSchema =
new mongoose.Schema({

  totalPrice: Number,

  user: {

    type:
    mongoose.Schema.Types.ObjectId, //this type is used to create a reference to another document in a different collection 

    ref: "User" //this is the name of the model we are referencing

  }

});

const Order =
mongoose.model(
  "Order",
  orderSchema
);

module.exports = Order;

//.populate() is a mongoose method that is used to populate the referenced document in the order collection with the actual data from the user collection. It replaces the user field in the order document with the corresponding user document from the user collection based on the ObjectId reference. This allows us to access the user's name and email directly from the order document without having to query the user collection separately.  
//without it we would only get the user id in the order document and we would have to query the user collection again to get the user's name and email.