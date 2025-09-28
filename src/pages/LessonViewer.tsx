import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { CourseDetail as CourseDetailType, Lesson } from '../types';
import { FiArrowLeft, FiArrowRight, FiCheckCircle } from 'react-icons/fi';

const LessonViewer = () => {
    const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
    const navigate = useNavigate();
    const [course, setCourse] = useState<CourseDetailType | null>(null);
    const [currentLesson, setCurrentLesson] = useState<Lesson | null>(null);
    const [loading, setLoading] = useState(true);
    const [isCompleted, setIsCompleted] = useState(false);

    useEffect(() => {
        const fetchCourseData = async () => {
            try {
                const response = await api.get(`/courses/${courseId}`);
                setCourse(response.data);
                const lesson = response.data.lessons.find((l: Lesson) => l.id === parseInt(lessonId!));
                setCurrentLesson(lesson);
            } catch (error) {
                console.error("Failed to fetch course data:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourseData();
    }, [courseId, lessonId]);

    const handleNavigate = (direction: 'prev' | 'next') => {
        if (!course || !currentLesson) return;
        const currentIndex = course.lessons.findIndex(l => l.id === currentLesson.id);
        const newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
        if (newIndex >= 0 && newIndex < course.lessons.length) {
            const nextLesson = course.lessons[newIndex];
            navigate(`/learn/${courseId}/lesson/${nextLesson.id}`);
        }
    };

    const handleMarkComplete = async () => {
        try {
            await api.post(`/enrollments/progress/lesson/${lessonId}`);
            setIsCompleted(true);
        } catch (error) {
            console.error("Failed to mark lesson complete:", error);
            alert("Could not mark lesson as complete.");
        }
    };

    if (loading) return <div className="text-center"><span className="loading loading-spinner loading-lg"></span></div>;
    if (!course || !currentLesson) return <p>Lesson not found.</p>;

    const currentIndex = course.lessons.findIndex(l => l.id === currentLesson.id);
    const isFirstLesson = currentIndex === 0;
    const isLastLesson = currentIndex === course.lessons.length - 1;

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-2">{course.title}</h1>
            <h2 className="text-xl text-gray-600 mb-6">{`Lesson ${currentLesson.order}: ${currentLesson.title}`}</h2>
            
            <div className="aspect-video bg-black rounded-lg mb-6">
                <iframe
                    className="w-full h-full"
                    src={currentLesson.video_url}
                    title={currentLesson.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm">
                <h3 className="font-bold text-lg mb-2">Lesson Details</h3>
                <p className="text-gray-700">{currentLesson.content}</p>
            </div>
            
            <div className="flex justify-between items-center mt-8">
                <button onClick={() => handleNavigate('prev')} className="btn" disabled={isFirstLesson}>
                    <FiArrowLeft className="mr-2"/> Previous Lesson
                </button>
                <button onClick={handleMarkComplete} className={`btn ${isCompleted ? 'btn-success' : 'btn-primary'}`} disabled={isCompleted}>
                    <FiCheckCircle className="mr-2"/> {isCompleted ? 'Completed' : 'Mark as Complete'}
                </button>
                <button onClick={() => handleNavigate('next')} className="btn" disabled={isLastLesson}>
                    Next Lesson <FiArrowRight className="ml-2"/>
                </button>
            </div>
        </div>
    );
};

export default LessonViewer;
