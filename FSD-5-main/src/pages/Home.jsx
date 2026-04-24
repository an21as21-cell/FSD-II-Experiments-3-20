const Home = () => {
  return (
    <div>
      <h1>Home Page</h1>
      <p>This page is lazy loaded! Check the Network tab to see it load as a separate chunk.</p>
      <div style={{ 
        background: '#1d1d1d', 
        padding: '1rem', 
        marginTop: '1rem',
        borderRadius: '4px'
      }}>
        <h3>What is Lazy Loading?</h3>
        <p>Lazy loading splits your app into smaller chunks that are loaded on-demand, reducing initial bundle size.</p>
      </div>
    </div>
  );
};

export default Home;
