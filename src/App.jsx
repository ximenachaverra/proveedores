import React from 'react';
import { ProveedorProvider } from './hooks/useProveedores';
import AppRouter from './routes/AppRouter';

function App() {
  return (
    <ProveedorProvider>
      <div className="App bg-black min-h-screen">
        <AppRouter />
      </div>
    </ProveedorProvider>
  );
}

export default App;