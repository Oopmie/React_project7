import classes from './P2_sec7.module.scss';
import { Photos } from '../../../Photos.js';

export default function P2_sec7() {
    return (
        <section className={classes.P2_sec7}>
            <div className={classes.container}>
                <div className={classes.titleBlock}>
                    <span className={classes.subtitle}>Discover</span>
                    <h2>The Best Ingredients</h2>
                </div>

                <div className={classes.videoBox}>
                    <button type="button" className={classes.playBtn} >
                        <img src={Photos.playBtn} />
                    </button>
                </div>
            </div>
        </section>
    );
}