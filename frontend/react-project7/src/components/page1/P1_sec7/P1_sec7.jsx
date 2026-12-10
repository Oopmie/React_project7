import classes from './P1_sec7.module.scss';

export default function P1_sec7() {
    return (
        <section className={classes.P1_sec7}>
            <div className={classes.container}>
                <div className={classes.left_cont}>
                    <span className={classes.subtitle}>Reservation</span>
                    <h2>
                        Fell Happiness by Making <br />
                        a Reservation
                    </h2>
                    <p>
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                        accusantium doloremque laudantium, totam rem aperiam,
                        eaque ipsa quae ab illo inventore veritatis et quasi
                        architectoerror sit voluptatem accusantium doloremque
                        laudantium ab illo inventore veritatis et quasi
                    </p>
                </div>

                <div className={classes.right_cont}>
                    <h3>Book Table</h3>

                    <form className={classes.form} onSubmit={(e) => e.preventDefault()}>
                        <input type="name" placeholder="Name" className={classes.fullInput} />

                        <div className={classes.row}>
                            <input type="phone" placeholder="Phone Number" />
                            <select defaultValue="2 Person">
                                <option value="1 Person">1 Person</option>
                                <option value="2 Person">2 Person</option>
                                <option value="4 Person">4 Person</option>
                                <option value="6 Person">6 Person</option>
                            </select>
                        </div>

                        <div className={classes.row}>
                            <select defaultValue="21/07/2024">
                                <option value="21/07/2024">21/07/2024</option>
                                <option value="22/07/2024">22/07/2024</option>
                                <option value="23/07/2024">23/07/2024</option>
                            </select>
                            <select defaultValue="19.00 PM">
                                <option value="18.00 PM">18.00 PM</option>
                                <option value="19.00 PM">19.00 PM</option>
                                <option value="20.00 PM">20.00 PM</option>
                            </select>
                        </div>

                        <button type="submit" className={classes.bookBtn}>
                            BOOK NOW
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}