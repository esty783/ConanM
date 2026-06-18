
import Job from'./Job.js';
import './App.css';

function App() {
  return (
    <div className="App">
      <Job salary={90000} position="Senior SDE" company="Amazon" />
      <Job salary={12000} position="Junior SDE" company="Google" />
      <Job salary={10000} position="CEO" company="geshtop" />
    </div>
  );
}

export default App;
