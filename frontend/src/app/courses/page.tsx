import InnerPage from "@/components/layout/InnerPage";
import { subjects } from "@/data/site";

export const metadata = {
  title: "Subjects",
};

export default function CoursesPage() {
  return (
    <InnerPage
      eyebrow="Explore subjects"
      title="Find the topic you want to make sense of."
      description="Explore the academic areas Edulag is built around. Current subject and tutor availability is shown on the booking page."
    >
      <div className="mt-12 grid gap-3 sm:grid-cols-2">
        {subjects.map((subject) => (
          <article
            key={subject.number}
            className="rounded-3xl border border-[#eee5f4] bg-white p-6"
          >
            <span className="text-[9px] font-bold tracking-widest text-[#b39ac3]">
              {subject.number} / {subject.category}
            </span>

            <h2 className="mt-5 text-2xl font-semibold tracking-tight text-[#49305d]">
              {subject.name}
            </h2>

            <p className="mt-2 text-sm text-[#81738d]">{subject.description}</p>
          </article>
        ))}
      </div>
    </InnerPage>
  );
}
