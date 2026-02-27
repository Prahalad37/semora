import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NoticeProvider } from './context/NoticeContext';
import Layout from './components/Layout';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import Register from './pages/Register';

// Department pages
import Admin from './pages/Admin';
import Students from './pages/Students';
import Faculty from './pages/Faculty';
import Admissions from './pages/Admissions';
import Attendance from './pages/Attendance';
import Finance from './pages/Finance';
import Exams from './pages/Exams';
import Academics from './pages/Academics';
import Library from './pages/Library';
import Hostel from './pages/Hostel';
import Transport from './pages/Transport';
import Reports from './pages/Reports';

const departments = [
  { path: 'admin', name: 'Admin', element: <Admin /> },
  { path: 'students', name: 'Students', element: <Students /> },
  { path: 'faculty', name: 'Faculty', element: <Faculty /> },
  { path: 'admissions', name: 'Admissions', element: <Admissions /> },
  { path: 'attendance', name: 'Attendance', element: <Attendance /> },
  { path: 'finance', name: 'Finance', element: <Finance /> },
  { path: 'exams', name: 'Exams', element: <Exams /> },
  { path: 'academics', name: 'Academics', element: <Academics /> },
  { path: 'library', name: 'Library', element: <Library /> },
  { path: 'hostel', name: 'Hostel', element: <Hostel /> },
  { path: 'transport', name: 'Transport', element: <Transport /> },
  { path: 'reports', name: 'Reports', element: <Reports /> },
];

function App() {
  return (
    <AuthProvider>
      <NoticeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Layout departments={departments} />
              </PrivateRoute>
            }
          >
            <Route index element={<Dashboard />} />
            {departments.map((d) => (
              <Route key={d.path} path={d.path} element={d.element} />
            ))}
          </Route>
        </Routes>
      </BrowserRouter>
      </NoticeProvider>
    </AuthProvider>
  );
}

function Dashboard() {
  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-800 mb-4">Dashboard</h1>
      <p className="text-gray-600">Welcome to Semora School Management. Select a department from the sidebar.</p>
    </div>
  );
}

export default App;
