import mongoose from 'mongoose';


const restaurantSchema = new mongoose.Schema({
name: String,
address: String,
image: String
}, { timestamps: true });


export default mongoose.model('Restaurant', restaurantSchema);