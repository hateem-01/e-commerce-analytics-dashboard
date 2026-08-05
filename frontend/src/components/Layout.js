import NavBar from './NavBar';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div className="flex min-h-screen dark:bg-gray-900">
      <Sidebar />
      <div className="flex-1">
        <NavBar />
        <main className="p-6">
          {children}
        </main>
      </div>
    </div>
  );
}