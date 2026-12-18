const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({

  orderId: String,

  userId: String,

 cancelStreak: {
  type: Number,
  default: 0
},

codBlocked: {
  type: Boolean,
  default: false
}, 

  userEmail: String,

  user: {
    name: String,
    phone: String,
  },

  address: {
    fullAddress: String,
    city: String,
    pincode: String,
  },

  items: [
    {
      productId: String,
      name: String,
      image: String,
      qty: Number,
      price: Number,
      weight: String
    }
  ],

  totalAmount: Number,

  finalAmount: Number,


 deliveryCharge: {
  type: Number,
  default: 0
},

heavyWeightCharge: {
  type: Number,
  default: 0
},

deliveryBoyCharge: {
  type: Number,
  default: 0
},


payment: {
  method: {
    type: String,
    required: true,
  },

  status: {
    type: String,
    default: "Pending",
  },

  razorpayOrderId: {
    type: String,
    default: "",
  },

  razorpayPaymentId: {
    type: String,
    default: "",
  },

  verified: {
    type: Boolean,
    default: false,
  },
},

  status: {
    type: String,
  enum: [
  "Pending",
  "Accepted",
  "Packing",
  "Packed",
  "Handed Over",
  "Out for Delivery",
  "Delivered",
  "Cancelled",
  "Delivery Rejected"
],

    default: "Pending"
  },

deliveryBoy: {
  name: String,
  phone: String
},

deliveryBoyId:String,

deliveryAssignedAt:{
  type:Date,
  default:null
},

deliveryAccepted:{
  type:Boolean,
  default:false
},

deliveryRejectedBy:[
  {
    type:String
  }
],

rejectionRound: {
  type: Number,
  default: 0
},

deliveredAt:{
  type:Date,
  default:null
},

packedBy: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Staff",
  default: null
},

staffId: {
  type: String,
  default: null
},

packingStartedAt: {
  type: Date,
  default: null
},

packedAt: {
  type: Date,
  default: null
},

handoverAt: {
  type: Date,
  default: null
}

}, { timestamps: true });

module.exports =
mongoose.model("Order", orderSchema);