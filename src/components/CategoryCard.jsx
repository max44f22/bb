export default function CategoryCard({ category }) {
  return (
    <div style={{ padding: '10px', borderRadius: '8px', backgroundColor: '#f0f0f0', marginRight: '10px', flexShrink: 0 }}>
      <p style={{ fontSize: '14px', fontWeight: 'bold' }}>{category.name}</p>
    </div>
  );
}
