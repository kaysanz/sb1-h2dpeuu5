import React from 'react';

const Page: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <div className="max-w-6xl mx-auto px-4 pb-24 pt-6">
        {children}
      </div>
    </div>
  );
};

export default Page;
