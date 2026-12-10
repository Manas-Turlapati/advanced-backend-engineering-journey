const sql = require("./Pennywise.js");
let categorySchema = async () => {
  await sql`
        create schema categorySchema;
    `;
  console.log("category schema is created");
};
let categoryTable = async () => {
  await sql`
        create table categorySchema.category(id int primary key,user_id int references userSchema.user(id),name varchar(100) not null);
    `;
  console.log("category table is created");
};