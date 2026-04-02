import { Link } from 'react-router-dom';

function Header() {
    return(
        <header className="site-header">
            <h1>Study Log App</h1>
            <div className="header-nav">
                <Link to="/">All Logs</Link>
                <Link to="/create">Create Log</Link>
            </div>
        </header>
    );
}

export default Header;