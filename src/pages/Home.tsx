import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import FeaturedCourseCard from '../components/FeaturedCourseCard';
import { CourseList } from '../types';

const Home = () => {
    const [courses, setCourses] = useState<CourseList[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const response = await api.get('/courses');
                setCourses(response.data);
            } catch (error) {
                console.error("Failed to fetch courses:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    return (
        <div className="space-y-8">
            {/* Featured Courses Section */}
            <div>
                <h2 className="text-2xl font-bold mb-4 px-4 md:px-0">Featured Courses</h2>
                {loading ? <div className="text-center"><span className="loading loading-spinner"></span></div> : (
                    // This div enables horizontal scrolling
                    <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 md:px-0 pb-4">
                        {courses.slice(0, 4).map(course => ( // Show first 4 as featured
                            <FeaturedCourseCard key={course.id} course={course} />
                        ))}
                    </div>
                )}
            </div>

            {/* Trending Courses Section (using the same component for simplicity) */}
            <div>
                <h2 className="text-2xl font-bold mb-4 px-4 md:px-0">Trending Courses</h2>
                 {loading ? <div className="text-center"><span className="loading loading-spinner"></span></div> : (
                    <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory px-4 md:px-0 pb-4">
                        {courses.slice(0).reverse().map(course => ( // Show all courses reversed as "trending"
                            <FeaturedCourseCard key={course.id} course={course} />
                        ))}
                    </div>
                )}
            </div>
            
            <div className="px-4 md:px-0">
                <Link to="/catalog" className="btn btn-primary btn-block">View All Courses</Link>
            </div>
        </div>
    );
};

export default Home;