import { SectionWrapper } from "../hoc";
import { useLanguage } from "../context/LanguageContext";
import DemoPanel from "./demos/DemoPanel";
import SectionLabel from "./fx/SectionLabel";
import SplitHeading from "./fx/SplitHeading";

const Demos = () => {
  const { t, data } = useLanguage();

  return (
    <>
      <div>
        <SectionLabel index={5} label={t("sections.demos")} />
        <SplitHeading as="h2" text={t("demos.title")} className="display sec-title" />
      </div>

      <div className="mt-14">
        <DemoPanel demos={data.demos} />
      </div>
    </>
  );
};

export default SectionWrapper(Demos, "demos", "paper");
