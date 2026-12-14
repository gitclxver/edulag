import InnerPage from "@/components/layout/InnerPage";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <InnerPage
      eyebrow="About Edulag"
      title={
        <>
          Learning works better when it feels{" "}
          <em className="font-serif font-normal text-[#8951b5]">
            closer to home.
          </em>
        </>
      }
      description="Edulag is a peer-to-peer tutoring initiative built to make academic support more approachable, flexible and accessible for high school and tertiary students in Namibia."
    >
      <div className="mt-12 grid gap-4 sm:grid-cols-3">
        {[
          {
            heading: "Peer-led",
            copy: "Learn from students and academically experienced seniors.",
          },
          {
            heading: "Flexible",
            copy: "Find support that fits around your existing schedule.",
          },
          {
            heading: "Approachable",
            copy: "Ask questions, revisit concepts and learn at your pace.",
          },
        ].map((item) => (
          <article
            key={item.heading}
            className="rounded-3xl border border-[#eee5f4] bg-white p-6"
          >
            <h2 className="text-xl font-semibold text-[#49305d]">
              {item.heading}
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#81738d]">{item.copy}</p>
          </article>
        ))}
      </div>
    </InnerPage>
  );
}
