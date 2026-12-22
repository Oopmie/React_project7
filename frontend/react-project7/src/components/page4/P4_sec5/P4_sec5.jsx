import classes from './P4_sec5.module.scss';
import { Photos } from '../../../Photos.js';

export default function P4_sec5() {
    const stub = (e) => e.preventDefault();

    return (
        <section className={classes.P4_sec5}>
            <div className={classes.socialsBar}>
                <div className={classes.socialsContainer}>
                    <a href="#" onClick={stub} className={classes.socialItem} >
                        <img src={Photos.fb} />
                    </a>

                    <a href="#" onClick={stub} className={classes.socialItem} >
                        <img src={Photos.twi} />
                    </a>

                    <a href="#" onClick={stub} className={classes.socialItem} >
                        <img src={Photos.insta} />
                    </a>

                    <a href="#" onClick={stub} className={classes.socialItem} >
                        <img src={Photos.ytb} />
                    </a>

                    <a href="#" onClick={stub} className={classes.socialItem} >
                        <img src={Photos.line} />
                    </a>
                </div>
            </div>

            <div className={classes.mapBox}></div>
        </section>
    );
}
