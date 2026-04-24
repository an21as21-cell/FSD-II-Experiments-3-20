const products = [
  { id: 1, name: 'Widget A', price: 29.99, category: 'Electronics' },
  { id: 2, name: 'Gadget B', price: 49.99, category: 'Tools' },
  { id: 3, name: 'Device C', price: 99.99, category: 'Electronics' },
  { id: 4, name: 'Tool D', price: 19.99, category: 'Tools' },
];

const Products = () => {
  return (
    <div>
      <h1>Products</h1>
      <p>Browse our product catalog - loaded only when you visit this page!</p>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
        gap: '1rem',
        marginTop: '1rem'
      }}>
        {products.map(product => (
          <div key={product.id} style={{
            border: '1px solid #ddd',
            borderRadius: '8px',
            padding: '1rem',
            background: 'white',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}>
            <h3 style={{ margin: '0 0 0.5rem 0' }}>{product.name}</h3>
            <p style={{ color: '#666', margin: '0.25rem 0' }}>{product.category}</p>
            <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#2e7d32', margin: '0.5rem 0 0 0' }}>
              ${product.price}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Products;
