import classes from './P4_sec3.module.scss';

export default function P4_sec3() {
    const schedule = [
        { day: 'Monday', time: ': 09.00 - 23.00', closed: false },
        { day: 'Tuesday', time: ': 09.00 - 23.00', closed: false },
        { day: 'Wednesday', time: ': 09.00 - 23.00', closed: false },
        { day: 'Thursday', time: ': 09.00 - 23.00', closed: false },
        { day: 'Friday', time: ': 09.00 - 23.00', closed: false },
        { day: 'Saturday', time: ': 09.00 - 23.00', closed: false },
        { day: 'Sunday', time: 'Closed', closed: true },
    ];

    return (
        <section className={classes.P4_sec3}>
            <div className={classes.container}>
                <div className={classes.whiteCard}>
                    <span className={classes.subtitle}>Opening Hours</span>

                    <div className={classes.scheduleList}>
                        {schedule.map((item, index) => (
                            <div key={index} className={classes.row}>
                                <span className={classes.day}>{item.day}</span>
                                <span className={item.closed ? classes.closed : classes.time}>
                                    {item.time}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={classes.galleryGrid}>
                    <div className={classes.middleCol}>
                        <div className={classes.topPhoto}></div>
                        <div className={classes.bottomPhoto}></div>
                    </div>

                    <div className={classes.rightPhoto}></div>
                </div>
            </div>
        </section>
    );
}