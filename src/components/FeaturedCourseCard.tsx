import { Link } from 'react-router-dom';
import { CourseList } from '../types';
import { FiStar } from 'react-icons/fi';
import { formatCurrency } from '../utils/formatting';

const FeaturedCourseCard = ({ course }: { course: CourseList }) => {
    return (
        // The outer Link makes the entire card clickable
        <Link to={`/course/${course.id}`} className="flex-shrink-0 w-64 snap-start">
            
            {/* The card itself with styling for shadow and background */}
            <div className="card bg-base-100 shadow-md h-full">
                
                {/* The course image */}
                <figure>
                    <img src={course.image_url} alt={course.title} className="h-40 w-full object-cover" />
                </figure>

                {/* The card content body */}
                <div className="card-body p-4 justify-between">
                    
                    {/* Top section with title, instructor, and rating */}
                    <div>
                        <h2 className="card-title text-base font-bold line-clamp-2">{course.title}</h2>
                        <p className="text-xs text-gray-500 mt-1">{course.instructor_name}</p>
                        <div className="flex items-center text-yellow-500 mt-1">
                            <FiStar size={14} className="fill-current" />
                            {/* Note: The rating is hardcoded to match the visual design, as the backend doesn't provide an aggregate rating. */}
                            <span className="text-gray-600 ml-1 text-xs">4.8</span>
                        </div>
                    </div>
                    
                    {/* Bottom section with the formatted price */}
                    <div className="card-actions justify-end mt-2">
                        <span className="text-lg font-bold text-primary">{formatCurrency(course.price)}</span>
                    </div>

                </div>
            </div>
        </Link>
    );
};

export default FeaturedCourseCard;