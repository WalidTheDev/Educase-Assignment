const pool = require("../config/db");

async function createSchool({ name, address, latitude, longitude }) {
  const [result] = await pool.query(
    "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
    [name, address, latitude, longitude]
  );
  return result.insertId;
}

async function getAllSchools() {
  const [rows] = await pool.query(
    "SELECT id, name, address, latitude, longitude FROM schools"
  );
  return rows;
}

module.exports = { createSchool, getAllSchools };
