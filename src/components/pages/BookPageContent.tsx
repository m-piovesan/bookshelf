"use client";

import type { BookId } from "@/data/books";
import { AboutLeftPage, AboutRightPage } from "./AboutPages";
import { EducationLeftPage, EducationRightPage } from "./EducationPages";
import { ExperienceLeftPage, ExperienceRightPage } from "./ExperiencePages";
import { FunLeftPage, FunRightPage } from "./FunPages";
import { ProjectsLeftPage, ProjectsRightPage } from "./ProjectsPages";

export function BookLeftPage({
  bookId,
  titleId,
}: {
  bookId: BookId;
  titleId: string;
}) {
  switch (bookId) {
    case "about":
      return <AboutLeftPage titleId={titleId} />;
    case "education":
      return <EducationLeftPage titleId={titleId} />;
    case "experience":
      return <ExperienceLeftPage titleId={titleId} />;
    case "projects":
      return <ProjectsLeftPage titleId={titleId} />;
    case "fun":
      return <FunLeftPage titleId={titleId} />;
  }
}

export function BookRightPage({ bookId }: { bookId: BookId }) {
  switch (bookId) {
    case "about":
      return <AboutRightPage />;
    case "education":
      return <EducationRightPage />;
    case "experience":
      return <ExperienceRightPage />;
    case "projects":
      return <ProjectsRightPage />;
    case "fun":
      return <FunRightPage />;
  }
}
