import { Photos } from '../../../Photos';
import classes from './P4_sec2.module.scss';

export default function P4_sec2() {
    return (
        <section className={classes.P4_sec2}>
            <div className={classes.container}>
                <div className={classes.left_cont}>
                    <span className={classes.subtitle}>Reach Us</span>
                    <h2>Get in Touch with Us</h2>
                    <p className={classes.desc}>
                        Sed ut perspiciatis unde omnis iste natus error sit
                        voluptatem accusantium doloremque laudantium,
                        totam rem aperiam, eaque ipsa quae ab illo inventore
                        veritatis et quasi architecto beatae vitae dicta sunt
                    </p>

                    <div className={classes.contacts}>
                        <div className={classes.contactItem}>
                            <div className={classes.iconCircle}>
                                <img src={Photos.v1} alt="" />
                            </div>
                            <div className={classes.contactInfo}>
                                <h3>+91 9515 889 944</h3>
                                <span>Telephone</span>
                            </div>
                        </div>

                        <div className={classes.contactItem}>
                            <div className={classes.iconCircle}>
                                <img src={Photos.v2} alt="" />
                            </div>
                            <div className={classes.contactInfo}>
                                <h3>hello@exoticindiaeats.com</h3>
                                <span>Email</span>
                            </div>
                        </div>

                        <div className={classes.contactItem}>
                            <div className={classes.iconCircle}>
                                <img src={Photos.v3} alt="" />
                            </div>
                            <div className={classes.contactInfo}>
                                <h3>Braga St 28, Bandung, West Java</h3>
                                <span>Location</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className={classes.right_cont}>
                    <h3>Contact Form</h3>

                    <form className={classes.form} onSubmit={(e) => e.preventDefault()}>
                        <input type="text" placeholder="Name" className={classes.fullInput} />
                        <input type="email" placeholder="Email" className={classes.fullInput} />

                        <div className={classes.row}>
                            <input type="tel" placeholder="Phone Number" />
                            <input type="text" placeholder="Subject" />
                        </div>

                        <textarea placeholder="Message..." rows="5"></textarea>

                        <button type="submit" className={classes.submitBtn}>
                            SUBMIT
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}