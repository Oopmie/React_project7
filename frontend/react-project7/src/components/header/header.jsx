import { NavLink } from 'react-router-dom';
import classes from './Header.module.scss';
import { Photos } from '../../Photos.js';

export default function Header() {
    const active = ({ isActive }) => `${classes.navlink} ${isActive ? classes.active : ''}`;
    const stub = (e) => e.preventDefault();

    return (
        <header className={classes.header}>
            <nav className={classes.nav}>
                <NavLink to="/" className={classes.logo}>
                    <img src={Photos.logo} alt="Exotic Indian Eats" />
                </NavLink>

                <div className={classes.links}>
                    <NavLink to="/" className={active}>Home</NavLink>
                    <NavLink to="/menu" className={active}>Our Menu</NavLink>
                    <NavLink to="/gallery" className={active}>Gallery</NavLink>
                    <NavLink to="/about" className={active}>About Us</NavLink>
                    <NavLink to="/more" className={active}>More</NavLink>
                </div>
            </nav>
        </header>
    );
}