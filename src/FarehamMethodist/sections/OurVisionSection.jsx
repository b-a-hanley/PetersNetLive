import { Divider, Row, TextContent } from "../../components/Section";
import { Image } from "./Image";
import { Subtitle } from "../../components/Text";

export default function OurVisionSection() {
    return (
        <>
            <Row>
                <Image path="Scripture.jpg"/>
                <TextContent>
                    <div class="py-3">
                        <Subtitle>Rooted in Scripture</Subtitle>
                        We believe the Bible is the foundation of Christian faith and life. Through preaching, teaching, and personal study, we seek to grow in understanding of God’s word and live faithfully in response to it.
                    </div>
                </TextContent>
            </Row>

            <Row>
                <TextContent>
                    <div class="py-3">
                        <Subtitle>Christ-Centred Worship</Subtitle>
                        Our worship is centred on Jesus Christ; celebrating His grace, death, and resurrection. Through prayer, singing, communion, and gathered worship, we seek to glorify God together.
                    </div>
                </TextContent>
                <Image path="Worship.jpg"/>
            </Row>

            <Row>
                <Image path="Service.jpg"/>
                <TextContent>
                    <div class="py-3">
                        <Subtitle>Serving Others</Subtitle>
                        Following the example of Christ, we are committed to serving our community with compassion, humility, and generosity. We believe faith should be lived out practically through love and care for others.
                    </div>
                </TextContent>
            </Row>

            <Divider>
                <Image path="Logo.svg" shadow={false}/>
                <TextContent>
                    <Subtitle>Growing in Faith Together</Subtitle>
                    We are a church committed to discipleship, fellowship, and prayer. Across all ages and backgrounds, we seek to encourage one another, deepen our faith, and share the hope of the Gospel within our community.
                </TextContent>
            </Divider>
        </>
    );
}