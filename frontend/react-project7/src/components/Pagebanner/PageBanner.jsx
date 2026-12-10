import Header from '../header/header.jsx';
import classes from './PageBanner.module.scss';

export default function PageBanner({ title }) {
    return (
        <section className={classes.banner}>
            <Header />

            <div className={classes.container}>
                <h1>{title}</h1>
            </div>

            <div className={classes.decorLeft}></div>
            <div className={classes.decorRight}></div>
        </section>
    );
}
