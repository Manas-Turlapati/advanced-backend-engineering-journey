require("dotenv").config();
const postgres = require("postgres").default;
const sql = postgres({
  host: "localhost",
  port: process.env.DB_PORT,
  database: "postgres",
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
});
let createDB = async () => {
  await sql`
        create database Pennywise;
    `;
  console.log("Database Created Successfully");
  sql.end();
};
const newSql = postgres({
  host: "localhost",
  port: process.env.DB_PORT,
  database: "pennywise",
  username: process.env.DB_USER,
  password: process.env.DB_PASS,
  max: 10,
});
module.exports = newSql;
