import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import CourseCatalog from './pages/CourseCatalog';
import CourseDetail from './pages/CourseDetail';
import MyLearning from './pages/MyLearning';
import AIChat from './pages/AIChat';
import Login from './pages/Login';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';
import LessonViewer from './pages/LessonViewer';

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalog" element={<CourseCatalog />} />
        <Route path="/course/:courseId" element={<CourseDetail />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route path="/my-learning" element={<MyLearning />} />
          <Route path="/ai-chat" element={<AIChat />} />
          <Route path="/learn/:courseId/lesson/:lessonId" element={<LessonViewer />} />
        </Route>
      </Routes>
    </Layout>
  );
}

export default App; 
