import { Link, NavLink } from 'react-router-dom';
import { useAuthStore } from '../store/authStore';
import { FiLogOut, FiLogIn } from 'react-icons/fi';

const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuthStore();

    return (
        <div className="navbar bg-base-100 border-b sticky top-0 z-30 px-4">
            <div className="flex-1">
                <Link to="/" className="text-2xl font-bold text-primary">SkillStream</Link>
            </div>
            {/* Desktop Navigation (hidden on mobile) */}
            <div className="flex-none hidden md:flex items-center">
                <ul className="menu menu-horizontal px-1">
                    <li><NavLink to="/catalog">Catalog</NavLink></li>
                    {isAuthenticated && (
                        <>
                            <li><NavLink to="/my-learning">My Learning</NavLink></li>
                            <li><NavLink to="/ai-chat">AI Assistant</NavLink></li>
                        </>
                    )}
                </ul>
                <div className="divider divider-horizontal mx-1"></div>
                {isAuthenticated ? (
                    <div className="dropdown dropdown-end">
                        <label tabIndex={0} className="btn btn-ghost btn-circle avatar">
                            <div className="w-10 rounded-full bg-primary text-primary-content">
                                <span>{user?.username.charAt(0).toUpperCase()}</span>
                            </div>
                        </label>
                        <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52">
                            <li className="p-2">Signed in as <strong>{user?.username}</strong></li>
                            <li><a onClick={logout}><FiLogOut className="mr-2"/>Logout</a></li>
                        </ul>
                    </div>
                ) : (
                    <Link to="/login" className="btn btn-ghost"><FiLogIn className="mr-2"/>Login</Link>
                )}
            </div>
        </div>
    );
};

export default Navbar;