import type { Localized } from "../i18n/ui";

/**
 * Patents, shown on the research outputs page and the home page timeline.
 * To add a patent, add an entry here.
 */
export interface Patent {
  key: string;
  title: string;
  /** In the order on the patent. */
  inventors: string[];
  /** First filing (YYYY-MM); places the patent on the timeline. */
  filed: string;
  /** First grant (YYYY-MM), or the filing date while pending; places it on the outputs page. */
  date: string;
  countries: Localized;
  /** Patent or application numbers with their status. */
  numbers: Localized;
  href?: string;
}

export const patents: Patent[] = [
  {
    key: "robot-control",
    title: "Robot and Method for Controlling Thereof",
    inventors: ["Heungwoo Han", "Moogeun Song", "Sangyun Lee", "Yujung Lee"],
    filed: "2020-12",
    date: "2026-01",
    countries: { en: "Korea, USA", ko: "한국, 미국" },
    numbers: {
      en: "US 12,515,346 B2 (granted Jan. 2026), KR 10-2020-0172983 (filed Dec. 2020)",
      ko: "미국 US 12,515,346 B2 (2026년 1월 등록), 한국 10-2020-0172983 (2020년 12월 출원)",
    },
    href: "https://patents.google.com/patent/US12515346B2/en",
  },
  {
    key: "autonomous-vehicle-assist",
    title: "Method of Assisting Autonomous Vehicle and Apparatus Therefor",
    inventors: ["Hyunsik Yoon", "Sangyun Lee", "Kibum Bae"],
    filed: "2018-08",
    date: "2021-12",
    countries: { en: "Korea, China, Europe, USA", ko: "한국, 중국, 유럽, 미국" },
    numbers: {
      en: "US 11,208,115 B2 (granted Dec. 2021), KR 10-2479493 (registered Dec. 2022), EP 3810474 B1, CN 112585051 B",
      ko: "미국 US 11,208,115 B2 (2021년 12월 등록), 한국 10-2479493 (2022년 12월 등록), 유럽 EP 3810474 B1, 중국 CN 112585051 B",
    },
    href: "https://patents.google.com/patent/US11208115B2/en",
  },
];
