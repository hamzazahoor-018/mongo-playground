const mongoose =
require("mongoose");

const productSchema =
new mongoose.Schema({

  title: {

    type: String,

    required: true,

    trim: true

  },

  price: {

    type: Number,

    required: true,

    min: 1

  },

  stock: {

    type: Number,

    default: 0

  },

  category: {

    type: String,

    enum: [
      "mobile",
      "laptop",
      "audio"
    ],

    index: true

  },

  sku: {

    type: String,

    unique: true,

    immutable: true

  }

},

{

  timestamps: true

});

const Product =
mongoose.model(
  "Product",
  productSchema
);

module.exports = Product;