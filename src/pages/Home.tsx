import { Link } from 'react-router';

export default function Home() {
  return (
    <main className='flex-grow container mx-auto px-4 py-8'>
      <div className='max-w-4xl mx-auto text-center'>
        <div className='mb-12'>
          <h1 className='text-5xl font-bold text-gray-900 mb-6'>
            Welcome to Just Breathe
          </h1>
          <p className='text-xl text-gray-600 mb-8'>
            Practice mindful breathing with our guided visualization exercises
          </p>
        </div>

        <div className='grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto'>
          <Link
            to='/box-breathing'
            className='group bg-white p-8 rounded-lg shadow-sm hover:shadow-md transition-shadow border border-gray-200 hover:border-blue-300'
          >
            <div className='mb-4'>
              <div className='w-16 h-16 bg-blue-100 rounded-lg flex items-center justify-center mx-auto group-hover:bg-blue-200 transition-colors'>
                <div className='w-8 h-8 border-2 border-blue-500 rounded'></div>
              </div>
            </div>
            <h2 className='text-2xl font-semibold text-gray-900 mb-2'>
              Box Breathing
            </h2>
            <p className='text-gray-600'>
              A simple 4-4-4-4 breathing pattern that helps calm your mind and
              reduce stress
            </p>
          </Link>

          <div className='bg-gray-50 p-8 rounded-lg shadow-sm border border-gray-200 opacity-60'>
            <div className='mb-4'>
              <div className='w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center mx-auto'>
                <div className='w-8 h-8 bg-gray-400 rounded-full'></div>
              </div>
            </div>
            <h2 className='text-2xl font-semibold text-gray-500 mb-2'>
              4-7-8 Breathing
            </h2>
            <p className='text-gray-500'>
              Coming soon: A relaxation technique that involves breathing in for
              4, holding for 7, and exhaling for 8
            </p>
          </div>
        </div>

        <div className='mt-16 max-w-2xl mx-auto'>
          <h3 className='text-2xl font-semibold text-gray-900 mb-4'>
            Benefits of Breathing Exercises
          </h3>
          <div className='grid grid-cols-1 md:grid-cols-3 gap-6 text-left'>
            <div className='bg-green-50 p-4 rounded-lg'>
              <h4 className='font-medium text-green-900 mb-2'>Stress Relief</h4>
              <p className='text-green-700 text-sm'>
                Regular breathing exercises help activate your body's relaxation
                response
              </p>
            </div>
            <div className='bg-blue-50 p-4 rounded-lg'>
              <h4 className='font-medium text-blue-900 mb-2'>
                Improved Focus
              </h4>
              <p className='text-blue-700 text-sm'>
                Mindful breathing enhances concentration and mental clarity
              </p>
            </div>
            <div className='bg-purple-50 p-4 rounded-lg'>
              <h4 className='font-medium text-purple-900 mb-2'>
                Better Sleep
              </h4>
              <p className='text-purple-700 text-sm'>
                Breathing techniques can help calm your mind before bedtime
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
