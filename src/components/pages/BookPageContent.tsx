"use client";

import type { BookId } from "@/data/books";
import {
  AboutLeftPage,
  AboutResumeLeftPage,
  AboutResumeRightPage,
  AboutRightPage,
} from "./AboutPages";
import { EducationLeftPage, EducationRightPage } from "./EducationPages";
import {
  ExperienceCurrentPage,
  ExperiencePreviousPage,
} from "./ExperiencePages";
import { FunLeftPage, FunRightPage } from "./FunPages";
import {
  ProjectsSpreadOneLeft,
  ProjectsSpreadOneRight,
  SkillsPageLeft,
  SkillsPageRight,
} from "./ProjectsPages";

const SPREAD_COUNTS: Record<BookId, number> = {
  about: 2,
  education: 1,
  experience: 2,
  projects: 2,
  fun: 1,
};

export function getBookSpreadCount(bookId: BookId): number {
  return SPREAD_COUNTS[bookId];
}

export function BookSpreadPage({
  bookId,
  spreadIndex,
  side,
  titleId,
}: {
  bookId: BookId;
  spreadIndex: number;
  side: "left" | "right";
  titleId?: string;
}) {
  switch (bookId) {
    case "about":
      if (spreadIndex === 0) {
        return side === "left" ? (
          <AboutLeftPage titleId={titleId} />
        ) : (
          <AboutRightPage />
        );
      }
      return side === "left" ? (
        <AboutResumeLeftPage />
      ) : (
        <AboutResumeRightPage />
      );

    case "education":
      return side === "left" ? (
        <EducationLeftPage titleId={titleId} />
      ) : (
        <EducationRightPage />
      );

    case "experience":
      if (spreadIndex === 0) {
        return side === "left" ? (
          <ExperienceCurrentPage titleId={titleId} />
        ) : (
          <ExperiencePreviousPage companyKey="mindtech" showChapterEyebrow />
        );
      }
      return side === "left" ? (
        <ExperiencePreviousPage companyKey="bellosoft" />
      ) : (
        <ExperiencePreviousPage companyKey="united" />
      );

    case "projects":
      if (spreadIndex === 0) {
        return side === "left" ? (
          <ProjectsSpreadOneLeft titleId={titleId} />
        ) : (
          <ProjectsSpreadOneRight />
        );
      }
      return side === "left" ? <SkillsPageLeft /> : <SkillsPageRight />;

    case "fun":
      return side === "left" ? (
        <FunLeftPage titleId={titleId} />
      ) : (
        <FunRightPage />
      );
  }
}
