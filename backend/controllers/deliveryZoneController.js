const DeliveryZone = require("../models/DeliveryZone");

// ➕ Add Area (with full details)
exports.addZone = async (req, res) => {
  try {
const {
  name,
  pincode,
  charge,
  deliveryBoyCharge,
  time,
  freeDeliveryAbove,
  minimumOrder,
  storeTiming,
  landmark,
  address,
  latitude, 
  longitude,
  radius
} = req.body;

    const existing = await DeliveryZone.findOne({ name });
    if (existing) {
      return res.json({ success: false, message: "Area already exists" });
    }

const zone = new DeliveryZone({
  name,
  pincode,
  charge,
   deliveryBoyCharge,
  time,
  freeDeliveryAbove,
  minimumOrder,
  storeTiming,
  landmark,
  address,
  latitude,
  longitude,
  radius: Number(radius) || 1000,
  isActive: true
});

    await zone.save();

    res.json({ success: true, data: zone });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📋 Get All Areas
exports.getZones = async (req, res) => {
  try {

    const zones = await DeliveryZone
      .find({
        isActive: true
      })
      .sort({ name: 1 });

    res.json({
      success: true,
      data: zones
    });

  } catch (err) {

    res.status(500).json({
      success: false,
      error: err.message
    });

  }
};

// ❌ Delete Area
exports.deleteZone = async (req, res) => {
  try {
    await DeliveryZone.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 🔍 Check Delivery (smart match)
exports.checkDelivery = async (req, res) => {
  try {

const {
  pincode,
  name,
  currentLatitude,
  currentLongitude
} = req.body;    

console.log("REQUEST BODY:", req.body);
console.log("NAME:", name);
console.log("PINCODE:", pincode);

// 👉 Exact village + pincode match
let zone = await DeliveryZone.findOne({
  name: { $regex: new RegExp(`^${name}$`, "i") },
  pincode,
  isActive: true
});

console.log("ZONE FROM DB:", zone);

if (!zone) {
  return res.json({
    available: false,
    message: "Delivery not available in your area"
  });
}


// 📍 BACKEND GPS DISTANCE VALIDATION

const userLat = Number(currentLatitude);
const userLng = Number(currentLongitude);

const villageLat = Number(zone.latitude);
const villageLng = Number(zone.longitude);

if (
  !Number.isFinite(userLat) ||
  !Number.isFinite(userLng) ||
  !Number.isFinite(villageLat) ||
  !Number.isFinite(villageLng)
) {
  return res.json({
    available: false,
    message: "Valid GPS location is required"
  });
}

const toRad = (value) => value * Math.PI / 180;

const earthRadius = 6371000;

const dLat = toRad(villageLat - userLat);
const dLng = toRad(villageLng - userLng);

const a =
  Math.sin(dLat / 2) ** 2 +
  Math.cos(toRad(userLat)) *
  Math.cos(toRad(villageLat)) *
  Math.sin(dLng / 2) ** 2;

const distance =
  2 * earthRadius *
  Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

const allowedRadius = Number(zone.radius) || 1000;

if (distance > allowedRadius) {
  return res.json({
    available: false,
    message: "You are outside this village delivery area"
  });
}


 console.log("FREE DELIVERY DB:", zone.freeDeliveryAbove);
console.log("MIN ORDER DB:", zone.minimumOrder);   
console.log("REQUEST BODY:", req.body);
console.log("MATCHED ZONE ID:", zone._id);
console.log("MATCHED ZONE:", JSON.stringify(zone, null, 2));


res.json({
  available: true,
  area: zone.name,
  deliveryCharge: zone.charge,
  deliveryBoyCharge: zone.deliveryBoyCharge,
  deliveryTime: zone.time,
  freeDeliveryAbove: zone.freeDeliveryAbove,
  minimumOrder: zone.minimumOrder,
  storeTiming: zone.storeTiming,
  landmark: zone.landmark,
  address: zone.address,
  latitude: zone.latitude,
  longitude: zone.longitude,
  radius: zone.radius
});

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


// ✏️ Update Area
exports.updateZone = async (req, res) => {
  try {
    const zone = await DeliveryZone.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      success: true,
      data: zone
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};