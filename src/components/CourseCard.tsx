import { Link } from 'react-router-dom';
import { CourseList } from '../types';
import { FiStar } from 'react-icons/fi';
import { formatCurrency } from '../utils/formatting'; // Make sure this import is here

const CourseCard = ({ course }: { course: CourseList }) => {
    return (
        <Link to={`/course/${course.id}`} className="card card-side bg-base-100 shadow-md">
            <figure className="w-1/3">
                <img src={course.image_url} alt={course.title} className="w-full h-full object-cover"/>
            </figure>
            <div className="card-body p-4 w-2/3">
                <h2 className="card-title text-base font-bold line-clamp-2">{course.title}</h2>
                <p className="text-xs text-gray-500">{course.instructor_name}</p>
                 <div className="flex items-center text-yellow-500 mt-1">
                    <FiStar size={14} className="fill-current" />
                    {/* Note: This rating is hardcoded to match the visual design */}
                    <span className="text-gray-600 ml-1 text-xs">4.8 (25 reviews)</span>
                </div>

                {/* --- THIS IS THE CORRECTED LINE --- */}
                {/* It now uses the formatCurrency function to display the price */}
                <p className="text-lg font-bold mt-2">{formatCurrency(course.price)}</p>

            </div>
        </Link>
    );
};

export default CourseCard;