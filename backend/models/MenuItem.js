import mongoose from 'mongoose';


const menuItemSchema = new mongoose.Schema({
restaurant: { type: mongoose.Schema.Types.ObjectId, ref: 'Restaurant' },
name: String,
price: Number,
image: String
}, { timestamps: true });


export default mongoose.model('MenuItem', menuItemSchema);