import type { Localized } from "../i18n/ui";

export interface PersonalItem {
  title: Localized;
  subtitle?: Localized;
  /** Race name and finish time, shown on the home page timeline. */
  event?: Localized;
  time?: string;
  /** Game rank reached, shown on the home page timeline. */
  rank?: Localized;
  category: "running" | "game";
  date: string;
  /** Source image filename in src/assets/personal/ (thumbnail auto-generated). */
  image: string;
}

const PB: Localized = { en: "Personal Best", ko: "개인 최고기록" };

/** Newest first. Just drop one source image in src/assets/personal/ and add an entry. */
export const personal: PersonalItem[] = [
  { title: { en: "Full Marathon", ko: "풀 마라톤" }, event: { en: "Incheon Marathon", ko: "인천마라톤" }, time: "3:58:17", category: "running", date: "2026-11-22", image: "261122_FULL.png" },
  { title: { en: "10K", ko: "10K" }, event: { en: "Songpa-gu Mayor's Cup Marathon", ko: "송파구청장배마라톤" }, time: "1:02:32", category: "running", date: "2026-11-08", image: "261108_10K.png" },
  { title: { en: "Full Marathon", ko: "풀 마라톤" }, event: { en: "Seoul Marathon", ko: "서울마라톤" }, time: "3:54:38", category: "running", date: "2026-03-15", image: "260315_FULL.png" },
  { title: { en: "Half Marathon", ko: "하프 마라톤" }, subtitle: PB, event: { en: "MBN Seoul Marathon", ko: "MBN 서울마라톤" }, time: "1:46:53", category: "running", date: "2025-11-16", image: "251116_HALF.jpg" },
  { title: { en: "Full Marathon", ko: "풀 마라톤" }, subtitle: PB, event: { en: "Seoul Marathon", ko: "서울마라톤" }, time: "3:44:40", category: "running", date: "2025-03-16", image: "250316_FULL.jpg" },
  { title: { en: "Full Marathon", ko: "풀 마라톤" }, event: { en: "JTBC Seoul Marathon", ko: "JTBC 서울마라톤" }, time: "3:48:41", category: "running", date: "2024-11-03", image: "241103_FULL.png" },
  { title: { en: "Full Marathon", ko: "풀 마라톤" }, event: { en: "Seoul Marathon", ko: "서울마라톤" }, time: "3:48:57", category: "running", date: "2024-03-17", image: "240317_FULL.jpg" },
  { title: { en: "League of Legends", ko: "리그 오브 레전드" }, rank: { en: "Reached Diamond IV", ko: "다이아몬드 IV 승급" }, category: "game", date: "2023-12-28", image: "231228_LOL.png" },
  { title: { en: "10K", ko: "10K" }, subtitle: PB, event: { en: "Sohn Kee-chung Peace Marathon", ko: "손기정평화마라톤" }, time: "45:45", category: "running", date: "2023-11-19", image: "231119_10K.jpg" },
  { title: { en: "Full Marathon", ko: "풀 마라톤" }, event: { en: "JTBC Seoul Marathon", ko: "JTBC 서울마라톤" }, time: "4:10:01", category: "running", date: "2023-11-05", image: "231105_FULL.png" },
  { title: { en: "Half Marathon", ko: "하프 마라톤" }, event: { en: "Seoul Race", ko: "서울달리기" }, time: "1:47:50", category: "running", date: "2023-10-08", image: "231008_HALF.jpg" },
  { title: { en: "Half Marathon", ko: "하프 마라톤" }, event: { en: "Seoul Half Marathon", ko: "서울하프마라톤" }, time: "1:57:22", category: "running", date: "2023-04-30", image: "230430_HALF.jpg" },
  { title: { en: "Full Marathon", ko: "풀 마라톤" }, event: { en: "Seoul Marathon", ko: "서울마라톤" }, time: "4:43:18", category: "running", date: "2023-03-19", image: "230319_FULL.jpg" },
];
