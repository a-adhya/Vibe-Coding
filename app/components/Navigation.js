'use client';

import Link from 'next/link';

export default function Navigation() {
  return (
    <nav style={{ 
      width: '100%',
      padding: '16px 24px',
      backgroundColor: '#B6C2D9'
    }}>
      <div style={{
        maxWidth: '1152px',
        margin: '0 auto',
        display: 'flex',
        gap: '24px'
      }}>
        <Link 
          href="/"
          style={{ 
            fontSize: '18px',
            fontWeight: 'bold',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#272932',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
          onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
        >
          Home
        </Link>
        <Link 
          href="/todos"
          style={{ 
            fontSize: '18px',
            fontWeight: 'bold',
            fontFamily: 'Arial, Helvetica, sans-serif',
            color: '#272932',
            textDecoration: 'none'
          }}
          onMouseEnter={(e) => e.target.style.textDecoration = 'underline'}
          onMouseLeave={(e) => e.target.style.textDecoration = 'none'}
        >
          Todo Application
        </Link>
      </div>
    </nav>
  );
}
