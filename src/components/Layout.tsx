import React from 'react';
import Navbar from './Navbar';
import BottomNav from './BottomNav';

// The Layout component acts as a consistent wrapper for all pages in the application.
// It receives the content of the current page as its 'children'.
const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    // This div creates a full-height flex container, ensuring the footer/bottom nav can stick to the bottom.
    <div className="flex flex-col min-h-screen bg-gray-50">
      
      {/* The top navigation bar, always visible on all screen sizes. */}
      <Navbar />

      {/* The main content area where the page components (Home, Catalog, etc.) will be rendered. */}
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      
      {/* The bottom navigation bar, which is designed to be visible only on mobile screens. */}
      <BottomNav />
      
    </div>
  );
};

export default Layout;
