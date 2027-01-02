import type { Localized } from "../i18n/ui";

/**
 * Patents, shown on the research outputs page and the home page timeline.
 * Granted patents only: leave out pending applications and filing dates. To add a
 * patent, add an entry here. When another country grants it, add the number and
 * keep `date`.
 */
export interface Patent {
  key: string;
  title: string;
  /** In the order on the patent. */
  inventors: string[];
  /** First grant (YYYY-MM); places it on the outputs page and the timeline. */
  date: string;
  /** Id of the milestone (timeline.ts) where it was invented, even if granted after leaving. */
  career?: string;
  /** Where it is granted. */
  countries: Localized;
  /** Granted patent numbers. */
  numbers: Localized;
  href?: string;
  /** Representative drawing in /src/assets/publications/. */
  preview?: string;
}

export const patents: Patent[] = [
  {
    key: "robot-control",
    title: "Robot and Method for Controlling Thereof",
    inventors: ["Heungwoo Han", "Moogeun Song", "Sangyun Lee", "Yujung Lee"],
    date: "2026-01",
    career: "samsung",
    countries: { en: "Korea, USA", ko: "한국, 미국" },
    numbers: {
      en: "US 12,515,346 B2 (granted Jan. 2026), KR 10-2964651 (granted May 2026)",
      ko: "미국 US 12,515,346 B2 (2026년 1월 등록), 한국 10-2964651 (2026년 5월 등록)",
    },
    href: "https://patents.google.com/patent/US12515346B2/en",
    preview: "robot_patent.png",
  },
  {
    key: "autonomous-vehicle-assist",
    title: "Method of Assisting Autonomous Vehicle and Apparatus Therefor",
    inventors: ["Hyunsik Yoon", "Sangyun Lee", "Kibum Bae"],
    date: "2021-12",
    career: "samsung",
    countries: { en: "Korea, China, Europe, USA", ko: "한국, 중국, 유럽, 미국" },
    numbers: {
      en: "US 11,208,115 B2 (granted Dec. 2021), KR 10-2479493 (granted Dec. 2022), CN 112585051 B (granted May 2024), EP 3810474 B1 (granted Oct. 2024)",
      ko: "미국 US 11,208,115 B2 (2021년 12월 등록), 한국 10-2479493 (2022년 12월 등록), 중국 CN 112585051 B (2024년 5월 등록), 유럽 EP 3810474 B1 (2024년 10월 등록)",
    },
    href: "https://patents.google.com/patent/US11208115B2/en",
    preview: "autonomous_vehicle_patent.png",
  },
];
