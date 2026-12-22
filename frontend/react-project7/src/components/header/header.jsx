import { NavLink, useLocation } from 'react-router-dom';
import classes from './Header.module.scss';
import { Photos } from '../../Photos.js';

export default function Header() {
    const location = useLocation();
    const isHome = location.pathname === '/';
    const isAbout = location.pathname === '/about';

    const active = ({ isActive }) => `${classes.navlink} ${isActive ? classes.active : ''}`;

    return (
        <header className={`${classes.header} ${!isHome ? classes.darkHeader : ''}`}>
            <nav className={classes.nav}>
                <NavLink to="/" className={classes.logo}>
                    <img src={Photos.logo} alt="Exotic Indian Eats" />
                </NavLink>

                <div className={classes.links}>
                    {isHome ? (
                        <>
                            <NavLink to="/" className={active}>Home</NavLink>
                            <NavLink to="/menu" className={active}>Our Menu</NavLink>
                            <NavLink to="/gallery" className={active}>Gallery</NavLink>
                            <NavLink to="/about" className={active}>About Us</NavLink>
                            <NavLink to="/contact" className={active}>More</NavLink>
                            <NavLink to="/register" className={classes.signBtn}>Sign In</NavLink>
                        </>
                    ) : (
                        <>
                            <NavLink to="/" className={active}>Home</NavLink>
                            <NavLink to="/menu" className={active}>Our Menu</NavLink>
                            {isAbout ? (
                                <NavLink to="/about" className={active}>About Us</NavLink>
                            ) : (
                                <NavLink to="/about" className={classes.navlink}>Reservation</NavLink>
                            )}
                            <a href="#" onClick={(e) => e.preventDefault()} className={classes.navlink}>News</a>
                            <NavLink to="/contact" className={active}>More</NavLink>
                        </>
                    )}
                </div>
            </nav>
        </header>
    );
}