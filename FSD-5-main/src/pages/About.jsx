const About = () => {
  return (
    <div>
      <h1>About Page</h1>
      <p>This is another lazy-loaded page component.</p>
      <div style={{ 
        background: '#1d1d1d', 
        padding: '1rem', 
        marginTop: '1rem',
        borderRadius: '4px'
      }}>
        <h3>Performance Benefits</h3>
        <ul>
          <li>Faster initial page load</li>
          <li>Reduced JavaScript bundle size</li>
          <li>Better user experience on slow networks</li>
          <li>Only loads code when needed</li>
        </ul>
      </div>
    </div>
  );
};

export default About;
