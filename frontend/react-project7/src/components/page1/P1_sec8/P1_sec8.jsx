import { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import classes from './P1_sec8.module.scss';
import { Photos } from '../../../Photos.js';

export default function P1_sec8() {
    const [offers, setOffers] = useState([]);

    useEffect(() => {
        fetch('http://localhost:3000/api/p1sec8')
            .then((res) => res.json())
            .then((data) => setOffers(data))
            .catch((err) => console.error('Ошибка загрузки отзывов:', err));
    }, []);

    return (
        <section className={classes.P1_sec8}>
            <div className={classes.container}>
                <div className={classes.titleBlock}>
                    <span className={classes.subtitle}>Testimonials</span>
                    <h2>Customer Reviews</h2>
                </div>

                {offers.length > 0 && (
                    <Swiper
                        slidesPerView={1}
                        loop={true}
                        navigation={true}
                        modules={[Navigation]}
                        className={classes.reviewsSwiper}
                    >
                        {offers.map((item) => (
                            <SwiperSlide key={item.id} className={classes.slide}>
                                <p className={classes.reviewText}>{item.review}</p>
                                <img src={Photos.kav} alt="" className={classes.kav} />
                                <h3 className={classes.customer}>{item.customer}</h3>
                            </SwiperSlide>
                        ))}
                    </Swiper>
                )}
            </div>
        </section>
    );
}