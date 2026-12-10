import classes from './P1_sec10.module.scss';

export default function P1_sec10() {
    return (
        <section className={classes.P1_sec10}>
            <div className={classes.container}>
                <div className={classes.left_cont}>
                    <span className={classes.subtitle}>Newsletter</span>
                    <h2>Subscribe Now !</h2>
                </div>

                <div className={classes.right_cont}>
                    <form className={classes.form} onSubmit={(e) => e.preventDefault()}>
                        <input type="email" placeholder="Your Email" className={classes.fullInput} />
                        <button type="submit" className={classes.Btn}>SUBSCRIBE</button>
                    </form>
                </div>
            </div>
        </section>
    );
}