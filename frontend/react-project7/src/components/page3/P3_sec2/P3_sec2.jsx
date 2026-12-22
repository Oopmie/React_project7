import classes from './P3_sec2.module.scss';
import { Photos } from '../../../Photos.js';

export default function P3_sec2() {
    return (
        <section className={classes.P3_sec2}>
            <div className={classes.container}>
                <div className={classes.topRow}>
                    <div className={classes.titleBlock}>
                        <span className={classes.subtitle}>About Us</span>
                        <h2>
                            High Service for All <br />
                            Customer
                        </h2>
                    </div>

                    <p>
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                        accusantium doloremque laudantium, totam rem aperiam,
                        eaque ipsa quae ab illo inventore veritatis et quasi architecto
                        beatae vitae dicta sunt explicabo.
                    </p>
                </div>

                <div className={classes.imgWrapper}>
                    <div className={classes.imgBox}>
                        <img src={Photos.p3sec2} />
                    </div>
                </div>

                <div className={classes.statsRow}>
                    <div className={classes.statItem}>
                        <span>8</span>
                        <p>Years Experience</p>
                    </div>

                    <div className={classes.statItem}>
                        <span>50+</span>
                        <p>Menu Dishes</p>
                    </div>
                </div>
            </div>
        </section>
    );
}