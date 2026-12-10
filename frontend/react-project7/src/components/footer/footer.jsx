import { NavLink } from 'react-router-dom';
import classes from './footer.module.scss';
import { Photos } from '../../Photos.js';

export default function Footer() {
    const stub = (e) => e.preventDefault();

    return (
        <footer className={classes.footer}>
            <div className={classes.container}>
                <div className={classes.topRow}>
                    <div className={classes.left_cont}>
                        <NavLink to="/" className={classes.logo}>
                            <img src={Photos.logo} alt="Exotic Indian Eats" />
                        </NavLink>

                        <p>
                            Lorem ipsum dolor sit amet, consectetur <br />
                            adipiscing elit, sed do eiusmod tempor <br />
                            Sed ut perspiciatis unde omnis iste
                        </p>

                        <div className={classes.socials}>
                            <a href="#" onClick={stub}><img src={Photos.fb} alt="facebook" /></a>
                            <a href="#" onClick={stub}><img src={Photos.twi} alt="twitter" /></a>
                            <a href="#" onClick={stub}><img src={Photos.insta} alt="instagram" /></a>
                            <a href="#" onClick={stub}><img src={Photos.ytb} alt="youtube" /></a>
                        </div>
                    </div>

                    <div className={classes.right_cont}>
                        <div className={classes.column}>
                            <h3>Menu</h3>
                            <span className={classes.goldLine}></span>
                            <NavLink to="/">Home</NavLink>
                            <NavLink to="/menu">Our Menu</NavLink>
                            <NavLink to="/about">About Us</NavLink>
                            <a href="#" onClick={stub}>News</a>
                        </div>

                        <div className={classes.column}>
                            <h3>Find Us</h3>
                            <span className={classes.goldLine}></span>
                            <p>
                                Manikonda, Hyderabad, <br />
                                Telangana, India, 500089
                            </p>
                            <p>+91 9515889944</p>
                            <a href="mailto:design@chasvi.com">design@chasvi.com</a>
                        </div>
                    </div>
                </div>

                <div className={classes.bottomRow}>
                    <p>© Copyright Chasvi Co 2020, All right reserved.</p>
                </div>
            </div>
        </footer>
    );
}