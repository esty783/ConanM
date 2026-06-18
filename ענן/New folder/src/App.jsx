import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Categories from './pages/Categories';
import ProductDetail from './pages/ProductDetail';
import './App.css';

function App() {
  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <h1>🛍️ חנות מוצרים</h1>
        </header>
        
        <main className="app-main">
          <Routes>
            <Route path="/" element={<Categories />} />
            <Route path="/product/:productId" element={<ProductDetail />} />
          </Routes>
        </main>
        
        <footer className="app-footer">
          <p>© 2026 חנות מוצרים - כל הזכויות שמורות</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
