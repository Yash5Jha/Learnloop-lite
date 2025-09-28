import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { MyLearningCourse } from '../types';
import ProgressBar from '../components/ProgressBar';

const MyLearning = () => {
    const [enrolledCourses, setEnrolledCourses] = useState<MyLearningCourse[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMyLearning = async () => {
            try {
                const response = await api.get('/enrollments/my-learning');
                setEnrolledCourses(response.data);
            } catch (error) {
                console.error("Failed to fetch enrolled courses:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchMyLearning();
    }, []);

    return (
        <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">My Learning</h1>
            {loading ? (
                <div className="text-center"><span className="loading loading-spinner loading-lg"></span></div>
            ) : enrolledCourses.length > 0 ? (
                <div className="space-y-4">
                    {enrolledCourses.map(course => (
                        <div key={course.id} className="card lg:card-side bg-base-100 shadow-md">
                            <figure className="lg:w-1/3">
                                <img src={course.image_url} alt={course.title} className="w-full h-full object-cover"/>
                            </figure>
                            <div className="card-body lg:w-2/3">
                                <h2 className="card-title">{course.title}</h2>
                                <p className="text-sm text-gray-500">{course.instructor_name}</p>
                                <div className="my-2">
                                    <ProgressBar value={course.progress_percentage} />
                                    <p className="text-xs text-right mt-1">{Math.round(course.progress_percentage)}% Complete</p>
                                </div>
                                <div className="card-actions justify-end">
                                    <Link to={`/course/${course.id}`} className="btn btn-primary">
                                        Continue Learning
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-10">
                    <h3 className="text-xl font-semibold">You are not enrolled in any courses yet.</h3>
                    <Link to="/catalog" className="btn btn-primary mt-4">Browse Courses</Link>
                </div>
            )}
        </div>
    );
};

export default MyLearning; 
