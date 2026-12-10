import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) {
    return { error };
  }
  componentDidCatch(error, info) {
    console.error('MediVault 360 render error:', error, info);
  }
  render() {
    if (this.state.error) {
      return (
        <main style={{fontFamily:'Arial,sans-serif',maxWidth:760,margin:'60px auto',padding:24,color:'#243b36'}}>
          <h1 style={{color:'#087e70'}}>MediVault 360 could not load</h1>
          <p>The page encountered a rendering error. Copy the details below and share them so the issue can be fixed.</p>
          <pre style={{whiteSpace:'pre-wrap',background:'#f3f6f5',padding:16,borderRadius:8}}>{String(this.state.error?.stack || this.state.error)}</pre>
          <button onClick={() => window.location.reload()} style={{padding:'10px 16px',background:'#087e70',color:'white',border:0,borderRadius:8,cursor:'pointer'}}>Reload application</button>
        </main>
      );
    }
    return this.props.children;
  }
}
