export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen">
      <aside className="w-64 bg-gray-100 dark:bg-gray-800 p-4">
        {/* Sidebar content */}
      </aside>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
