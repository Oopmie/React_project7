import { useEffect, useState } from 'react';
import classes from './P1_sec6.module.scss';
import { Photos } from '../../../Photos.js';

export default function P1_sec6() {
    const [offers, setOffers] = useState([]);

    const fallbackPhotos = [Photos.p1sec61, Photos.p1sec62, Photos.p1sec63];

    useEffect(() => {
        fetch('http://localhost:3000/api/p1sec6')
            .then((res) => res.json())
            .then((data) => setOffers(data))
            .catch((err) => console.error('Ошибка загрузки комбо:', err));
    }, []);

    return (
        <section className={classes.P1_sec6}>
            <div className={classes.container}>
                <div className={classes.titleBlock}>
                    <span className={classes.subtitle}>Combo Offers</span>
                    <h2>Best Recommendation Menu</h2>
                </div>

                <div className={classes.cardsRow}>
                    {offers.map((item, index) => (
                        <div key={item.id} className={classes.card}>
                            <img
                                src={fallbackPhotos[index] || item.img}
                                alt={item.title}
                            />

                            <div className={classes.whiteBox}>
                                <div className={classes.cardTitle}>
                                    <span className={classes.line}></span>
                                    <h3>{item.title}</h3>
                                </div>

                                {item.items && item.items.length > 0 && (
                                    <ul className={classes.itemsList}>
                                        {item.items.map((dish, i) => (
                                            <li key={i}>{dish}</li>
                                        ))}
                                    </ul>
                                )}

                                {item.price && (
                                    <div className={classes.priceRow}>
                                        <span className={classes.amount}>
                                            ${Number(item.price)}
                                        </span>
                                        <span className={classes.perPerson}>
                                            / person
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}