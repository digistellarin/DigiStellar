import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import ErrorBoundary from './components/ErrorBoundary.tsx';
import App from './App.tsx';

/** Renders one page to HTML at build time. Keep the tree the same as main.tsx. */
export function render(url: string) {
  return renderToString(
    <StrictMode>
      <ErrorBoundary>
        <HelmetProvider>
          <StaticRouter location={url}>
            <App />
          </StaticRouter>
        </HelmetProvider>
      </ErrorBoundary>
    </StrictMode>,
  );
}
