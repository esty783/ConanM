import { useEffect, useState } from "react"
import Axios from "axios"
import { Link, useParams } from "react-router-dom"

const BlogList=()=>{
    const [blogs, setBlogs] = useState([])
    
    const data = async () => {
        const { data } = await Axios.get("http://localhost:4555/api/blog")
        console.log(data);
        setBlogs(data)
    }

    useEffect(() => {
        data()
    }, [])
    
    const deleteBlog=async(id)=>{
        const res = await Axios.delete(`http://localhost:4555/api/blog/delete/${id}`)
        console.log(res);
        data()
    }

    return(
        <div>
            {blogs.map((blog) => {
                return <div className="blog">
                    <h1> <Link to={`/blogs/${blog._id}`}>{blog.tital}</Link></h1>
                
                    <button onClick={()=>deleteBlog(blog._id)}>delete</button>
                </div>
            })}
        </div>
    )
}
export default BlogList