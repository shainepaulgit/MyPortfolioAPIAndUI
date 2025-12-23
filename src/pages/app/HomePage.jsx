import NavigationBar from "../../components/navigationBar/NavigationBar";
import Introduction from "./Introduction";
import "./homePage.css";
export default function HomePage() {
  return (
    <>
    <section>
        <NavigationBar />
        <Introduction />
    </section>
    <section>
       <Introduction />
    </section>
    <section>
        <Introduction />
    </section>
    <section>
        section 3
    </section>
    <section>
        section 4
    </section>
    <section>
        section 5
    </section>
    </>
    
  );
}
