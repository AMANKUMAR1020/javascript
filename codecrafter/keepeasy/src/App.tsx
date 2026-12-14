import './App.css';
import { Routes, Route } from 'react-router';
import Dashboard from './components/Dashboard';
import AuthLayout from './components/AuthLayout';
import Login from './pages/Login';
import Register from './pages/Register';
import Dev from './pages/Dev';
import DevLayout from './components/DevLayout';
import LandingPage from './pages/LandingPage';
import CreateBlog from './pages/CreateBlog';
import Blog from './pages/Blog';
import BlogList from './pages/BlogList';
import Profile from './pages/Profile';
import Admin from './pages/Admin';

function App() {
  return (
  <Routes>
      <Route element={<Dashboard/>}>

        <Route index element={<LandingPage/>}/>

        <Route element={<AuthLayout/>}>
          <Route path='login' element={<Login/>}/>
          <Route path='register' element={<Register/>}/>
          <Route path='profile' element={<Profile/>}/>
          <Route path='admin' element={<Admin/>}/>
        </Route>


        <Route path="dev" element={<DevLayout />}>
          <Route index element={<Dev />} />
          <Route path="new" element={<CreateBlog />} />
          <Route path="blogs" element={<BlogList />} />
          <Route path="blogs/:id" element={<Blog />} />
        </Route>

      </Route>
  </Routes>
  );
}

export default App;
