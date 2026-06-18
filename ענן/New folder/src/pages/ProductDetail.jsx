import { useState, useEffect } from 'react';
import { useParams, useSearchParams, useNavigate } from 'react-router-dom';
import '../styles/ProductDetail.css';

function ProductDetail() {
  const { productId } = useParams();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const categoryId = searchParams.get('categoryId');
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        // קריאה ללמבדה שמחזירה פרטי מוצר מלא
        const apiUrl = `http://localhost:3001/product/${productId}?categoryId=${categoryId}`;
        const response = await fetch(apiUrl);
        
        if (!response.ok) {
          throw new Error('Failed to fetch product details');
        }
        
        const data = await response.json();
        setProduct(data.product || data);
        setError(null);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError('שגיאה בטעינת פרטי המוצר');
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    if (productId && categoryId) {
      fetchProductDetails();
    }
  }, [productId, categoryId]);

  if (loading) {
    return <div className="product-detail-container"><div className="loading">טוען פרטי המוצר...</div></div>;
  }

  if (error) {
    return (
      <div className="product-detail-container">
        <div className="error-message">{error}</div>
        <button onClick={() => navigate('/')} className="back-button">חזור לקטגוריות</button>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="product-detail-container">
        <div className="error-message">לא נמצא המוצר</div>
        <button onClick={() => navigate('/')} className="back-button">חזור לקטגוריות</button>
      </div>
    );
  }

  return (
    <div className="product-detail-container">
      <button onClick={() => navigate('/')} className="back-button">← חזור לקטגוריות</button>
      
      <div className="product-detail">
        <h1>{product.name}</h1>
        
        <div className="product-info">
          <div className="info-item">
            <label>מזהה המוצר:</label>
            <span>{product.id}</span>
          </div>
          
          <div className="info-item">
            <label>קוד הקטגוריה:</label>
            <span>{categoryId}</span>
          </div>
          
          <div className="info-item">
            <label>מחיר:</label>
            <span className="price">₪{product.price}</span>
          </div>
          
          {product.description && (
            <div className="info-item">
              <label>תיאור:</label>
              <span>{product.description}</span>
            </div>
          )}
          
          {product.stock !== undefined && (
            <div className="info-item">
              <label>במלאי:</label>
              <span>{product.stock > 0 ? `${product.stock} יחידות` : 'אזל מהמלאי'}</span>
            </div>
          )}
          
          {product.rating && (
            <div className="info-item">
              <label>דירוג:</label>
              <span>⭐ {product.rating}</span>
            </div>
          )}
          
          {product.manufacturer && (
            <div className="info-item">
              <label>יצרן:</label>
              <span>{product.manufacturer}</span>
            </div>
          )}
        </div>
        
        <div className="product-actions">
          <button className="add-to-cart">הוסף לעגלה</button>
          <button className="share">שתף</button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
