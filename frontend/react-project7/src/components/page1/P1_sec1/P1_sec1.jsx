import Header from '../../header/header.jsx';
import classes from './P1_sec1.module.scss';
import { Photos } from '../../../Photos.js';

export default function P1_sec1() {
    return (
        <section className={classes.P1_sec1}>
            <Header />
            <div className={classes.container}>
                <div className={classes.left_cont}>
                    <span className={classes.subtitle}>
                        Welcome to Exotica Indian Eats
                    </span>
                    <h1>
                        The Authentic <br />
                        South Indian Food
                    </h1>
                    <p>
                        Sed ut perspiciatis unde omnis iste natus error sit <br />
                        voluptatem accusantium doloremque laudantium
                    </p>
                    <button type="button" className={classes.knowBtn}>
                        KNOW MORE
                    </button>
                </div>

                <div className={classes.right_cont}>
                    <img src={Photos.headerimg} alt="South Indian Food" />
                </div>
            </div>
        </section>
    );
}