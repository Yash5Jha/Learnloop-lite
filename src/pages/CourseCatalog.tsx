import { useEffect, useState } from 'react';
import { api } from '../services/api';
import CourseCard from '../components/CourseCard';
import { CourseList } from '../types';
import { FiSearch, FiFilter } from 'react-icons/fi';

const CourseCatalog = () => {
    const [courses, setCourses] = useState<CourseList[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const delayDebounceFn = setTimeout(() => {
            const fetchCourses = async () => {
                setLoading(true);
                try {
                    const response = await api.get('/courses', { params: { search: searchTerm } });
                    setCourses(response.data);
                } catch (error) {
                    console.error("Failed to fetch courses:", error);
                } finally {
                    setLoading(false);
                }
            };
            fetchCourses();
        }, 300);
        return () => clearTimeout(delayDebounceFn);
    }, [searchTerm]);

    return (
        <div className="px-4 md:px-0">
            <h1 className="text-3xl font-bold mb-6 text-center">Course Catalog</h1>

            <div className="flex gap-4 mb-8">
                <div className="relative flex-grow">
                    <input type="text" placeholder="Search courses..."
                        className="input input-bordered w-full pr-10"
                        value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
                    <FiSearch className="absolute top-1/2 right-4 -translate-y-1/2 text-gray-400" />
                </div>
                <button className="btn btn-outline btn-square"><FiFilter /></button>
            </div>
            
            {loading ? (
                <div className="text-center py-10"><span className="loading loading-spinner loading-lg"></span></div>
            ) : courses.length > 0 ? (
                <div className="space-y-4">
                    {courses.map(course => <CourseCard key={course.id} course={course} />)}
                </div>
            ) : (
                <div className="text-center py-10">
                    <h3 className="text-xl font-semibold">No Courses Found</h3>
                    <p className="text-gray-500">Try adjusting your search term.</p>
                </div>
            )}
        </div>
    );
};

export default CourseCatalog;