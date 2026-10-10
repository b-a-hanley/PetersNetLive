import { VideoButtons } from "../../components/Button.jsx";
import { Page } from "../../components/Section.jsx";
import { Banner } from "../sections/Banner.jsx";
import { ImgPath } from "../Config.jsx"

export default function ChurchOnline() {
    return (
        <Page>
            <Banner>Online</Banner>
            <VideoButtons buttonArray = {[
                {
                    path: "/upside-down-kingdom",
                    title: "The Upside Down Kingdom of God",
                    text: `The series explores how God’s kingdom reverses normal expectations, where the servant becomes the one truly exalted.
                        It calls believers to live this “upside down” way—rejecting status and choosing humility, obedience, and service like Jesus.`,
                    imagePath: `${ImgPath}/Church1.png`,
                },
                {
                    path: "/video",
                    title: "Easter series",
                    text: `This sermon series explores what it means to walk closer to God in everyday life, moving from understanding that life happens, to learning to be guided by the Holy Spirit. It then calls us into intentional spiritual discipline and solitude, where we are shaped into the life God has planned for us.`,
                    imagePath: `${ImgPath}/Church1.png`,
                },
                {
                    path: "/video",
                    title: "The Golden Triangle",
                    text: `The “golden triangle” from Dallas Willard shows how real spiritual change happens. We are transformed through trials (James 1), life in the Spirit (Galatians 5), and intentional disciplines (Colossians 3). All three work together to form Christlike character.`,
                    imagePath: `${ImgPath}/Church1.png`,
                }
            ]}>
            </VideoButtons> 
        </Page>
    );
}