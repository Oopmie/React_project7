import classes from './P3_sec4.module.scss';
import { Photos } from '../../../Photos.js';

export default function P3_sec4() {
    const features = [
        {
            img: Photos.p1sec23,
            title: 'Delicious Cuisine',
            desc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium',
        },
        {
            img: Photos.p1sec22,
            title: 'Fast Delivery',
            desc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium',
        },
        {
            img: Photos.p1sec21,
            title: 'Professional Chef',
            desc: 'Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium',
        },
    ];

    return (
        <section className={classes.P3_sec4}>
            <div className={classes.container}>
                <div className={classes.left_cont}>
                    <span className={classes.subtitle}>Our Vision & Mission</span>

                    <div className={classes.list}>
                        {features.map((item, index) => (
                            <div key={index} className={classes.item}>
                                <div className={classes.iconCircle}>
                                    <img src={item.img} alt={item.title} />
                                </div>

                                <div className={classes.info}>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={classes.right_cont}>
                    <div className={classes.videoBox}>
                        <img src={Photos.playBtn} alt="" />
                    </div>
                </div>
            </div>
        </section>
    );
}