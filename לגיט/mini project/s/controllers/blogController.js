const BLOG = require("../model/BLOG")

const getAllblogs = async (req, res) => {

    res.json(await BLOG.find())
}

const creatNewBlogs = async (req, res) => {
    const { tital, body, author } = req.body
    console.log("aaaaaa");
    if (!tital)
        return res.status(400).send("tital is required😫😞😤")
    const tmp =await BLOG.create({ tital, body, author })
    console.log(tmp);
    res.json(tmp)
}

const getBlogsById = async (req, res) => {
    const { id } = req.params
    const blog= await BLOG.findById(id)
    if (!blog)
        return res.status(400).send("id is defind")
    res.json( blog)
}

const deleteblogs = async (req, res) => {
    const { id } = req.params
    if (!id)
        return res.status(400).send("id is defind")
    const blog = await BLOG.findById(id)
    if (!blog)
        return res.status(400).send("blog is required😫😞😤")
    await blog.deleteOne()
    res.json(`item with id ${id} delete`)
}

 const addComment = async (req, res) => {
    const {name,content } = req.body
    if (!content)
        return res.status(400).send("content is required")
    const {id}=req.params
    const blog = await BLOG.findById(id)
    if(!blog){
        return res.status(400).send("id not found")
    }
    blog.comments = [...blog.comments, {name , content}]
    const d=await blog.save()
    res.json ("the comment added succesfully")
 
}
module.exports = { deleteblogs,  getAllblogs,  creatNewBlogs, getBlogsById, addComment}