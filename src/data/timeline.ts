import type { Localized } from "../i18n/ui";

/**
 * Hand-kept entries for the home page timeline. Papers (papers.bib), projects,
 * courses and hobbies are read from their own data files, so only what those
 * files do not cover belongs here. Dates are YYYY-MM.
 */
export interface Milestone {
  id?: string;
  start: string;
  /** Last month, "present", or omitted for a one-off such as an award. */
  end?: string;
  title: Localized;
}

export interface TimelinePaper {
  date: string;
  title: string;
  venue: Localized;
}

export interface Patent {
  date: string;
  title: string;
  countries: Localized;
}

const award: Localized = {
  en: "Outstanding Faculty Award for Performance Evaluation, Sungkonghoe University",
  ko: "성공회대학교 업적평가 우수교원상",
};

/** Career, appointments and awards: always visible on the timeline. Newest first. */
export const milestones: Milestone[] = [
  {
    start: "2026-08",
    end: "2028-07",
    title: {
      en: "Director of the Industry-Academic Cooperation Foundation · Dean of Research and Information Systems · Director of the University Library",
      ko: "산학협력단장 · 연구정보처장 · 중앙도서관장",
    },
  },
  { start: "2026-07", title: award },
  {
    start: "2026-05",
    end: "2026-07",
    title: { en: "Associate Director of the Field Practice Support Center", ko: "현장실습지원센터 부센터장" },
  },
  {
    start: "2025-09",
    end: "2026-07",
    title: { en: "Associate Dean of Academic Affairs", ko: "교무부처장" },
  },
  {
    start: "2025-09",
    end: "2026-07",
    title: { en: "Associate Director of the Center for Teaching and Learning", ko: "교수학습개발센터 부센터장" },
  },
  {
    start: "2025-03",
    end: "2025-08",
    title: {
      en: "Chair of the Department of Applied Artificial Intelligence, Graduate School",
      ko: "일반대학원 인공지능융합학과장",
    },
  },
  { start: "2024-07", title: award },
  {
    start: "2023-09",
    end: "2024-02",
    title: { en: "Head of the Division of Future Convergence", ko: "미래융합학부장" },
  },
  { start: "2023-07", title: award },
  {
    start: "2022-02",
    end: "2025-08",
    title: { en: "Head of the Artificial Intelligence Major", ko: "인공지능전공주임" },
  },
  {
    start: "2022-02",
    end: "2024-02",
    title: { en: "Director of the Information and Communication Research Institute", ko: "정보통신연구소장" },
  },
  {
    start: "2021-09",
    end: "present",
    title: { en: "Assistant Professor, Sungkonghoe University", ko: "성공회대학교 조교수" },
  },
  {
    id: "samsung",
    start: "2019-03",
    end: "2021-08",
    title: { en: "Senior Researcher, Samsung Research, Samsung Electronics", ko: "삼성전자 삼성리서치 책임연구원" },
  },
  {
    id: "phd",
    start: "2011-09",
    end: "2018-02",
    title: {
      en: "Ph.D. in Electrical & Electronic Engineering, Yonsei University",
      ko: "연세대학교 전기전자공학 박사과정",
    },
  },
  {
    start: "2007-03",
    end: "2011-08",
    title: {
      en: "B.S. in Electrical & Electronic Engineering, Yonsei University",
      ko: "연세대학교 전기전자공학 학사과정",
    },
  },
];

/** Papers from before this year are listed under the "phd" milestone, patents under "samsung". */
export const phdPapersBefore = 2020;

/**
 * Papers shown on the timeline but not on the publications page. An accepted
 * paper drops out of this list by itself once its title is in papers.bib.
 */
export const timelinePapers: TimelinePaper[] = [
  {
    date: "2026-12",
    title: "SSRTrack: Single-Shot Referring Multi-Object Tracking",
    venue: { en: "AAAI 2027 (Montreal, Canada) · Accepted", ko: "AAAI 2027 (캐나다 몬트리올) · 채택" },
  },
  {
    date: "2026-09",
    title: "Posture Queries in Open-Vocabulary Detection: Phrasing-Invariant Failure and Recovery",
    venue: { en: "SCIS&ISIS 2026 (Tokyo, Japan) · Accepted", ko: "SCIS&ISIS 2026 (일본 도쿄) · 채택" },
  },
  {
    date: "2026-07",
    title: "StoneROAD: A Study of Skeleton-aware Robust Online Action Detection under Pose-Estimation Noise",
    venue: {
      en: "Journal of Korean Institute of Communications and Information Sciences (J-KICS) · Accepted",
      ko: "한국통신학회 논문지 (J-KICS) · 게재 승인",
    },
  },
  {
    date: "2017-10",
    title: "Real-Time Tracking-by-Detection using Deep Learning for Mobile Vision Applications",
    venue: { en: "ISIS 2017 (Daegu, Korea)", ko: "ISIS 2017 (대한민국 대구)" },
  },
  {
    date: "2017-05",
    title: "Semantic Segmentation Using Superpixel and Fully Convolutional Network",
    venue: { en: "ICROS 2017 (Sokcho, Korea)", ko: "ICROS 2017 (대한민국 속초)" },
  },
  {
    date: "2016-10",
    title: "Control of Camera Optical Image Stabilization System using Command Shaping Techniques and Feedback Controller",
    venue: { en: "CICS 2016 (Danyang, Korea)", ko: "CICS 2016 (대한민국 단양)" },
  },
  {
    date: "2015-04",
    title: "Design of Fuzzy Controller for Thermoelectric Cooling System using Condensed Water",
    venue: { en: "KIIS 2015 (Ansan, Korea)", ko: "KIIS 2015 (대한민국 안산)" },
  },
  {
    date: "2015-04",
    title: "Circuit Modeling and Simulation for Thermoelectric Cooling System using Condensed Water",
    venue: {
      en: "Journal of Korean Institute of Intelligent Systems",
      ko: "Journal of Korean Institute of Intelligent Systems",
    },
  },
  {
    date: "2014-10",
    title: "Cooling System Control Based on Fuzzy Look-Up Table Using Temperature Sensor",
    venue: { en: "KIIS 2014 (Gangneung, Korea)", ko: "KIIS 2014 (대한민국 강릉)" },
  },
  {
    date: "2014-08",
    title: "Fuzzy Disturbance Observer based Multiple Sliding Surface Control of Nonlinear Systems with Mismatched Disturbance",
    venue: {
      en: "Journal of Korean Institute of Intelligent Systems",
      ko: "Journal of Korean Institute of Intelligent Systems",
    },
  },
  {
    date: "2013-12",
    title: "Modeling of Dynamic Hysteresis Based on Takagi-Sugeno Fuzzy Duhem Model",
    venue: {
      en: "International Journal of Fuzzy Logic and Intelligent Systems",
      ko: "International Journal of Fuzzy Logic and Intelligent Systems",
    },
  },
  {
    date: "2013-11",
    title: "Design of Dynamic Hysteresis Model based on T-S Fuzzy Duhem Model",
    venue: { en: "ISIS 2013 (Daejeon, Korea)", ko: "ISIS 2013 (대한민국 대전)" },
  },
];

/** Short venue names for papers.bib entries, by key. Without one, the venue in papers.bib is shown. */
export const venueNames: Record<string, Localized> = {
  social_behavior_ksc: { en: "KSC 2026 (Gyeongju, Korea)", ko: "KSC 2026 (대한민국 경주)" },
  sedt: { en: "ICASSP 2026 (Barcelona, Spain)", ko: "ICASSP 2026 (스페인 바르셀로나)" },
  stonegat_iccas: { en: "ICCAS 2025 (Incheon, Korea)", ko: "ICCAS 2025 (대한민국 인천)" },
  mambavisiontsm: { en: "ICEIC 2025 (Osaka, Japan)", ko: "ICEIC 2025 (일본 오사카)" },
  wildfire_kiis: { en: "KIIS Fall Conference 2024 (Gangneung, Korea)", ko: "KIIS Fall Conference 2024 (대한민국 강릉)" },
  "10202338": { en: "UR 2023 (Hawaii, USA)", ko: "UR 2023 (미국 하와이)" },
};

/** Publication months (1–12) for papers.bib entries that have no month field, by key. */
export const paperMonths: Record<string, number> = {
  RYU2024570: 6,
  lee2022extended: 12,
  LEE2017182: 9,
};

export const patents: Patent[] = [
  {
    date: "2020-12",
    title: "Robot and Method for Controlling Thereof",
    countries: { en: "Korea", ko: "한국" },
  },
  {
    date: "2018-08",
    title: "Method of Assisting Autonomous Vehicle and Apparatus Therefor",
    countries: { en: "Korea, China, Europe, USA", ko: "한국, 중국, 유럽, 미국" },
  },
];
