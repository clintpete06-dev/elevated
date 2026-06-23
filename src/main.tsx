import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ConvexProvider, ConvexReactClient } from 'convex/react';
import App from './App.tsx';
import './index.css';

const convexUrl = import.meta.env.VITE_CONVEX_URL;
const convexClient = convexUrl ? new ConvexReactClient(convexUrl) : null;

function Root() {
  if (!convexClient) {
    return (
      <StrictMode>
        <App />
      </StrictMode>
    );
  }
  return (
    <StrictMode>
      <ConvexProvider client={convexClient}>
        <App />
      </ConvexProvider>
    </StrictMode>
  );
}

createRoot(document.getElementById('root')!).render(<Root />);
