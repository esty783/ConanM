const express = require("express")
const router = express.Router()

const{ deleteblogs,  getAllblogs,  creatNewBlogs, getBlogsById,addComment }=require("../controllers/blogController")


router.get("/",getAllblogs)
router.get("/:id",getBlogsById)
router.delete("/delete/:id",deleteblogs)
router.post("/addBlog",creatNewBlogs)
router.post("/addComment/:id",addComment)


module.exports = router