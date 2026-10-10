import { Divider, Row, TextContent } from "../../components/Section";
import { Image } from "./Image";
import { Subtitle } from "../../components/Text";

export default function OurStorySection() {
    return (
        <>
            <Row>
                <Image path="Copnor.png"/>
                <TextContent>
                    <div class="py-3">
                        <Subtitle>St Mark’s Church</Subtitle>
                        St Mark’s Church was founded in 1926 to serve a growing suburban community on the edge of the city. Originally meeting in a church hall beside a row of terraced houses, it soon became a familiar part of local life through fêtes, harvest suppers, youth clubs, and Christmas concerts.
                        During the post-war years the church expanded steadily, becoming particularly known for its strong choir tradition and regular community events.
                    </div>
                </TextContent>
            </Row>

            <Row>
                <TextContent>
                    <div class="py-3">
                        <Subtitle>Elm Grove Chapel</Subtitle>
                        Elm Grove Chapel began as a small independent fellowship in the late 1930s, gathering in a converted school building before moving into its permanent chapel in 1954. It developed a reputation for warm and straightforward services, with much of church life centred around shared meals, coffee mornings, and practical support for local families.
                        The chapel remained closely tied to the surrounding neighbourhood for decades and hosted numerous community groups throughout the week.
                    </div>
                </TextContent>
                <Image path="Eastney.png"/>
            </Row>

            <Row>
                <Image path="PortsmouthMethodist.jpg"/>
                <TextContent>
                    <div class="py-3">
                        <Subtitle>Kingsley Hall</Subtitle>
                        Kingsley Hall was established in 1908 and built in a traditional red-brick Edwardian style. Originally intended as both a church and public meeting place, it regularly hosted lectures, amateur dramatics, and charity fundraisers alongside weekly worship.
                        Over the years it became known for its strong emphasis on music and civic involvement, drawing people from across the wider area rather than only the immediate parish.
                    </div>
                </TextContent>
            </Row>

            <Divider>
                <Image path="Logo.svg" shadow={false}/>
                <TextContent>
                    <Subtitle>Together: Southshore Church</Subtitle>
                    In 2017, the three congregations united to form Southshore Church following several years of shared services and joint community projects. The merger brought together different traditions and generations while allowing resources and ministries to be shared more effectively.
                    Today, Southshore Church continues to serve the local area through worship, outreach projects, seasonal events, and community partnerships, while carrying forward the character and history of each of the original churches.
                </TextContent>
            </Divider>
        </>
    );
}