import classes from './P1_sec2.module.scss';
import { Photos } from '../../../Photos.js';

export default function P1_sec2() {
    const cuisines = [
        {
            img: Photos.p1sec21,
            title: 'Middle - East Food',
            desc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,',
        },
        {
            img: Photos.p1sec22,
            title: 'Korean Food',
            desc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,',
        },
        {
            img: Photos.p1sec23,
            title: 'Western Food',
            desc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,',
        },
        {
            img: Photos.p1sec24,
            title: 'Chinese Food',
            desc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium,',
        },
    ];

    return (
        <section className={classes.P1_sec2}>
            <div className={classes.container}>
                <div className={classes.titleBlock}>
                    <span className={classes.subtitle}>Discover</span>
                    <h2>Our Specialist Cuisine</h2>
                </div>

                <div className={classes.grid}>
                    {cuisines.map((item, index) => (
                        <div key={index} className={classes.card}>
                            <img src={item.img} alt={item.title} />
                            <div className={classes.info}>
                                <h3>{item.title}</h3>
                                <p>{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}