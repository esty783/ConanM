import Axios from "axios"
import { useEffect, useState } from "react"
import { Link, useParams } from "react-router-dom"

const SingelBlogs = () => {

  const [blog, setBlog] = useState({})
  const { id } = useParams()

  const single = async () => {
    const { data } = await Axios.get(`http://localhost:4555/api/blog/${id}`)
    console.log(data);
    setBlog(data)
  }
  useEffect(() => {
    single()
  }, [])
  return (
    <div>
      <h1>comments</h1>
      {blog.comments?.map((c) => {
        return (<div>
          <h3>{c.name}</h3>
          <p>{c.content}</p>
        </div>
        )
      })}
      <h2>{blog.body} body</h2>
      <h2>{blog.tital} tital</h2>
      <h2>{blog.author} author</h2>
      <button><Link to={`/blogs/addComment/${blog._id}`}>add comment</Link></button>
    </div>
  )
}
export default SingelBlogs

