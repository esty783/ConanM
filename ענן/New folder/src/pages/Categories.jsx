import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Categories.css';

function Categories() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  // קטגוריות סטטיות
  const categories = [
    { id: 1, name: 'אלקטרוניקה', nameEn: 'Electronics' },
    { id: 2, name: 'ביגוד', nameEn: 'Clothing' },
    { id: 3, name: 'ספרים', nameEn: 'Books' },
    { id: 4, name: 'ריהוט', nameEn: 'Furniture' },
    { id: 5, name: 'משחקים', nameEn: 'Games' }
  ];

  const handleCategoryClick = async (categoryId, categoryName) => {
    setSelectedCategory(categoryId);
    setLoading(true);
    
    try {
      // קריאה ללמבדה עם body
      const apiUrl = `https://3bp66bkx7zilwj7zc5nmflepxm0hcfrv.lambda-url.us-east-1.on.aws/`;
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ categoryId: categoryId })
      });
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data = await response.json();
      setProducts(data.products || data.Items || []);
    } catch (error) {
      console.error('Error fetching products:', error);
      setProducts([]);
      alert('שגיאה בטעינת המוצרים');
    } finally {
      setLoading(false);
    }
  };

  const handleProductClick = (product) => {
    // ניווט לדף המוצר הבודד עם המזהה וקוד הקטגוריה
    navigate(`/product/${product.id}?categoryId=${selectedCategory}`);
  };

  return (
    <div className="categories-container">
      <h1>מוצרים לפי קטגוריה</h1>
      
      <div className="categories-grid">
        {categories.map((category) => (
          <div
            key={category.id}
            className={`category-card ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => handleCategoryClick(category.id, category.name)}
          >
            <h3>{category.name}</h3>
            <p>{category.nameEn}</p>
          </div>
        ))}
      </div>

      {loading && <div className="loading">טוען מוצרים...</div>}

      {selectedCategory && !loading && (
        <div className="products-section">
          <h2>מוצרים בקטגוריה</h2>
          {products.length > 0 ? (
            <div className="products-list">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="product-item"
                  onClick={() => handleProductClick(product)}
                >
                  <h4>{product.name}</h4>
                  <p>מחיר: ₪{product.price}</p>
                  <p className="product-id">ID: {product.id}</p>
                  <button className="view-details">צפה בפרטים</button>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-products">לא נמצאו מוצרים בקטגוריה זו</p>
          )}
        </div>
      )}
    </div>
  );
}

export default Categories;
