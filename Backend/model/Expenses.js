const sql = require("./Pennywise.js");
const expenseSchema = async()=>{
    await sql `
        create schema if not exists expenseSchema;
    `;
    console.log("expenseSchema created!");
}
const expenseTable = async()=>{
    await sql `
        create table expenseSchema.expense(id int primary key,user_id int references userSchema.user(id),
            category_id int references categorySchema.category(id),
            amount int not null,
            description varchar(200) not null,
            date date
        );
    `;
    console.log("expenses table created");
}