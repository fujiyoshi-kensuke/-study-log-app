import { NavLink } from 'react-router-dom';

function Header() {
    return(
        <header className="site-header">
            <h1>Study Log App</h1>
            <div className="header-nav">
                <NavLink
                    to="/"
                    className={({ isActive }) => (isActive ? "active-nav" : "")}
                    >
                    All Logs
                </NavLink>
                <NavLink
                    to="/create"
                    className={({ isActive }) => (isActive ? "active-nav" : "")}
                    >
                    Create Log
                </NavLink>
            </div>
        </header>
    );
}

export default Header;