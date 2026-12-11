const express = require("express");
const router = express.Router();
const sql = require("../model/Pennywise.js");
router.post("/",async(req,res)=>{
    const {id,name,email,password} = req.body;
    const existingUser = await sql `
        select *
        from userSchema.user
        where email = ${email};
    `
    if(existingUser.length==0){
        await sql`
            insert into userSchema.user values(${id},${name},${email},${password});
        `;
        res.status(200).json({success:"User added Successfully!"});
    }
    else{
        res.status(404).json({ error: "User already exists try logging in!" });
    }
});
router.get("/",async(req,res)=>{
    try{
        const result = await sql `
            select *
            from userSchema.user;
        `
        res.status(200).json({data:result});
    }
    catch(err){
        res.status(500).json({err:"There is some problem"});
    }
})
router.get("/:id",async(req,res)=>{
    const {id} = req.params;
    try {
      const result = await sql`
            select *
            from userSchema.user
            where id = ${id};
      `;
      if(result.length==0){
        res.status(404).json({err:"user doesnt exist"});
      }else{
        res.status(200).json({data:result});
      }
    }catch (err) {
      res.status(500).json({ err: "There is some problem" });
    }
})
router.put("/:id",async(req,res)=>{
    const {id} = req.params;
    const {name,email,password} = req.body;
    try{
        const result = await sql`
            update userSchema.user
            set name=${name},email=${email},password=${password}
            where id = ${id}
            returning *;
        `;
        if (result.length === 0) {
          return res.status(404).json({ error: "User not found" });

        }
        res.status(200).json({ data: result });
    }
    catch (err) {
      res.status(500).json({ err: "There is some problem" });
    }
});
router.delete("/:id",async(req,res)=>{
    const {id} = req.params;
    try{
        const result = await sql `
            delete
            from userSchema.user
            where id=${id}
            returning *;
        `
        if(result.length==0){
          return res.status(404).json({ error: "User not found" });
        }
        res.status(200).json({ data: result });
    }
    catch (err) {
        res.status(500).json({ err: "There is some problem" });
    }
})
module.exports = router;