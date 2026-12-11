import PageBanner from '../../components/Pagebanner/PageBanner.jsx';
import P2_sec2 from '../../components/page2/P2_sec2/P2_sec2.jsx';
import P2_sec3 from '../../components/page2/P2_sec3/P2_sec3.jsx';
import P2_sec4 from '../../components/page2/P2_sec4/P2_sec4.jsx';
import P2_sec5 from '../../components/page2/P2_sec5/P2_sec5.jsx';
import P2_sec6 from '../../components/page2/P2_sec6/P2_sec6.jsx';
// import P2_sec7 from '../../components/page2/P2_sec7/P2_sec7.jsx';
import P1_sec10 from '../../components/page1/P1_sec10/P1_sec10.jsx';
import Footer from '../../components/Footer/Footer.jsx';

export default function Page2() {
    return (
        <main>
            <PageBanner title="Our Menu" />
            <P2_sec2 />
            <P2_sec3 />
            <P2_sec4 />
            <P2_sec5 />
            <P2_sec6 />
            {/* <P2_sec7 /> */}
            <P1_sec10/>
            <Footer />
        </main>
    );
}