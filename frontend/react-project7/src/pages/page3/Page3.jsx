import PageBanner from '../../components/Pagebanner/PageBanner.jsx';
// import P3_sec2 from '../../components/page3/P3_sec2/P3_sec2.jsx';
// import P3_sec3 from '../../components/page3/P3_sec3/P3_sec3.jsx';
// import P3_sec4 from '../../components/page3/P3_sec4/P3_sec4.jsx';
import P1_sec8 from '../../components/page1/P1_sec8/P1_sec8.jsx';
import Footer from '../../components/Footer/Footer.jsx';

export default function Page3() {
    return (
        <main>
            <PageBanner title="About Us" />
            {/* <P3_sec2 />
            <P3_sec3 />
            <P3_sec4 /> */}
            <P1_sec8/>
            <Footer />
        </main>
    );
}