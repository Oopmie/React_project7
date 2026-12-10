import { useEffect, useState } from 'react';
import classes from './P2_sec2.module.scss';
import { Photos } from '../../../Photos.js';

export default function P2_sec2() {
    const [promos, setPromos] = useState([]);

    const fallbackPhotos = [
        Photos.p2sec21,
        Photos.p2sec22,
        Photos.p2sec23,
        Photos.p2sec24,
    ];

    useEffect(() => {
        fetch('http://localhost:3000/api/p2sec2')
            .then((res) => res.json())
            .then((data) => setPromos(data))
            .catch((err) => console.error('Ошибка загрузки акций:', err));
    }, []);

    return (
        <section className={classes.P2_sec2}>
            <div className={classes.container}>
                <div className={classes.titleBlock}>
                    <span className={classes.subtitle}>Hot Promo</span>
                    <h2>Special Offer on Sunday</h2>
                </div>

                <div className={classes.cardsRow}>
                    {promos.map((item, index) => (
                        <div key={item.id} className={classes.card}>
                            <div className={classes.imgBox}>
                                <img
                                    src={fallbackPhotos[index] || item.img}
                                    alt={item.meal}
                                />
                                <span className={classes.badge}>50% Off</span>
                            </div>

                            <h3>{item.meal}</h3>
                            <span className={classes.price}>
                                ${Number(item.price)}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}