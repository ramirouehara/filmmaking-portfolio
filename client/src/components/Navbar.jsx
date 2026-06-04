import { Link } from 'react-router-dom';
import './nav.css';

function Navbar() {
    return (
        <>
            <nav>
                <img src='/logo.png' alt='logo' className='imagen'/>
                <div className='navdiv'>
                    <Link to='/'>Portfolio</Link>
                    <Link to='/about'>About Me</Link>
                    <Link to='/contact'>Contact</Link>
                </div>
            </nav>
        </>
    )
}

export default Navbar;