import { useEffect, useState } from 'react';
import classes from './P2_sec5.module.scss';

export default function P2_sec5() {
    const [menuItems, setMenuItems] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/api/p2sec5')
            .then((res) => res.json())
            .then((data) => setMenuItems(data))
            .catch((err) => console.error('Ошибка загрузки меню:', err));
    }, []);

    return (
        <section className={classes.P2_sec5}>
            <div className={classes.container}>
                <div className={classes.menuCard}>
                    <h2 className={classes.menuTitle}>Exotic Biryani’s</h2>
                    {menuItems.map((item) => (
                        <div key={item.id} className={classes.menuItem}>
                            <div className={classes.topRow}>
                                <h3>{item.meal}</h3>
                                <span className={classes.dots}></span>
                                <span className={classes.price}>
                                    ${Number(item.price)}
                                </span>
                            </div>
                            <p>{item.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}