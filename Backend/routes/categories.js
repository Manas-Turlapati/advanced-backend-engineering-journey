const express = require("express");
const router = express.Router();
const sql = require("../model/Pennywise.js");
router.post("/", async (req, res) => {
    try{
      const { id, user_id, name } = req.body;
      await sql`
      insert into categoryschema.category values(${id},${user_id},${name});
      `;
      res.status(200).json({ success: "Category added Successfully!" });
    }
    catch(err){
      res.status(404).json({error:"Something went wrong"});
    }
});
router.get("/", async (req, res) => {
  try {
    const result = await sql`
        select *
        from categoryschema.category;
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
            from categoryschema.category
            where id = ${id};
      `;
    if (result.length == 0) {
      res.status(404).json({ err: "category doesnt exist" });
    } else {
      res.status(200).json({ data: result });
    }
  } catch (err) {
    res.status(500).json({ err: "There is some problem" });
  }
});
router.put("/:id", async (req, res) => {
  const { id } = req.params;
  const { user_id,name} = req.body;
  try {
    const result = await sql`
            update categoryschema.category
            set user_id=${user_id},name=${name}
            where id = ${id}
            returning *;
        `;
    if (result.length === 0) {
      return res.status(404).json({ error: "Category is not found" });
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
            from categoryschema.category
            where id=${id}
            returning *;
        `;
    if (result.length == 0) {
      return res.status(404).json({ error: "category not found" });
    }
    res.status(200).json({ data: result });
  } catch (err) {
    res.status(500).json({ err: "There is some problem" });
  }
});
module.exports = router;
