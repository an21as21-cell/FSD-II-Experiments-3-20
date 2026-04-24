// Simulating a heavier component with some data
const generateData = () => {
  return Array.from({ length: 50 }, (_, i) => ({
    id: i + 1,
    name: `Item ${i + 1}`,
    value: Math.floor(Math.random() * 1000)
  }));
};

const Dashboard = () => {
  const data = generateData();

  return (
    <div>
      <h1>Dashboard</h1>
      <p>This page simulates a heavier component that you wouldn't want in your initial bundle.</p>
      
      <div style={{ 
        background: '#1d1d1d', 
        padding: '1rem', 
        marginTop: '1rem',
        borderRadius: '4px'
      }}>
        <h3>Data Overview</h3>
        <p>Total Items: {data.length}</p>
        <div style={{ 
          maxHeight: '300px', 
          overflow: 'auto',
          border: '1px solid #ddd',
          padding: '0.5rem',
          marginTop: '1rem'
        }}>
          {data.map(item => (
            <div key={item.id} style={{ 
              padding: '0.5rem',
              borderBottom: '1px solid #eee'
            }}>
              {item.name}: {item.value}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
