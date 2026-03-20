import { Link, useLocation } from 'react-router';

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className='flex items-center justify-center w-full px-4 py-3 bg-white shadow-xs'>
      <div className='container max-w-6xl mx-auto flex items-center justify-between'>
        <Link to='/' className='flex items-center hover:opacity-80 transition-opacity'>
          <div className='w-10 h-10 bg-gray-300 rounded-full flex items-center justify-center'>
            <span className='text-gray-600 font-bold'>JB</span>
          </div>
          <span className='ml-3 text-xl font-bold'>Just Breathe</span>
        </Link>

        <div className='flex space-x-6'>
          <Link
            to='/box-breathing'
            className={`font-medium transition-colors ${
              location.pathname === '/box-breathing'
                ? 'text-blue-600 hover:text-blue-800'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            Box Breathing
          </Link>
          <span className='text-gray-400 cursor-not-allowed'>
            4-7-8 Breathing
          </span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
