const mongoose = require('mongoose');
const ProductSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String, required: true },
    // Write your three fields here using the validation rules above
    price: { type: Number, required: [true, 'Price is required.'], min: [0, 'Price cannot be negative.'], default: 0 },

    quantity: {
        type: Number, required: [true, 'Product must have a quantity.'], min: [0, 'Stock cannot go below 0'], default: 0, validate: { validator: Number.isInteger },
        message: '{VALUE} is not an integer.Quantity must be a whole number'
    },

    category: {type:String,required:[true,'Category is required.'],trim:true,lowercase:true,enum:['electronics','clothing','books','food','other']}


}, { timestamps: true });
module.exports = mongoose.model('Product', ProductSchema);