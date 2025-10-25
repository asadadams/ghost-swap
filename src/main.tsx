// src/index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';
import { router } from './routes/routes';
import { ToastContainer } from 'react-toastify';
import { ThemeProvider } from './components/theme-provider';
import { wagmiConfig } from './lib/wagmi.ts';
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RainbowKitSetup } from './lib/rainbowkit';
import '@rainbow-me/rainbowkit/styles.css';

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 1000 * 60 } },  // Cache 1min
});

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <WagmiProvider config={wagmiConfig}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitSetup>
          <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
            <Provider store={store}>
              <RouterProvider router={router} />
              <ToastContainer />
            </Provider>
          </ThemeProvider>
        </RainbowKitSetup>
      </QueryClientProvider>
    </WagmiProvider>
  </React.StrictMode>,
);