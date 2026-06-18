import { NavLink } from "react-router-dom"

const Header=()=>{
    return(
        <div>
    <nav>
      <NavLink to="/">home</NavLink>
        <NavLink to="/blogs">blogs</NavLink>
        <NavLink to="/blogs/add">AddBlog</NavLink>
    </nav>
        </div>
    )
}
export default Header