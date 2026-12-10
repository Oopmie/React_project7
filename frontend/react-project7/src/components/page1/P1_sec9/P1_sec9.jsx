import { useEffect, useState } from 'react';
import classes from './P1_sec9.module.scss';
import { Photos } from '../../../Photos.js';

export default function P1_sec9() {
    const [recipes, setRecipes] = useState([]);

    const fallbackPhotos = [Photos.p1sec91, Photos.p1sec92, Photos.p1sec93];

    useEffect(() => {
        fetch('http://localhost:3000/api/p1sec9')
            .then((res) => res.json())
            .then((data) => setRecipes(data))
            .catch((err) => console.error('Ошибка загрузки рецептов:', err));
    }, []);

    return (
        <section className={classes.P1_sec9}>
            <div className={classes.container}>
                <div className={classes.titleBlock}>
                    <span className={classes.subtitle}>Recipes</span>
                    <h2>Tips & Tricks</h2>
                </div>

                <div className={classes.cardsRow}>
                    {recipes.map((item, index) => (
                        <div key={item.id} className={classes.card}>
                            <div className={classes.imgBox}>
                                <img
                                    src={fallbackPhotos[index] || item.img}
                                    alt={item.meal}
                                />
                            </div>

                            <div className={classes.info}>
                                <h3>{item.meal}</h3>
                                <p>{item.desctiption}</p>

                                <div className={classes.authorRow}>
                                    <span className={classes.avatar}></span>
                                    <span>{item.autor}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}