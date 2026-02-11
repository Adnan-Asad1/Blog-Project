import { Route, Routes } from 'react-router-dom';
import BlogPage from '../components/BlogPage';
import CreatePage from '../components/CreatePage';


function App() {
  return (
    <>
      {/* 🔹 Navbar / Header */}
      <div className="bg-black text-center py-4 shadow-lg">
        <h1 className="text-white text-xl font-bold">
          React & Laravel Blog App
        </h1>
      </div>

      <Routes>
        <Route path='/' element={ <BlogPage /> } />
        <Route path='/create' element={ <CreatePage /> } />
      </Routes>

     
      
    </>
  );
}

export default App;