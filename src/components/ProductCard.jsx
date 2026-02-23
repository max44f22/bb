export default function ProductCard({ product, addToCart }) {
  return (
    <div style={{ padding: '10px', border: '1px solid #ddd', borderRadius: '8px', marginBottom: '10px' }}>
      <img src={product.image} alt={product.name} style={{ width: '100%', borderRadius: '8px' }} />
      <p style={{ fontWeight: 'bold', margin: '5px 0' }}>{product.name}</p>
      <p>₹{product.price}</p>
      <button 
        style={{ padding: '5px 10px', backgroundColor: '#ff3b30', color: '#fff', border: 'none', borderRadius: '4px' }}
        onClick={() => addToCart(product)}
      >
        Add
      </button>
    </div>
  );
}
