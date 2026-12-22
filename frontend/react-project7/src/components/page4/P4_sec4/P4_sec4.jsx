import classes from './P4_sec4.module.scss';

export default function P4_sec4() {
    return (
        <section className={classes.P4_sec4}>
            <div className={classes.container}>
                <div className={classes.left_cont}>
                    <span className={classes.subtitle}>Discover</span>
                    <h2>
                        Our Chef will Make <br />
                        You Satisfying
                    </h2>
                    <p>
                        Sed ut perspiciatis unde omnis iste natus error sit
                        voluptatem accusantium doloremque laudantium,
                        totam rem aperiam, eaque ipsa quae ab illo
                    </p>
                    <button type="button" className={classes.orderBtn}>
                        ORDER NOW
                    </button>
                </div>

                <div className={classes.right_cont}>
                    <div className={classes.photoBox}></div>
                </div>
            </div>
        </section>
    );
}