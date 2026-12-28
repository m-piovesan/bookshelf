import { getTranslations } from "next-intl/server";

/**
 * Server-rendered semantic catalog of all five books so search engines
 * and assistive technologies can index the full portfolio content in the
 * initial HTML response without requiring client interaction.
 */
export async function SrBookCatalog({ locale }: { locale: string }) {
  const tBooks = await getTranslations({ locale, namespace: "books" });

  return (
    <div className="sr-only">
      <article>
        <h2>{tBooks("about.title")}</h2>
        <p>{tBooks("about.left.heading")} — {tBooks("about.left.role")}</p>
        <p>{tBooks("about.left.bio")}</p>
        <p>{tBooks("about.left.locationLabel")}: {tBooks("about.left.locationValue")}</p>
        <p>{tBooks("about.left.languagesLabel")}: {tBooks("about.left.languagesValue")}</p>
        <p>{tBooks("about.right.intro")}</p>
      </article>

      <article>
        <h2>{tBooks("education.title")}</h2>
        <section>
          <h3>{tBooks("education.left.degree")} — {tBooks("education.left.institution")}</h3>
          <p>{tBooks("education.left.period")}</p>
          <p>{tBooks("education.left.summary")}</p>
        </section>

        <section>
          <h3>{tBooks("education.right.degree")} — {tBooks("education.right.institution")}</h3>
          <p>{tBooks("education.right.period")}</p>
          <p>{tBooks("education.right.summary")}</p>
        </section>
      </article>

      <article>
        <h2>{tBooks("experience.title")}</h2>
        <section>
          <h3>{tBooks("experience.left.role")} — {tBooks("experience.left.company")}</h3>
          <p>{tBooks("experience.left.period")}</p>
          <p>{tBooks("experience.left.summary")}</p>
        </section>
        
        <section>
          <h3>{tBooks("experience.right.mindtech.company")}</h3>
          <p>{tBooks("experience.right.mindtech.summary")}</p>
          <h3>{tBooks("experience.right.bellosoft.company")}</h3>
          <p>{tBooks("experience.right.bellosoft.summary")}</p>
          <h3>{tBooks("experience.right.united.company")}</h3>
          <p>{tBooks("experience.right.united.summary")}</p>
        </section>
      </article>

      <article>
        <h2>{tBooks("projects.title")}</h2>
        <p>{tBooks("projects.left.project1.name")}: {tBooks("projects.left.project1.description")}</p>
        <p>{tBooks("projects.left.project2.name")}: {tBooks("projects.left.project2.description")}</p>
        <p>{tBooks("projects.left.project3.name")}: {tBooks("projects.left.project3.description")}</p>
        <p>{tBooks("projects.right.frontendLabel")}: {tBooks("projects.right.frontendItems")}</p>
        <p>{tBooks("projects.right.languagesLabel")}: {tBooks("projects.right.languagesItems")}</p>
        <p>{tBooks("projects.right.backendDataLabel")}: {tBooks("projects.right.backendDataItems")}</p>
        <p>{tBooks("projects.right.workflowLabel")}: {tBooks("projects.right.workflowItems")}</p>
      </article>

      <article>
        <h2>{tBooks("fun.title")}</h2>
        <p>{tBooks("fun.left.intro")}</p>
        <p>{tBooks("fun.left.hobby1Title")}: {tBooks("fun.left.hobby1Body")}</p>
        <p>{tBooks("fun.left.hobby2Title")}: {tBooks("fun.left.hobby2Body")}</p>
        <p>{tBooks("fun.left.curiosityTitle")}: {tBooks("fun.left.curiosityBody")}</p>
      </article>
    </div>
  );
}
