const { createSchool, getAllSchools } = require("../models/schoolModel");
const { haversineKm } = require("../utils/distance");

// POST /addSchool
async function addSchool(req, res) {
  try {
    const { name, address, latitude, longitude } = req.body;

    
    if (typeof name !== "string" || !name.trim()) {
      return res.status(400).json({ success: false, message: "name is required" });
    }
    if (typeof address !== "string" || !address.trim()) {
      return res.status(400).json({ success: false, message: "address is required" });
    }
    const lat = Number(latitude);
    const lng = Number(longitude);
    if (Number.isNaN(lat) || lat < -90 || lat > 90) {
      return res.status(400).json({ success: false, message: "latitude must be between -90 and 90" });
    }
    if (Number.isNaN(lng) || lng < -180 || lng > 180) {
      return res.status(400).json({ success: false, message: "longitude must be between -180 and 180" });
    }

    const id = await createSchool({
      name: name.trim(),
      address: address.trim(),
      latitude: lat,
      longitude: lng
    });

    return res.status(201).json({
      success: true,
      data: { id, name: name.trim(), address: address.trim(), latitude: lat, longitude: lng }
    });
  } catch (err) {
    console.error("addSchool error:", err);
    return res.status(500).json({ success: false, message: "Internal server error" });
  }
}

// GET /listSchools?lat=..&lng=..
async function listSchools(req, res) {
  try {
    const lat = Number(req.query.lat);
    const lng = Number(req.query.lng);

    if (Number.isNaN(lat) || Number.isNaN(lng)) {
      return res.status(400).json({ success: false, message: "lat and lng query params are required numbers" });
    }

    const schools = await getAllSchools();
    console.log("got all schools : ", schools)
    const data = schools
      .map((s) => ({
        ...s,
        distance_km: haversineKm(lat, lng, s.latitude, s.longitude)
      }))
      .sort((a, b) => a.distance_km - b.distance_km);

      console.log("sorted data : ", data)
      console.log("no error till here ")
   return  res.status(200).json({
      success: true,
      count: data.length,
      data
    });

  } 
  catch (err) {
  console.error("listSchools error details:", err.message); 
  return res.status(500).json({ success: false, message: err.message });
}

}


module.exports = { addSchool, listSchools };
