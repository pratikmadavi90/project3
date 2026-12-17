const mongoose = require("mongoose");

const deliveryZoneSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },

  pincode: {
    type: String
  },

  // 💰 Delivery Charge
  charge: {
    type: Number,
    required: true
  },

  deliveryBoyCharge: {
  type: Number,
  default: 0
},

  // ⏱️ Delivery Time
  time: {
    type: String
  },

  // 🎁 Free Delivery Above
  freeDeliveryAbove: {
    type: Number,
    default: 0
  },

  // 🛒 Minimum Order Value
  minimumOrder: {
    type: Number,
    default: 0
  },

  

 storeTiming: {
  type: String,
  default: "",
}, 

  // 📍 Landmark (optional)
  landmark: {
    type: String
  },

  // 🏠 Full Address (optional)
  address: {
    type: String
  },

 // 📍 Village GPS Location
  latitude: {
    type: Number,
    default: null
  },

  longitude: {
    type: Number,
    default: null
  }, 

  isActive: {
    type: Boolean,
    default: true
  },

 // 📏 Village Delivery Radius (Metres)
radius: {
  type: Number,
  default: 1000
} 

}, { timestamps: true });

module.exports = mongoose.model("DeliveryZone", deliveryZoneSchema);