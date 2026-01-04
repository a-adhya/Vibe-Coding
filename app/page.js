import Navigation from './components/Navigation';

export default function Home() {
  return (
    <div style={{ 
      minHeight: '100vh',
      backgroundColor: '#B6C2D9'
    }}>
      <Navigation />
      <div style={{
        display: 'flex',
        minHeight: 'calc(100vh - 80px)',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{ 
          position: 'relative',
          padding: '64px',
          backgroundColor: 'transparent',
          minWidth: '600px',
          minHeight: '400px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <h1 style={{ 
            fontSize: '3rem',
            fontWeight: 'bold',
            textAlign: 'center',
            color: '#272932',
            fontFamily: 'Arial, Helvetica, sans-serif',
            margin: 0
          }}>
            Welcome to your Todo app
          </h1>
        </div>
      </div>
    </div>
  );
}
