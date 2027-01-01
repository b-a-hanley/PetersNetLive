import { Quote } from "../components/Text";
import { Divider, Page } from "../components/Section";
import { TextContent } from "../components/Section";
import { Link } from "react-router-dom";

export default function Error() {
  return (
    <>
        <Page>
            <Divider>
                <TextContent>
                    <Quote quote="Error 404: Couldn't find page" reference=
                        {
                            <Link href="https://twowaystolive.com/" 
                                class="mx-auto px-5 mt-6 underline max-w-2xl text-center text-lg leading-8 text-colour">
                                Find Christ instead :)
                            </Link>
                        }>
                    </Quote>
                </TextContent>
            </Divider>
        </Page>
    </>
  );
}