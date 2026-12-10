const express = require("express");
const router = express.Router();
const sql = require("../model/Pennywise.js");
router.post("/", async (req, res) => {
  try{
    const { id, user_id, category_id,amount,description } = req.body;
    await sql`
        insert into expenseschema.expense values(${id}, ${user_id}, ${category_id},${amount},${description});
        `;
    res.status(200).json({ success: "expense added Successfully!" });
  }
  catch(err){
    res.status(404).json({error:"Something went wrong"});
  }
});
router.get("/", async (req, res) => {
  try {
    const result = await sql`
        select *
        from expenseschema.expense;
    `;
    res.status(200).json({ data: result });
  } catch (err) {
    res.status(500).json({ err: "There is some problem" });
  }
});
router.get("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await sql`
            select *
            from expenseschema.expense
            where id = ${id};
      `;
    if (result.length == 0) {
      res.status(404).json({ err: "expense doesnt exist" });
    } else {
      res.status(200).json({ data: result });
    }
  } catch (err) {
    res.status(500).json({ err: "There is some problem" });
  }
});
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { user_id, category_id,amount,description } = req.body;
  try {
    const result = await sql`
            update expenseschema.expense
            set user_id=${user_id}, category_id=${category_id},amount=${amount},description=${description}
            where id = ${id}
            returning *;
        `;
    if (result.length === 0) {
      return res.status(404).json({ error: "expense is not found" });
    }
    res.status(200).json({ data: result });
  } catch (err) {
    res.status(500).json({ err: "There is some problem" });
  }
});
router.delete("/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const result = await sql`
            delete
            from expenseschema.expense
            where id=${id}
            returning *;
        `;
    if (result.length == 0) {
      return res.status(404).json({ error: "expense not found" });
    }
    res.status(200).json({ data: result });
  } catch (err) {
    res.status(500).json({ err: "There is some problem" });
  }
});
module.exports = router;


