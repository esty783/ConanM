import {BrowserRouter as Router,Routes,Route} from "react-router-dom"
import Layout from "./components/Shared/Layout";
import AddBlog from "./components/blog/AddBlog";
import SingleBlog from "./components/blog/SingleBlog"
import "./App.css"
import BlogList from "./components/blog/BlogList";
import AddComment from "./components/blog/addComment"

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Layout/>}>
          <Route path="/" element={<h1>hellow </h1>}></Route>
          <Route path="/blogs" element={<BlogList/>}></Route>
          <Route path="/blogs/add" element={<AddBlog/>}></Route>
          <Route path="/blogs/:id" element={<SingleBlog/>}></Route>
          <Route path="/blogs/addComment/:id" element={<AddComment/>}></Route>
           </Route>
        </Routes>
      </Router>
  
    </div>
  );
}

export default App;
