export interface NewsItem {
  date: string; // YYYY-MM-DD
  type: "publication" | "patent" | "project" | "appointment" | "award";
  en: string;
  ko: string;
}

/**
 * Newest first. To add news, prepend an entry.
 *
 * Dates: papers use the day of the acceptance notice, appointments the day they
 * take effect, and everything else (patents: the first grant) the first of the
 * month. Leave an entry as it is when the work is published or changes later.
 *
 * Venue names: conferences are "ABBR YEAR (City, Country)"; journals are the
 * full official name with no leading "the" and no abbreviation. Korean text
 * uses the Korean name of journals that have one (venue_ko in papers.bib).
 */
export const news: NewsItem[] = [
  {
    date: "2027-01-02",
    type: "publication",
    en: "“Unsupervised Segmentation of Social Behavior Using Inter-animal Relational Features” was accepted to Journal of Institute of Control, Robotics and Systems.",
    ko: "「Unsupervised Segmentation of Social Behavior Using Inter-animal Relational Features」 논문이 제어·로봇·시스템학회 논문지에 게재 승인되었습니다.",
  },
  {
    date: "2026-12-26",
    type: "publication",
    en: "“SEDT: Spectrally Empowered Demoiréing Transformer With Window-Level Frequency-Domain Modulation” was accepted to IEEE Access.",
    ko: "「SEDT: Spectrally Empowered Demoiréing Transformer With Window-Level Frequency-Domain Modulation」 논문이 IEEE Access에 게재 승인되었습니다.",
  },
  {
    date: "2026-12-01",
    type: "publication",
    en: "“SSRTrack: Single-Shot Referring Multi-Object Tracking” was accepted to AAAI 2027 (Montreal, Canada).",
    ko: "「SSRTrack: Single-Shot Referring Multi-Object Tracking」 논문이 AAAI 2027 (캐나다 몬트리올)에 발표 논문으로 채택되었습니다.",
  },
  {
    date: "2026-11-16",
    type: "publication",
    en: "“Unsupervised Learning for Social Behavioral Segmentation Using Relational Interaction Features” was accepted to KSC 2026 (Gyeongju, Korea).",
    ko: "「Unsupervised Learning for Social Behavioral Segmentation Using Relational Interaction Features」 논문이 KSC 2026 (대한민국 경주)에 발표 논문으로 채택되었습니다.",
  },
  {
    date: "2026-09-08",
    type: "publication",
    en: "“Posture Queries in Open-Vocabulary Detection: Phrasing-Invariant Failure and Recovery” was accepted to SCIS&ISIS 2026 (Tokyo, Japan).",
    ko: "「Posture Queries in Open-Vocabulary Detection: Phrasing-Invariant Failure and Recovery」 논문이 SCIS&ISIS 2026 (일본 도쿄)에 발표 논문으로 채택되었습니다.",
  },
  {
    date: "2026-08-01",
    type: "appointment",
    en: "Appointed Director of the Industry-Academic Cooperation Foundation, Dean of Research and Information Systems, and Director of the University Library at Sungkonghoe University.",
    ko: "성공회대학교 산학협력단장, 연구정보처장, 중앙도서관장으로 보직 발령되었습니다.",
  },
  {
    date: "2026-07-21",
    type: "publication",
    en: "“StoneROAD: A Study of Skeleton-aware Robust Online Action Detection under Pose-Estimation Noise” was accepted to Journal of Korean Institute of Communications and Information Sciences.",
    ko: "「StoneROAD: A Study of Skeleton-aware Robust Online Action Detection under Pose-Estimation Noise」 논문이 한국통신학회 논문지에 게재 승인되었습니다.",
  },
  {
    date: "2026-07-01",
    type: "award",
    en: "Received the Outstanding Faculty Award for Performance Evaluation from Sungkonghoe University.",
    ko: "성공회대학교 업적평가 우수교원상을 수상했습니다.",
  },
  {
    date: "2026-07-01",
    type: "project",
    en: "A new project, “Development of a Multimodal Vision-Based AI Robot Control Generation and Simulation Solution with Enhanced Precision and Accuracy through Behavior Imitation,” began, supported by the Ministry of SMEs and Startups / TIPA (Korea).",
    ko: "새 연구과제 「멀티모달 비전 기반 행동 모방 AI 로봇 제어 생성 및 정밀도/정확도 고도화 시뮬레이션 솔루션 개발」를 시작했습니다 (지원: 중소벤처기업부/중소기업기술정보진흥원).",
  },
  {
    date: "2026-05-13",
    type: "appointment",
    en: "Appointed Associate Director of the Field Practice Support Center at Sungkonghoe University.",
    ko: "성공회대학교 현장실습지원센터 부센터장으로 보직 발령되었습니다.",
  },
  {
    date: "2026-01-18",
    type: "publication",
    en: "“Empowering Transformers Spectrally: Towards Comprehensive Pattern Learning for Image Demoiréing” was accepted to ICASSP 2026 (Barcelona, Spain).",
    ko: "「Empowering Transformers Spectrally: Towards Comprehensive Pattern Learning for Image Demoiréing」 논문이 ICASSP 2026 (스페인 바르셀로나)에 발표 논문으로 채택되었습니다.",
  },
  {
    date: "2026-01-01",
    type: "patent",
    en: "The patent “Robot and Method for Controlling Thereof” was granted in the USA.",
    ko: "「Robot and Method for Controlling Thereof」 특허가 미국에서 등록되었습니다.",
  },
  {
    date: "2025-09-26",
    type: "publication",
    en: "“StoneGAT: A Robust Fall Detection Framework via Skeleton-aware Graph Attention Networks” was accepted to International Journal of Control, Automation and Systems.",
    ko: "「StoneGAT: A Robust Fall Detection Framework via Skeleton-aware Graph Attention Networks」 논문이 International Journal of Control, Automation and Systems에 게재 승인되었습니다.",
  },
  {
    date: "2025-09-01",
    type: "appointment",
    en: "Appointed Associate Dean of Academic Affairs and Associate Director of the Center for Teaching and Learning at Sungkonghoe University.",
    ko: "성공회대학교 교무부처장, 교수학습개발센터 부센터장으로 보직 발령되었습니다.",
  },
  {
    date: "2025-09-01",
    type: "project",
    en: "A new project, “A Study on Vision-Language-based Multi-Object Tracking,” began, supported by the Sungkonghoe University Research Grant 2025.",
    ko: "새 연구과제 「비전-언어 기반 다중 객체 추적에 관한 연구」를 시작했습니다 (지원: 성공회대학교).",
  },
  {
    date: "2025-08-01",
    type: "publication",
    en: "“StoneGAT: Skeleton-aware Graph Attention Networks for Robust Fall Detection from Single-frame Poses” was accepted to ICCAS 2025 (Incheon, Korea).",
    ko: "「StoneGAT: Skeleton-aware Graph Attention Networks for Robust Fall Detection from Single-frame Poses」 논문이 ICCAS 2025 (대한민국 인천)에 발표 논문으로 채택되었습니다.",
  },
  {
    date: "2025-05-19",
    type: "publication",
    en: "“Feature Refinement with Vision State Space Modules for Tiny Object Detection” was accepted to Journal of Institute of Control, Robotics and Systems.",
    ko: "「Feature Refinement with Vision State Space Modules for Tiny Object Detection」 논문이 제어·로봇·시스템학회 논문지에 게재 승인되었습니다.",
  },
  {
    date: "2025-03-01",
    type: "appointment",
    en: "Appointed Chair of the Department of Applied Artificial Intelligence, Graduate School, at Sungkonghoe University.",
    ko: "성공회대학교 일반대학원 인공지능융합학과장으로 보직 발령되었습니다.",
  },
  {
    date: "2024-12-17",
    type: "publication",
    en: "“DeepCampus: A Campus Tour Mobile Application Using Deep Learning-Based Vision Technologies” was accepted to Transactions of the Korean Institute of Electrical Engineers.",
    ko: "「DeepCampus: A Campus Tour Mobile Application Using Deep Learning-Based Vision Technologies」 논문이 전기학회 논문지에 게재 승인되었습니다.",
  },
  {
    date: "2024-11-11",
    type: "publication",
    en: "“Making MambaVision Temporal: Leveraging TSM for Efficient Video Understanding” was accepted to ICEIC 2025 (Osaka, Japan).",
    ko: "「Making MambaVision Temporal: Leveraging TSM for Efficient Video Understanding」 논문이 ICEIC 2025 (일본 오사카)에 발표 논문으로 채택되었습니다.",
  },
  {
    date: "2024-11-01",
    type: "publication",
    en: "“Deep Learning-Based Wildfire Prediction Using Satellite Imagery” was accepted to KIIS 2024 (Gangneung, Korea).",
    ko: "「Deep Learning-Based Wildfire Prediction Using Satellite Imagery」 논문이 KIIS 2024 (대한민국 강릉)에 발표 논문으로 채택되었습니다.",
  },
  {
    date: "2024-08-01",
    type: "project",
    en: "A new project, “Making Action Detection Practical: Leveraging 2D CNNs for Real-Time and Online Applications,” began, supported by the Sungkonghoe University Research Grant 2024.",
    ko: "새 연구과제 「행동 탐지의 실용화: 실시간 및 온라인 응용을 위한 2D CNN 활용」을 시작했습니다 (지원: 성공회대학교).",
  },
  {
    date: "2024-07-01",
    type: "award",
    en: "Received the Outstanding Faculty Award for Performance Evaluation from Sungkonghoe University.",
    ko: "성공회대학교 업적평가 우수교원상을 수상했습니다.",
  },
  {
    date: "2024-07-01",
    type: "project",
    en: "A new project on real-time video-AI monitoring of hazardous situations for industrial workers began, supported by the Ministry of SMEs and Startups / TIPA (Korea).",
    ko: "새 연구과제 「영상 AI 기반 산업현장 작업자 위험상황 실시간 모니터링 기술」을 시작했습니다 (지원: 중소벤처기업부/중소기업기술정보진흥원).",
  },
  {
    date: "2023-12-12",
    type: "publication",
    en: "“Making TSM Better: Preserving Foundational Philosophy for Efficient Action Recognition” was accepted to ICT Express.",
    ko: "「Making TSM Better: Preserving Foundational Philosophy for Efficient Action Recognition」 논문이 ICT Express에 게재 승인되었습니다.",
  },
  {
    date: "2023-09-01",
    type: "appointment",
    en: "Appointed Head of the Division of Future Convergence at Sungkonghoe University.",
    ko: "성공회대학교 미래융합학부장으로 보직 발령되었습니다.",
  },
  {
    date: "2023-07-01",
    type: "award",
    en: "Received the Outstanding Faculty Award for Performance Evaluation from Sungkonghoe University.",
    ko: "성공회대학교 업적평가 우수교원상을 수상했습니다.",
  },
  {
    date: "2023-05-01",
    type: "project",
    en: "A new project, “Development of Core Technology for Preventing Identity Theft,” began, supported by SECUCHART GLOBAL Co., Ltd.",
    ko: "새 연구과제 「명의도용 사고방지를 위한 요소 기술 개발」을 시작했습니다 (지원: 시큐차트글로벌(주)).",
  },
  {
    date: "2023-04-14",
    type: "publication",
    en: "“D-TSM: Discriminative Temporal Shift Module for Action Recognition” was accepted to UR 2023 (Honolulu, USA).",
    ko: "「D-TSM: Discriminative Temporal Shift Module for Action Recognition」 논문이 UR 2023 (미국 호놀룰루)에 발표 논문으로 채택되었습니다.",
  },
  {
    date: "2022-10-17",
    type: "publication",
    en: "“Extended Siamese Convolutional Neural Networks for Discriminative Feature Learning” was accepted to International Journal of Fuzzy Logic and Intelligent Systems.",
    ko: "「Extended Siamese Convolutional Neural Networks for Discriminative Feature Learning」 논문이 International Journal of Fuzzy Logic and Intelligent Systems에 게재 승인되었습니다.",
  },
  {
    date: "2022-08-01",
    type: "project",
    en: "A new project, “A Context-aware Multiple Object Tracking with Temporal Shifted Transformer,” began, supported by the Sungkonghoe University Research Grant 2022.",
    ko: "새 연구과제 「Temporal Shifted Transformer를 이용한 상황 인지 다중 물체 추적」을 시작했습니다 (지원: 성공회대학교).",
  },
  {
    date: "2022-03-01",
    type: "project",
    en: "A new project on AI integration technology for comprehensive context-aware multiple object tracking began, supported by the Ministry of Science and ICT / NRF.",
    ko: "새 연구과제 「포괄적 맥락 인식 기반 다중 물체 추적을 위한 AI 통합 기술 연구」를 시작했습니다 (지원: 과학기술정보통신부/한국연구재단).",
  },
  {
    date: "2022-02-01",
    type: "appointment",
    en: "Appointed Head of the Artificial Intelligence Major and Director of the Information and Communication Research Institute at Sungkonghoe University.",
    ko: "성공회대학교 인공지능전공주임, 정보통신연구소장으로 보직 발령되었습니다.",
  },
  {
    date: "2021-12-01",
    type: "patent",
    en: "The patent “Method of Assisting Autonomous Vehicle and Apparatus Therefor” was granted in the USA.",
    ko: "「Method of Assisting Autonomous Vehicle and Apparatus Therefor」 특허가 미국에서 등록되었습니다.",
  },
  {
    date: "2021-09-01",
    type: "appointment",
    en: "Appointed Assistant Professor at Sungkonghoe University.",
    ko: "성공회대학교 조교수로 임용되었습니다.",
  },
];
