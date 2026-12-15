export interface AuthLayoutProps {
  title: string;
  children: React.ReactNode;
  showBrand?: boolean;
}

export const AuthLayout = ({ title, children, showBrand = true }: AuthLayoutProps) => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 to-gray-900 text-white relative overflow-hidden">
      {showBrand && (
        <div className="fixed top-8 left-8 z-10">
          <h1 className="text-3xl font-bold text-orange-400">
            {title}
          </h1>
        </div>
      )}
      <div className="absolute inset-0 pointer-events-none">
        <svg
          width="100%"
          height="100%"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="absolute top-0 left-0"
        >
          <defs>
            <pattern id="grid" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
              <path d="M 8 0 L 0 0 0 8" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
      <main className="relative z-10 flex-1 flex items-center justify-center p-8">
        {children}
      </main>
    </div>
  );
};