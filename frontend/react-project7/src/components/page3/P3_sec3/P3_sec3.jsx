import classes from './P3_sec3.module.scss';
import { Photos } from '../../../Photos.js';

export default function P3_sec3() {
    return (
        <section className={classes.P3_sec3}>
            <div className={classes.container}>
                <div className={classes.photoBox}>                </div>

                <div className={classes.rightBlock}>
                    <img src={Photos.kav} className={classes.quotes} />

                    <div className={classes.whiteCard}>
                        <span className={classes.subtitle}>Quotes</span>
                        <h2>Our Founder</h2>
                        <p>
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                            accusantium doloremque laudantium, totam rem aperiam,
                            eaque ipsa quae ab illo inventore veritatis et quasi architecto
                            beatae vitae dicta sunt explicabo.
                        </p>
                        <span className={classes.author}>Andrew Jonshon</span>
                    </div>
                </div>
            </div>
        </section>
    );
}