const sql = require("./Pennywise.js");
const userSchema = async()=>{
    await sql `
        create schema if not exists userSchema;
    `;
    console.log("Schema created");
}
const userTable = async()=>{
    await sql `
        create table if not exists userSchema.user(id int primary key,name varchar(100) not null,email varchar(255) unique not null,password varchar(255) not null);
    `
    console.log("Table created");
    sql.end();
}

