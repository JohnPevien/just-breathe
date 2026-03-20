import { Outlet } from 'react-router';
import { Navbar, Footer } from '../components';

export default function Layout() {
  return (
    <div className='min-h-screen flex flex-col bg-gray-50'>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
}
