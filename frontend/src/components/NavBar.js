import ToggleDarkModeButton from './ToggleDarkModeButton';

export default function NavBar() {
  return (
    <nav className="bg-primary-gradient p-4 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        <div className="text-white text-2xl font-bold">Dashboard</div>
        <ToggleDarkModeButton />
      </div>
    </nav>
  );
}