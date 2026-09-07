import { BrowserRouter, Routes, Route } from 'react-router';
import { Layout } from './components';
import { Home, BoxBreathing } from './pages';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="box-breathing" element={<BoxBreathing />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
