import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { CourseDetail as CourseDetailType } from '../types';
import { useAuthStore } from '../store/authStore';
import { FiBookOpen, FiClock, FiBarChart2, FiStar, FiUser } from 'react-icons/fi';
import { formatCurrency } from '../utils/formatting';

const CourseDetail = () => {
    const { courseId } = useParams<{ courseId: string }>();
    const navigate = useNavigate();
    const { isAuthenticated, user } = useAuthStore();
    const [course, setCourse] = useState<CourseDetailType | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [rating, setRating] = useState(0);
    const [comment, setComment] = useState('');

    useEffect(() => {
        const fetchCourse = async () => {
            try {
                const response = await api.get(`/courses/${courseId}`);
                setCourse(response.data);
            } catch (err) {
                setError('Failed to fetch course details.');
            } finally {
                setLoading(false);
            }
        };
        if (isAuthenticated) {
            fetchCourse();
        } else {
            navigate('/login', { state: { from: location.pathname } });
        }
    }, [courseId, isAuthenticated, navigate]);
    
    const handleEnroll = async () => {
        try {
            await api.post(`/enrollments/enroll/${courseId}`);
            setCourse(prev => prev ? { ...prev, is_enrolled: true } : null);
        } catch (error) {
            alert('Failed to enroll in the course.');
        }
    };
    
    const handleGoToCourse = () => {
        if(course && course.lessons.length > 0) {
            navigate(`/learn/${course.id}/lesson/${course.lessons[0].id}`);
        }
    };
    
    const handleReviewSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (rating === 0 || !comment.trim()) return;
        try {
            const response = await api.post(`/courses/${courseId}/reviews`, { rating, comment });
            const newReview = { ...response.data, user: user! };
            setCourse(prev => prev ? { ...prev, reviews: [newReview, ...prev.reviews] } : null);
            setRating(0);
            setComment('');
        } catch (error) {
            alert("Failed to submit review.");
        }
    };

    if (loading) return <div className="text-center"><span className="loading loading-spinner loading-lg"></span></div>;
    if (error) return <p className="text-red-500">{error}</p>;
    if (!course) return <p>Course not found.</p>;

    const StarRating = ({ value, onClick }: { value: number, onClick?: (rating: number) => void }) => (
        <div className="flex items-center gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
                <FiStar key={star} size={20} className={`${value >= star ? 'text-yellow-400 fill-current' : 'text-gray-300'} ${onClick ? 'cursor-pointer' : ''}`}
                    onClick={() => onClick && onClick(star)} />
            ))}
        </div>
    );

    return (
        <div className="max-w-6xl mx-auto px-4">
            <div className="bg-base-200 p-8 rounded-lg -mx-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">{course.title}</h1>
                        <p className="text-lg text-gray-600 mb-4">{course.description}</p>
                        <div className="flex items-center gap-4 text-sm">
                            <div className="flex items-center gap-2"><FiUser /><span>{course.instructor_name}</span></div>
                            <div className="flex items-center gap-2"><FiBarChart2 /><span>{course.level}</span></div>
                            <div className="flex items-center gap-2"><FiClock /><span>{course.duration_hours} hours</span></div>
                        </div>
                    </div>
                    <div className="flex flex-col items-center justify-center">
                        <div className="card bg-white shadow-lg w-full">
                            <figure><img src={course.image_url} alt={course.title} className="w-full h-40 object-cover"/></figure>
                            <div className="card-body p-4 items-center text-center">
                                <h2 className="card-title text-2xl">{formatCurrency(course.price)}</h2>
                                {course.is_enrolled ? (
                                    <button onClick={handleGoToCourse} className="btn btn-primary btn-block mt-4">Go to Course</button>
                                ) : (
                                    <button onClick={handleEnroll} className="btn btn-primary btn-block mt-4">Enroll Now</button>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">Course Syllabus</h2>
                    <ul className="space-y-3">
                        {course.lessons.map(lesson => (
                            <li key={lesson.id} className="p-4 bg-white rounded-lg shadow-sm flex items-center gap-4">
                               <FiBookOpen className="text-primary"/>
                               <div>
                                 <h3 className="font-semibold">{`Module ${lesson.order}: ${lesson.title}`}</h3>
                                 <p className="text-sm text-gray-500">Video Lesson</p>
                               </div>
                            </li>
                        ))}
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl font-bold mb-4">Student Reviews</h2>
                    {course.is_enrolled && (
                        <form onSubmit={handleReviewSubmit} className="bg-white p-4 rounded-lg shadow-sm mb-6">
                            <h3 className="font-semibold mb-2">Write a Review</h3>
                            <div className="mb-2"><StarRating value={rating} onClick={setRating} /></div>
                            <textarea className="textarea textarea-bordered w-full" placeholder="Share your thoughts..." value={comment} onChange={(e) => setComment(e.target.value)}></textarea>
                            <button type="submit" className="btn btn-primary btn-sm mt-2">Submit</button>
                        </form>
                    )}
                    <div className="space-y-4">
                        {course.reviews.length > 0 ? course.reviews.map(review => (
                            <div key={review.id} className="p-4 bg-white rounded-lg shadow-sm">
                                <div className="flex items-center justify-between mb-1">
                                    <span className="font-semibold">{review.user.username}</span>
                                    <span className="text-xs text-gray-500">{new Date(review.created_at).toLocaleDateString()}</span>
                                </div>
                                <StarRating value={review.rating} />
                                <p className="text-gray-700 mt-2">{review.comment}</p>
                            </div>
                        )) : (<p className="text-gray-500">No reviews yet.</p>)}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CourseDetail;