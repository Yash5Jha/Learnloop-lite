import { NavLink, useLocation } from 'react-router-dom';
import { FiHome, FiGrid, FiBookOpen, FiMessageSquare } from 'react-icons/fi';

const BottomNav = () => {
    const location = useLocation();

    // Hide bottom nav on lesson viewer page for an immersive experience
    if (location.pathname.includes('/learn/')) {
        return null;
    }

    const navLinkClass = ({ isActive }: { isActive: boolean }) =>
        `flex flex-col items-center justify-center text-sm gap-1 transition-colors ${
            isActive ? 'text-primary' : 'text-gray-400 hover:text-primary'
        }`;

    return (
        <nav className="btm-nav md:hidden border-t bg-white z-30">
            <NavLink to="/" className={navLinkClass}>
                <FiHome size={24} />
            </NavLink>
            <NavLink to="/catalog" className={navLinkClass}>
                <FiGrid size={24} />
            </NavLink>
            <NavLink to="/my-learning" className={navLinkClass}>
                <FiBookOpen size={24} />
            </NavLink>
            <NavLink to="/ai-chat" className={navLinkClass}>
                <FiMessageSquare size={24} />
            </NavLink>
        </nav>
    );
};

export default BottomNav;