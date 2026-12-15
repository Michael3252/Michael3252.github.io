import type { TechIcon } from "./tech-icons";

export const contact = { email: "gkdlgustjr00@naver.com", github: "https://github.com/Michael3252" };
export const fields = { service: "웹서비스", ai: "AI와 데이터", robotics: "로봇과 제어" } as const;
export type Field = keyof typeof fields;

export interface Photo {
  image: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
}
export interface Video {
  src: string;
  poster: string;
  width: number;
  height: number;
  label: string;
  caption: string;
}
/** 상세 페이지 첫 화면의 대표 자료. 사진 한 장, 나란히 놓는 사진 여러 장, 영상 중 하나다. */
export interface Hero {
  photos?: Photo[];
  video?: Video;
  caption?: string;
}
export interface Detail {
  heading: string;
  body: string;
  photos?: Photo[];
  /** SO-ARM101 3D 모델 보기를 이 문단 아래에 붙인다. */
  model?: boolean;
}
export interface Project {
  slug: string;
  title: string;
  field: Field;
  /** 카드와 상세 머리말의 한 줄 소개 */
  summary: string;
  period?: string;
  /** 개인 또는 팀 인원 */
  team: string;
  /** 내 역할 한 줄 */
  position: string;
  /** 수상이나 수치처럼 기록으로 확인한 결과만 적는다. */
  result?: string;
  intro: string;
  contributions: string[];
  details: Detail[];
  stack: string[];
  methods?: string[];
  links?: [string, string][];
  linkNote?: string;
  cover: string;
  coverAlt: string;
  coverMark?: { text: string; video?: boolean };
  hero: Hero;
}

export const projects: Project[] = [
  {
    slug: "dalgrak", title: "달그락", field: "ai",
    summary: "가상 쇼핑몰의 고객센터 AI 에이전트입니다. 한 문장에 담긴 여러 요청을 동시에 처리하고, 환불처럼 돈이 오가는 판단은 코드 규칙에 맡겼습니다.",
    period: "2026.12", team: "개인 프로젝트", position: "기획, 에이전트 설계와 구현", result: "서버 시험 183개 통과",
    intro: "서울시의 온라인 쇼핑 이용자 조사에서 챗봇 상담의 불만 1위는 질문과 상관없는 획일적인 답(39.4%), 2위는 복잡한 문의를 처리하지 못하는 것(23.4%)이었습니다. 그래서 안내에서 끝나지 않고 취소, 반품, 교환, 배송지 변경을 상담 안에서 접수해 환불이나 교환 출고까지 마무리하는 고객센터를 만들었습니다. 가상 쇼핑몰, 고객의 상담 창, 상담원이 심사하고 이어받는 화면을 함께 구성했습니다.",
    contributions: [
      "주제와 개발 범위를 정하고 AI 코딩 도구로 쇼핑몰, 상담 창, 상담원 화면을 구현했습니다.",
      "LangGraph로 여러 요청을 담당 에이전트들에게 동시에 맡기고, 고객의 동의나 상담원의 심사가 필요하면 그 자리에서 멈췄다가 이어 가는 흐름을 만들었습니다.",
      "환불 여부와 금액은 코드 규칙이 정하게 하고, 서버가 도중에 꺼져도 환불이 한 번만 일어나도록 설계해 서버 시험 183개로 확인했습니다."
    ],
    details: [
      { heading: "여러 요청을 동시에 처리하기", body: "고객의 말을 요청 단위로 나눈 뒤 담당 에이전트들에게 동시에 맡깁니다. 고객에게 물을 것이 생긴 담당만 그 자리에서 멈추고, 고객이 답하면 멈춘 지점부터 이어 갑니다. 상담 대화와 신청 처리는 서로 다른 그래프로 나눴고, 단계마다 재시도와 제한 시간을 두어 모델 오류나 결제사 장애가 난 요청만 상담원에게 넘깁니다.", photos: [
        { image: "dalgrak-run", width: 1440, height: 900, alt: "실행 보기 화면. 요청 나누기 뒤에 여러 담당 노드가 갈라지고, 취소, 반품, 교환 담당만 고객의 답을 기다리는 상태로 표시된다. 아래 시간표에는 담당별 처리 시간이 나온다.", caption: "실행 보기 화면입니다. 여러 담당이 동시에 일하고, 고객의 답을 기다리는 담당만 멈춰 있습니다." }
      ] },
      { heading: "돈이 오가는 판단은 코드 규칙에", body: "모델에게는 조회 도구만 주고, 환불 여부와 금액은 코드 규칙이 정합니다. 상품 금액이 10만 원 이상인 반품과 교환은 상담원 심사로 보냅니다. 고객의 동의는 그때 보여 준 금액에만 유효하게 묶고, 요청마다 고유 키를 붙여 서버가 도중에 꺼져도 같은 환불이 두 번 나가지 않게 했습니다.", photos: [
        { image: "dalgrak-review", width: 1440, height: 900, alt: "상담원 심사 화면. 법랑 주전자 1.8L 반품 신청에 고객이 한 말, AI 요약, 심사로 온 까닭인 상품 금액 100,000원 이상, 확인한 규정과 금액, 승인과 반려 버튼이 있다.", caption: "상담원 심사 화면입니다. 규정 확인 결과와 금액, AI 요약을 보고 승인하거나 반려합니다." }
      ] },
      { heading: "요청을 제대로 알아듣는지 확인하기", body: "요청 나누기, 고객이 글로 쓴 답 이해하기, 이용 안내에서 답 찾기로 이뤄진 86문제를 Claude Opus 5.5에게 한 번씩 풀게 해 모두 맞혔습니다. 같은 문제를 키워드 규칙만으로 처리하면 57문제를 맞혔습니다. 문제와 지시문을 같은 사람이 만들었으므로 실제 고객 응대의 정답률로 보지는 않습니다." }
    ],
    stack: ["Python", "LangGraph", "LangChain", "Claude API", "FastAPI", "React", "SQLite"],
    cover: "dalgrak-chat", coverAlt: "달그락 쇼핑몰 화면 오른쪽에 상담 창이 열려 있고, 머그 1개를 18,000원에 환불할지 고객의 동의를 기다리는 장면",
    hero: { photos: [
      { image: "dalgrak-chat", width: 1440, height: 900, alt: "달그락 쇼핑몰 화면 오른쪽의 상담 창. 취소, 반품, 교환 담당이 법랑 머그 1개를 18,000원에 환불할지 묻고, 상품 금액과 반품 배송비, 확인한 규정과 동의 버튼을 보여 준다.", caption: "머그 환불을 요청한 상담입니다. 돌려받을 금액과 규정 확인 결과를 보여 주며 고객의 동의를 기다립니다." }
    ] }
  },
  {
    slug: "interface-map", title: "Interface Map", field: "service",
    summary: "시스템의 구성 요소와 호출 관계를 한 캔버스에 그리는 공동 편집 설계 도구입니다. 코딩 에이전트도 MCP로 연결해 맵을 읽고 고칠 수 있습니다.",
    period: "2026.08 – 운영 중", team: "개인 프로젝트", position: "기획, 풀스택 개발, 배포와 운영", result: "실서비스 운영 중",
    intro: "팀원이 코드를 짜기 전에 자기 모듈이 받을 데이터와 내보낼 데이터, 전체 구조를 파악하도록 돕는 협업 웹서비스입니다. 구성 요소는 객체로, 서로 부르는 관계는 연결선으로 그립니다. 인터페이스가 바뀌어도 여러 문서를 대조하지 않고 맵 하나에서 확인할 수 있습니다.",
    contributions: [
      "서비스를 직접 기획하고 실시간 공동 편집, 권한 관리, 자동 배포까지 개발해 운영하고 있습니다.",
      "코딩 에이전트가 사용자 계정으로 로그인해 맵을 읽고 고치는 MCP 서버와 OAuth 인가를 구현했습니다.",
      "사용자 피드백을 받아 객체 구분 표시와 파일 확장자 아이콘을 더하고, 가입 없이 써 보는 튜토리얼 체험판을 만들었습니다."
    ],
    details: [
      { heading: "코딩 에이전트와 같은 맵 쓰기", body: "Claude Code 같은 코딩 에이전트가 MCP로 맵에 연결합니다. 코드를 고치기 전에 관련 객체와 호출 관계를 확인하고, 사용자가 허락하면 작업 결과를 맵에 직접 그립니다. 에이전트의 수정도 사람의 편집과 같은 권한 확인과 편집 잠금을 거칩니다." },
      { heading: "실시간 공동 편집", body: "편집 내용은 WebSocket으로 바로 공유하고, 한 객체는 한 사람만 고치도록 잠급니다. 맵을 불러오는 중에 만든 객체가 사라지던 문제는 브라우저 자동 시험으로 원인을 찾아 고쳤습니다." },
      { heading: "배포와 운영", body: "main 브랜치에 올리면 시험을 거쳐 AWS 서버에 자동 배포되고, 배포가 실패하면 이전 버전으로 되돌립니다. 객체가 글자로만 구분돼 한눈에 알아보기 어렵다는 의견을 받아 객체에 구분 띠와 파일 확장자 아이콘을 붙였습니다." }
    ],
    stack: ["JavaScript", "Fastify", "WebSocket", "SQLite", "MCP", "OAuth", "Docker", "GitHub Actions", "AWS"],
    links: [["체험판 열기", "https://app.interface-map.org/trial"], ["서비스 방문", "https://interface-map.org"]],
    cover: "interface-map-cover", coverAlt: "옷 쇼핑몰의 화면, API 서버, 서비스와 데이터베이스를 객체로 두고 호출 관계를 연결선으로 이은 Interface Map 캔버스",
    hero: { photos: [
      { image: "interface-map", width: 2000, height: 1125, alt: "옷 쇼핑몰의 화면, API 서버, 서비스와 데이터베이스를 객체로 두고 호출 관계를 연결선으로 이은 Interface Map 캔버스", caption: "Interface Map으로 그린 옷 쇼핑몰 구조입니다. 화면부터 API 서버, 서비스, 데이터베이스까지 객체 22개와 인터페이스 38개를 한 캔버스에 담았습니다." }
    ] }
  },
  {
    slug: "maritime-search", title: "해양 조난자 탐색 지원 서비스", field: "ai",
    summary: "조난자가 바다에서 떠밀려 갈 범위를 계산하고, 비슷한 과거 사고에서 구조에 참고할 정보를 정리하는 프로토타입입니다.",
    period: "2026.06.13 – 06.14", team: "6인 팀 해커톤", position: "표류 예측과 유사 사고 검색 구현", result: "고용노동부 장관상 (팀)",
    intro: "생성형 AI를 활용해 약 24시간 안에 서비스를 완성하는 SSAFY X Kakao Tech Bootcamp AI Hackathon에 참가했습니다. 조난 위치에서 시간이 지나며 떠밀려 갈 범위를 계산해 수색 구역을 보여 주고, 비슷한 과거 사고를 근거로 구조 활동에 필요한 정보를 정리해 주는 서비스를 팀과 함께 만들었습니다.",
    contributions: [
      "해양 표류 시뮬레이션 라이브러리 OpenDrift로 해류와 바람을 반영한 예상 표류 범위를 계산했습니다.",
      "과거 사고 기록에서 위치, 기상, 사고 유형이 비슷한 사례를 골라 LLM에 근거로 넘기는 검색 기반 생성(RAG)을 구현했습니다.",
      "통합 중 팀원끼리 데이터 이름과 형식이 달라 구현을 멈추고 입출력 규격과 담당 범위를 다시 합의해 프로토타입을 완성했습니다."
    ],
    details: [
      { heading: "조난자가 어디까지 떠밀려 갈지 계산하기", body: "조난 위치에서 출발한 물체가 해류와 바람을 받아 이동할 범위를 시간대별로 계산하고, 이를 지도 위 수색 구역으로 표시했습니다." },
      { heading: "구조에 참고할 과거 사고 고르기", body: "과거 사고 기록에서 위치, 기상 조건, 사고 유형이 비슷한 사례를 골라 LLM에 함께 넘겼습니다. 모델은 그 사례를 근거로 구조 활동에 필요한 정보를 정리합니다." },
      { heading: "멈추고 합의한 통합", body: "기능을 합치던 중 같은 데이터를 서로 다른 이름과 형식으로 다루고 있다는 것을 알게 됐습니다. 남은 시간이 넉넉하지 않았지만 구현을 멈추고 팀원들과 주고받을 데이터와 담당 범위부터 정한 뒤 통합을 마쳤습니다. 팀은 이 프로토타입으로 고용노동부 장관상을 받았습니다.", photos: [
        { image: "hackathon-award", width: 1600, height: 1067, alt: "해커톤 시상식에서 고용노동부 장관상을 받은 팀", caption: "SSAFY X Kakao Tech Bootcamp AI Hackathon 시상식" }
      ] }
    ],
    stack: ["Python", "OpenDrift", "LLM"], methods: ["RAG", "표류 시뮬레이션"],
    links: [["공개 저장소", "https://github.com/Michael3252/DRIFT"]],
    cover: "maritime-demo", coverAlt: "해상 지도 위에 12시간 후 예상 수색 구역을 표시한 모의 데이터 데모",
    coverMark: { text: "모의 데이터 데모" },
    hero: { photos: [
      { image: "maritime-demo", width: 1440, height: 900, alt: "해상 지도 위에 12시간 후 예상 수색 구역을 표시한 모의 데이터 데모", caption: "공개 저장소의 데모를 모의 데이터로 실행한 화면입니다. 12시간 뒤의 예상 수색 구역을 지도에 표시합니다." }
    ] }
  },
  {
    slug: "jetank", title: "JETANK 기반 제조물류 공정 자동화", field: "robotics",
    summary: "로봇팔을 단 주행 로봇이 선을 따라 이동하고, 카메라로 찾은 물체를 집도록 제어했습니다. 실물 시연에서 그리퍼가 블록을 들어 올렸습니다.",
    period: "2026.05.06 – 06.26", team: "2인 팀", position: "비전 주행과 로봇팔 제어", result: "1학기 프로젝트 우수상 (팀)",
    intro: "제조 현장의 물류 공정을 작은 규모로 재현한 프로젝트입니다. 주행 로봇에 로봇팔을 결합한 JETANK가 바닥의 선을 따라 작업 위치로 이동하고, 마커로 위치를 알아낸 물체를 집도록 만들었습니다.",
    contributions: [
      "카메라 영상에서 바닥의 주행선을 인식해 로봇이 선을 따라 이동하도록 제어했습니다.",
      "마커로 구한 물체 위치를 로봇팔 기준 좌표로 바꾸고, 역기구학으로 관절 각도를 계산해 물체를 집게 했습니다.",
      "실제 장비 시연에서 그리퍼가 블록을 들어 올렸고, 팀은 삼성청년SW·AI아카데미 1학기 프로젝트 우수상을 받았습니다."
    ],
    details: [
      { heading: "카메라로 주행선과 물체 위치 읽기", body: "카메라 영상에서 주행선을 찾아 로봇이 선을 따라 움직이게 했습니다. 집을 물체 앞에는 ArUco 마커를 두고, 마커에서 물체까지의 거리와 각도를 구했습니다." },
      { heading: "물체 위치를 집기 자세로 바꾸기", body: "카메라가 달린 위치와 현재 서보 각도를 반영해 물체 위치를 로봇팔 기준 좌표로 옮겼습니다. 관절마다 움직일 수 있는 범위와 서보 각도 제한을 역기구학 계산에 넣어, 실제로 닿을 수 있는 자세만 명령으로 보냈습니다." }
    ],
    stack: ["Python", "ArUco"], methods: ["라인트레이싱", "좌표 변환", "역기구학"],
    links: [["공개 저장소", "https://github.com/Michael3252/jetank-factory-automation"]],
    cover: "jetank-poster", coverAlt: "JETANK 로봇팔이 블록을 들어 올린 실제 시연 장면",
    coverMark: { text: "1:31", video: true },
    hero: { video: { src: "/media/jetank-demo.mp4", poster: "/media/jetank-poster.webp", width: 1280, height: 720, label: "JETANK 제조물류 공정 시연", caption: "실제 JETANK 시연 영상입니다. 45초 무렵 그리퍼가 블록을 드는 모습이 보입니다. 전체 1분 31초." } }
  },
  {
    slug: "quality-platform", title: "SW 품질 관리 업무 지원 플랫폼", field: "service",
    summary: "여러 업무 서비스에 흩어진 시험 기록을 연결해, 검증 담당자가 같은 시험 항목의 결과를 통신 사업자별로 나란히 비교하게 했습니다.",
    period: "2026.10부터", team: "6인 팀, 기업연계 프로젝트", position: "공통 DB, 비교 화면, MCP 구현", result: "현업 담당자의 긍정 평가",
    intro: "삼성전자 네트워크사업부와 진행한 SSAFY 기업연계 프로젝트입니다. 소프트웨어 검증 일정을 관리하는 담당자들은 여러 업무 서비스에 나뉜 시험 기록과 결함 데이터를 찾아 검증 계획을 세웁니다. 이 데이터를 한곳에서 조회하고 정리하는 업무 지원 플랫폼을 6인 팀으로 만들었습니다.",
    contributions: [
      "기능별로 필요한 데이터를 조사해 중복을 정리하고, 여러 기능이 함께 쓰는 공통 DB를 구축했습니다.",
      "담당자들이 다른 프로젝트의 시험 기록을 찾아 인용하는 것을 보고 검증 현황 비교 화면을 제안해 구현했습니다. 담당자들은 인용 여부를 판단하고 관련 부서를 찾는 데 도움이 된다고 평가했습니다.",
      "Python FastMCP로 에이전트가 업무 데이터를 조회하게 하고, 조회 조건을 대화 중에 폼으로 묻는 기능을 더했습니다."
    ],
    details: [
      { heading: "담당자의 일하는 방식에서 출발", body: "처음에는 시험 실패 건수로 기능별 위험도를 안내하려 했습니다. 담당자와 만나 업무를 살펴보니, 검증 계획을 세울 때 다른 프로젝트에서 같은 기능을 시험한 기록을 찾아 인용한다는 점을 알게 돼 비교 화면으로 방향을 바꿨습니다.", photos: [
        { image: "quality-team", width: 1600, height: 1200, alt: "SSAFY 기업연계 프로젝트 참여 단체사진", caption: "삼성전자 네트워크사업부 기업연계 프로젝트 참여" }
      ] },
      { heading: "같은 시험 항목을 한 줄에서 비교", body: "통신 사업자, 기능, 시험 항목을 공통 DB에서 연결했습니다. 비교 화면은 기능별로 시험 항목을 묶고, 사업자와 통신 방식(LTE, 5G)별 시험 결과를 같은 행에 놓아 다른 프로젝트의 결과를 바로 찾아 인용할 수 있게 했습니다." },
      { heading: "에이전트가 업무 데이터를 조회하도록", body: "Python FastMCP로 검증 업무 서비스와 Confluence 문서를 에이전트가 쓸 수 있는 도구로 연결하고, 각 도구가 어떤 데이터를 주는지 설명하는 지식문서를 함께 넣었습니다. 사내에서 쓰는 코딩 에이전트 Cline이 조회 기간이나 범위를 임의로 정하는 문제가 있어, 필요한 조건을 대화 중에 폼으로 묻는 기능(FormHost)을 만들었습니다. 시험해 보니 사용자가 폼에서 고른 기간, 프로젝트, 상태대로 조회됐습니다.", photos: [
        { image: "quality-agent-scope", width: 1920, height: 1200, alt: "에이전트 목업. 왼쪽 대화창에서 조회 범위 확인이 응답을 기다리고, 오른쪽 패널에 조회 기간, 결함 상태, 상세 조회 범위, 시험 현황 항목, 발표 자료 형식을 고르는 폼이 열려 있다.", caption: "요청에 조회 기간과 결함 상태가 빠지자 에이전트가 폼을 띄워 범위를 묻는 단계입니다." },
        { image: "quality-agent-report", width: 1920, height: 1200, alt: "에이전트 목업. 왼쪽 대화창에 고른 범위와 도구 호출 결과가 표시되고, 오른쪽 패널에 결함 건수, 시험 통과율, 주 단위 결함 등록 추이와 주요 결함 표를 담은 보고서가 열려 있다.", caption: "고른 조건으로 조회해 만든 보고서를 옆 화면에 띄운 단계입니다. 두 화면은 실제 업무 도구의 디자인을 본떠 다시 만든 목업이며 모든 값은 가상 데이터입니다." }
      ] }
    ],
    stack: ["Python", "FastMCP", "SQL", "Confluence", "Cline"], methods: ["MCP", "데이터 모델링"],
    links: [["검증 현황 비교 데모", "/demos/quality-timeline.html#/dashboard?pkg=ARC26A&row=a3&view=fc"], ["검증 일정 타임라인", "/demos/quality-timeline.html"], ["결함과 시험 현황 보고서", "/demos/quality-report.html"], ["프로젝트별 검증 결과 비교", "/demos/quality-comparison.html"], ["결함 추이와 시험 실행률 비교", "/demos/quality-curves.html"]],
    linkNote: "데모의 업무 데이터는 모두 가상 데이터입니다.",
    cover: "quality-feature-comparison", coverAlt: "같은 기능의 시험 항목별 검증 상태를 사업자와 통신 방식에 따라 나란히 보여주는 비교표",
    coverMark: { text: "가상 데이터 예시" },
    hero: { photos: [
      { image: "quality-feature-comparison", width: 1806, height: 1106, alt: "기능 비교 표. 시험 항목을 기준으로 네 통신 사업자의 LTE 또는 5G 검증 상태를 나란히 비교한다.", caption: "직접 구현한 검증 현황 비교 화면입니다. 같은 시험 항목의 결과를 사업자와 통신 방식별로 나란히 보여 줍니다. 사업자명과 결과는 가상 데이터입니다." }
    ] }
  },
  {
    slug: "solar-vision", title: "항공영상 기반 태양광 패널 인식 및 설비용량 추정", field: "ai",
    summary: "항공영상에서 태양광 패널 영역을 찾아 면적을 구하고 설비용량을 추정했습니다.",
    period: "2025.09.01 – 11.07", team: "개인 프로젝트", position: "기획, 데이터 라벨링, 모델 학습", result: "제15회 ECC 학술제 대상",
    intro: "영상 인식 결과를 실제로 쓸 수 있는 에너지 정보로 연결하는 것을 목표로, 항공영상에서 태양광 패널 영역을 인식하고 그 면적으로 설비용량을 추정하는 방법을 연구했습니다. 기획부터 라벨링, 모델 학습, 용량 추정까지 혼자 수행했고 상명대학교 융합공과대학 제15회 ECC 학술제에서 대상을 받았습니다.",
    contributions: [
      "항공영상에 패널 영역을 직접 표시해 학습 데이터를 만들었습니다.",
      "사전 학습된 영상 분할 모델 DeepLabV3+를 미세 조정해 패널과 배경을 구분했습니다.",
      "분할 결과에서 패널 묶음을 하나씩 나누고 면적을 구해 설비용량을 추정했습니다."
    ],
    details: [
      { heading: "패널과 배경을 구분하는 모델", body: "직접 표시한 패널 영역을 정답으로 삼아 DeepLabV3+를 미세 조정했습니다. 픽셀마다 패널인지 맞히는 오차(BCE)와 정답 영역과 겹치는 정도(Dice)를 함께 손실 함수로 쓰고 AdamW로 학습했습니다." },
      { heading: "분할 결과에서 설비용량까지", body: "분할 결과에서 서로 붙어 있는 영역을 하나의 패널 묶음으로 나누고, 각 묶음에 해당하는 원본 영상을 잘라 냈습니다. 흑백 변환과 이진화로 패널 단위를 파악한 뒤, 인식한 면적으로 설비용량을 추정했습니다.", photos: [
        { image: "solar-methods", width: 392, height: 590, alt: "방법론, 데이터 준비, 모델 구조, 패널 개수 파악 방법을 한 장에 정리한 발표 그림", caption: "데이터 준비부터 패널 개수 파악까지 전체 처리 과정을 한 장에 정리한 그림입니다." }
      ] }
    ],
    stack: ["DeepLabV3+"], methods: ["영상 분할", "연결요소 분석", "이진화"],
    cover: "solar-aerial", coverAlt: "태양광 패널이 설치된 구역의 원본 항공영상",
    hero: { photos: [
      { image: "solar-aerial", width: 242, height: 242, alt: "태양광 패널이 설치된 구역의 원본 항공영상", caption: "원본 항공영상" },
      { image: "solar-mask", width: 242, height: 242, alt: "모델이 찾은 패널 영역을 표시한 분할 결과", caption: "패널 영역 분할 결과" },
      { image: "solar-components", width: 242, height: 242, alt: "서로 붙은 패널 영역을 묶음별로 다른 색으로 구분한 결과", caption: "패널 묶음 구분" }
    ], caption: "항공영상에서 패널 영역을 찾고, 붙어 있는 영역을 묶음으로 나누는 과정입니다." }
  },
  {
    slug: "umi", title: "UMI 기반 로봇팔 학습 플랫폼", field: "robotics",
    summary: "사람이 손에 든 그리퍼로 보여 준 동작을 로봇팔이 배우는 UMI 방식을 시뮬레이션에서 검증하고, 학습한 모델의 출력을 실물 로봇팔로 옮기는 실행기를 만들었습니다.",
    team: "삼성청년SW·AI아카데미 팀 프로젝트", position: "시뮬레이션 검증, 실물 로봇 실행기", result: "부하 시험에서 오차와 떨림 감소",
    intro: "UMI(Universal Manipulation Interface)는 사람이 손에 든 그리퍼 핸들로 작업을 시연한 영상과 동작을 모아 로봇의 행동 모델을 학습시키는 Stanford의 방법입니다. 이 방식으로 데이터를 모으고 로봇팔을 학습시키는 과정을 웹에서 안내하는 플랫폼을 목표로 했고, 오픈소스 로봇팔 SO-ARM101을 사용했습니다.",
    contributions: [
      "MuJoCo 시뮬레이션에 로봇팔과 UMI 핸들을 구성해 데이터를 모으고, 행동 모델 학습까지 UMI의 처리 과정을 검증했습니다.",
      "Jetson Orin Nano에서 동작하는 Python 실행기를 만들어, 모델이 내놓은 목표 자세를 좌표 변환과 역기구학을 거쳐 서보 명령으로 보냈습니다.",
      "관절별 서보의 PID 게인을 조정해 부하 시험에서 목표값과의 오차와 팔의 떨림이 줄어든 것을 확인했습니다."
    ],
    details: [
      { heading: "시뮬레이션에서 학습 과정 검증", body: "SO-ARM101과 UMI 핸들의 모델 파일로 MuJoCo 작업대를 만들고, 무작위 위치에 놓인 물체를 정해진 곳으로 옮기는 동작과 카메라 영상을 모았습니다. 이 데이터로 마커 인식, 카메라 위치 추정(SLAM), 행동 모델(Diffusion Policy) 학습까지 UMI의 처리 과정이 이어지는 것을 확인했습니다." },
      { heading: "모델의 출력을 실물 움직임으로", body: "모델은 관측 시점의 그리퍼 위치를 기준으로 다음 목표 자세를 내놓습니다. 실행기는 이를 로봇팔 바닥 기준 좌표로 바꾸고, 역기구학으로 다섯 관절의 각도를 구한 뒤 관절별 허용 범위 안에서 서보 명령으로 바꿔 직렬 통신으로 보냅니다.", photos: [
        { image: "umi-gripper", width: 810, height: 1440, alt: "휴대폰이 달린 흰색 로봇팔과 포장 물체를 쥔 검은 그리퍼", caption: "실물 장비 사진입니다. 그리퍼 위에 장착한 휴대폰과 물체를 잡은 집게가 함께 보입니다." }
      ] },
      { heading: "부하에 맞춘 서보 조정", body: "서보의 기본 PID 값에서 시작해 관절마다 게인을 바꿔 가며 부하를 걸어 시험했습니다. 목표값과의 오차와 팔의 떨림이 줄어든 설정을 관절별로 적용했습니다.", model: true }
    ],
    stack: ["Python", "MuJoCo", "Jetson Orin Nano"], methods: ["Diffusion Policy", "역기구학", "PID 제어"],
    cover: "umi-gripper", coverAlt: "휴대폰을 장착한 실제 로봇팔의 그리퍼가 포장 물체를 잡고 있는 모습",
    hero: { photos: [
      { image: "umi-simulation", width: 1600, height: 600, alt: "MuJoCo 작업대 전체와 캔이 그리퍼 사이에 보이는 근접 시점을 나란히 표시한 화면", caption: "MuJoCo 시뮬레이션에서 캔에 접근하는 같은 순간을 두 시점으로 본 화면입니다. 왼쪽은 작업대 전체, 오른쪽은 그리퍼에서 본 화면입니다." }
    ] }
  },
  {
    slug: "autonomous-taxi", title: "Jetson Orin Nano 기반 자율주행 택시", field: "robotics",
    summary: "앱으로 부른 소형 차량이 축소 도로를 스스로 달리는 자율주행 택시에서, 노면 표시 인식과 외부 카메라 기반 위치 추정을 맡았습니다.",
    team: "삼성청년SW·AI아카데미 팀 프로젝트", position: "영상 처리, 노면 표시 인식, 위치 추정",
    intro: "광각 카메라를 단 Jetson Orin Nano 소형 차량이 축소한 도심 도로에서 택시처럼 움직이는 프로젝트입니다. 사용자가 앱으로 차량을 부르면 호출 위치까지 자율주행한 뒤 목적지까지 이동합니다.",
    contributions: [
      "비스듬히 찍힌 광각 영상을 위에서 내려다본 시점으로 바꿔 노면 표시를 읽기 쉽게 만들었습니다.",
      "YOLO26 분할 모델을 학습해 횡단보도, 정지선, 차선, 방향 화살표를 구분하고 차량의 Jetson에서 실행했습니다.",
      "도로 주위의 외부 카메라 두 대로 ArUco 마커를 읽어 차량 위치를 추정하는 가상 GPS를 구현했습니다."
    ],
    details: [
      { heading: "위에서 내려다본 시점으로 바꾸기", body: "차량 카메라는 앞쪽을 비스듬히 보기 때문에 가까운 횡단보도는 크게, 먼 차선은 좁게 찍힙니다. 광각 영상을 위에서 본 시점(BEV)으로 변환해 노면 표시의 실제 배치를 읽을 수 있게 했습니다.", photos: [
        { image: "taxi-road", width: 1440, height: 1080, alt: "축소 도로 교차로를 낮은 시점에서 본 사진. 앞쪽 횡단보도 너머로 화살표와 차선이 보인다.", caption: "축소 도로의 교차로입니다. 가까운 횡단보도와 먼 차선의 크기 차이가 드러납니다." },
        { image: "taxi-bev", width: 954, height: 241, alt: "위에서 본 형태로 변환한 축소 도로의 횡단보도와 방향 화살표", caption: "위에서 본 시점으로 변환한 예시입니다. 검은 부분은 카메라 영상이 닿지 않는 영역입니다." }
      ] },
      { heading: "노면 표시 구분하기", body: "변환한 영상으로 YOLO26 분할 모델을 학습해 횡단보도, 정지선, 점선, 방향 화살표 영역을 구분했습니다.", photos: [
        { image: "taxi-segmentation", width: 954, height: 241, alt: "도로에 색 마스크와 분류명이 겹쳐진 분할 결과", caption: "다른 주행 장면의 인식 결과입니다. 횡단보도, 정지선, 점선, 방향 화살표에 분류명이 표시됩니다." }
      ] },
      { heading: "외부 카메라로 차량 위치 잡기", body: "축소 도로 주위에 외부 카메라 두 대를 두고 ArUco 마커를 읽어 차량 위치를 추정하는 가상 GPS를 만들었습니다.", photos: [
        { image: "taxi-virtual-gps", width: 2400, height: 1286, alt: "외부 카메라 두 대의 화면에 검출한 마커 좌표를 표시한 화면", caption: "외부 카메라 두 대의 화면입니다. 아래에 검출한 마커와 각 카메라의 보정 상태가 표시됩니다." }
      ] }
    ],
    stack: ["Python", "YOLO26", "ArUco", "Jetson Orin Nano"], methods: ["BEV 변환", "영상 분할"],
    cover: "taxi-track", coverAlt: "축소 도로 위의 자율주행 택시 차량. 차량 위에 ArUco 마커를 붙인 상자가 달려 있다.",
    hero: { photos: [
      { image: "taxi-track", width: 1028, height: 566, alt: "축소 도로 위의 자율주행 택시 차량. 차량 위에 ArUco 마커를 붙인 상자가 달려 있다.", caption: "축소 도로 위의 차량입니다. 차량 위 상자에 외부 카메라가 읽는 마커를 붙였습니다." }
    ] }
  },
  {
    slug: "solar-forecast", title: "태양광 발전량 예측", field: "ai",
    summary: "기상예보와 직접 계산한 태양 위치로 다음 날 시간대별 태양광 발전량을 예측했습니다. MLP에 잔차 학습을 더해 전력시장 기준 오차를 낮췄습니다.",
    period: "2025년 1학기", team: "개인 프로젝트, 학부 프로젝트 과목", position: "주제 제안, 데이터 구성, 모델 설계", result: "NMAE 12.8% → 11.53%",
    intro: "다음 날의 시간대별 태양광 발전량을 예측하는 모델을 만들었습니다. 전력경제 교수님께 직접 요청해 개설한 한 학기 프로젝트 과목에서 혼자 수행했습니다. 예측 시점에 실제로 받을 수 있는 기상예보만 입력으로 삼고, 전력시장운영규칙의 기준으로 성능을 평가했습니다.",
    contributions: [
      "전력경제 교수님께 프로젝트 과목 개설을 요청하고, 공공 데이터를 찾아 제주 발전소 3곳의 학습 데이터를 구성했습니다.",
      "예보에 없는 일사량은 발전소 위치와 시각으로 태양의 고도와 방위각을 계산해 대신하고, MLP 구조는 직접 구현한 무작위 탐색으로 골랐습니다.",
      "MLP가 남긴 오차를 CatBoost로 다시 학습해 더하는 잔차 학습으로 NMAE를 약 12.8%에서 11.53%로 낮췄습니다."
    ],
    details: [
      { heading: "학습 데이터 확보와 보류한 시도", body: "처음에는 제주 신재생에너지 발전소의 위치와 주변 관측소 기록을 모았지만 학습에 쓸 발전량 기록이 없었습니다. 발전소 위치와 과거 발전량을 함께 제공하는 산업통상자원부 공공데이터 활용 공모전의 하루 전 예측 과제를 찾아, 제주 발전소 3곳의 시간별 발전 실적을 최종 데이터로 정했습니다. 위성 영상에서 구름 영역을 뽑아 구름의 이동을 예측하는 방법도 시험했지만, 국외 기상 정보까지 필요해 보류했습니다.", photos: [
        { image: "solar-forecast-clouds", width: 1196, height: 428, alt: "천리안위성 2A호 적외 영상 원본, K-Means로 세 영역을 나눈 결과, 흰색으로 표시한 구름 영역을 나란히 배치한 그림", caption: "천리안위성 2A호 적외 영상을 K-Means로 세 묶음으로 나눠 구름 영역을 뽑아 본 결과입니다." }
      ] },
      { heading: "예보로 얻을 수 있는 값만 입력하기", body: "다음 날을 예측할 때는 실제 관측값이 없으므로 기상예보의 기온, 풍속, 습도, 하늘상태만 입력으로 썼습니다. 예보에 없는 일사량은 발전소 위경도와 시각으로 태양의 고도와 방위각을 계산하는 코드를 작성해 대신했습니다. MLP는 시간 순서를 반영하지 못하므로 다음 시각과의 구름 양 차이를 변수로 더했고, 은닉층과 노드 수, 활성함수는 직접 구현한 무작위 탐색으로 골라 128개와 32개 노드의 두 은닉층으로 정했습니다." },
      { heading: "전력시장 기준으로 평가하고 잔차 학습 더하기", body: "전력시장운영규칙은 발전량이 설비용량의 10% 이상인 시간대만 예측 오차를 평가합니다. 같은 조건에서 오차를 발전소 용량으로 나눈 NMAE로 평가했고, MLP 단독은 약 12.8%였습니다. MLP 구성을 바꿔도 오차가 크게 줄지 않아, MLP가 남긴 오차를 다시 학습해 더하는 잔차 학습을 적용했습니다. XGBoost, LightGBM 등과 비교해 개선 폭이 가장 큰 CatBoost를 골랐고 NMAE는 11.53%가 됐습니다." },
      { heading: "오차가 커지는 조건 찾기", body: "하늘상태별 NMAE는 맑음 9.99%, 구름많음 11.99%, 흐림 12.70%였고, 하루 중에는 발전량이 가장 많은 정오 무렵 오차가 컸습니다. 구름많음으로 예보된 날에는 실제보다 낮은 예측과 높은 예측이 함께 나타나, 기상예보 자체의 오차가 결과에 크게 영향을 준다는 점을 한계로 정리했습니다." }
    ],
    stack: ["Python", "MLP", "CatBoost"], methods: ["잔차 학습", "Random Search", "K-Means"],
    cover: "solar-forecast-clouds", coverAlt: "천리안위성 2A호 적외 영상과 K-Means로 세 영역을 나눈 결과",
    hero: { photos: [
      { image: "solar-forecast-prediction", width: 1189, height: 490, alt: "2025년 1월 1일 시간대별 실제 발전량과 예측값을 비교한 선 그래프. 정오 무렵 예측값이 실제보다 낮다.", caption: "구름많음으로 예보된 2025년 1월 1일의 실제 발전량(파랑)과 예측값(주황)입니다. 정오 무렵 예측이 실제보다 낮게 나왔습니다." }
    ] }
  },
  {
    slug: "power-demand", title: "전력 수요 예측", field: "ai",
    summary: "기상과 달력 정보로 하루 최대와 최소 전력수요, 발생 시각을 예측했습니다. LSTM 예측에 XGBoost 잔차 보정을 더해 두 수요의 오차를 모두 낮췄습니다.",
    period: "2025.03 – 06", team: "3인 팀", position: "예측 모델 구현", result: "최대수요 MAPE 2.95% → 2.65%",
    intro: "기상과 달력 정보로 육지 지역의 시간별 전력수요를 예측하고, 그 결과에서 하루 최대와 최소 수요의 크기와 발생 시각을 구하는 모델을 3인 팀으로 만들었습니다. 저는 예측 모델 구현을 맡았습니다.",
    contributions: [
      "직전 48시간의 기상과 달력 정보로 다음 1시간 수요를 예측하는 LSTM을 구현했습니다.",
      "LSTM이 남긴 오차를 XGBoost로 학습해 더하는 잔차 보정을 붙이고, 데이터를 나눠 보정하는 방식과 비교했습니다.",
      "2024년 시험 구간에서 하루 최대수요 MAPE를 2.95%에서 2.65%로, 최소수요 MAPE를 3.74%에서 2.79%로 낮췄습니다."
    ],
    details: [
      { heading: "예측 시점에 알 수 있는 변수만 고르기", body: "팀은 기상청 자료에서 지역별 기온, 습도, 일사량을 받아 시도별 판매전력량으로 가중 평균한 전국 대표값을 만들었습니다. 전력시장을 거치지 않고 자체 소비되는 발전 설비(BTM)가 늘며 바뀌는 수요 흐름은 역대 최대와 최소 수요 값으로 반영했고, 요일과 공휴일, 설과 추석은 달력 변수로 넣었습니다. 예측 시점에 미리 알기 어려운 수요 패턴 분류값과, 야간 ESS 방전량이 섞인 태양광 발전량은 제외했습니다." },
      { heading: "LSTM 예측에 잔차 보정 더하기", body: "직전 48시간의 기온, 습도, 일사량, 체감온도, 역대 최대와 최소 수요, 달력 변수로 다음 1시간 수요를 예측하는 LSTM을 구현했습니다. 2021년부터 2023년까지를 학습과 검증에, 2024년 전체를 시험 구간에 썼습니다. LSTM이 남긴 오차를 XGBoost로 다시 학습해 더했고, 전체 데이터로 한 번에 보정한 방식이 월별, 요일별로 나눠 보정한 방식보다 나았습니다. 하루 최대와 최소 수요의 MAPE는 전체 보정 2.65%와 2.79%, 나눈 보정 3.06%와 3.38%, 비교 기준인 과거 유사일 평균 방식 3.29%와 3.49%였습니다. 발생 시각 오차는 최대 3.61시간, 최소 2.58시간이었습니다." },
      { heading: "팀과 함께 찾은 오차의 원인", body: "팀은 날마다 최대와 최소 수요를 뽑아 요일, 월, 특수일별로 오차를 나눠 봤습니다. 최소수요는 전반적으로 정확도가 낮았고 11월 오차가 컸는데, 자체 소비 발전 설비의 영향이 충분히 반영되지 않은 탓으로 추정했습니다. 겨울과 간절기에는 오전 난방 수요가 오후보다 높게 나타나 최대수요 발생 시각 오차가 컸습니다." },
      { heading: "설과 추석은 따로 예측하기", body: "설과 추석은 산업체와 상업시설이 쉬어 평소와 수요 구조가 다릅니다. 팀은 과거 같은 특수일의 수요 비율로 예측하는 방식과, 남은 오차를 기상과 연도 요인으로 보정하는 방식을 따로 실험했습니다. 하루 최대와 최소의 오차율은 LSTM보다 높았지만, 하루 수요의 흐름은 더 비슷하게 따라갔습니다.", photos: [
        { image: "power-demand-holiday", width: 632, height: 360, alt: "2024년 2월 9일 설 연휴의 실제 수요, LSTM 예측, 특수일 예측 방식을 비교한 선 그래프", caption: "2024년 2월 9일 설 연휴의 실제 수요(파랑), LSTM 예측(주황), 특수일 예측 방식(초록)입니다." }
      ] }
    ],
    stack: ["Python", "Keras", "XGBoost"], methods: ["LSTM", "잔차 보정"],
    cover: "power-demand-holiday", coverAlt: "2024년 2월 9일 설 연휴의 실제 수요와 두 예측을 비교한 선 그래프",
    hero: { photos: [
      { image: "power-demand-errors", width: 855, height: 330, alt: "2024년 11월 6일과 1월 20일의 시간별 실제 전력수요와 예측값을 나란히 비교한 두 선 그래프", caption: "2024년 중 오차가 컸던 두 날의 예측 결과입니다. 왼쪽 11월 6일은 정오 무렵 최소수요를 높게, 오른쪽 1월 20일은 오전 난방 피크를 낮게 예측했습니다." }
    ] }
  }
];

const featuredSlugs = ["dalgrak", "interface-map", "maritime-search", "jetank", "quality-platform", "solar-vision", "umi"];
export const featured = projects.filter(project => featuredSlugs.includes(project.slug));

/** 홈 화면의 기술 스택. 개별 라이브러리 대신 분야 단위로 적고, 프로젝트와 교육 기록으로 확인한 것만 넣는다. */
export const stack: { label: string; items: [string, TechIcon][] }[] = [
  { label: "언어", items: [["Python", "python"], ["C++", "cplusplus"], ["JavaScript", "javascript"]] },
  { label: "웹서비스", items: [["Backend", "server"], ["React", "react"], ["SQL", "database"], ["Docker", "docker"], ["AWS", "aws"], ["CI/CD", "cicd"]] },
  { label: "AI", items: [["Machine Learning", "ml"], ["Computer Vision", "vision"], ["LLM Agent", "agent"], ["MCP", "mcp"], ["RAG", "rag"], ["Agent Harness", "harness"]] },
  { label: "임베디드와 로봇", items: [["Embedded Linux", "embedded"], ["Robot Control", "robot"]] }
];

export const education = [
  ["2026.01 – 12 예정", "삼성청년SW·AI아카데미 15기", "1학기 925시간 이수. 웹, AI, 임베디드, 알고리즘 실습"],
  ["2020.03 – 2026.02", "상명대학교 서울캠퍼스", "전기공학전공 공학사"]
];
export const awards = [
  ["2026.06", "고용노동부 장관상", "SSAFY X Kakao Tech Bootcamp AI Hackathon"],
  ["2026.06", "1학기 프로젝트 우수상", "삼성청년SW·AI아카데미, JETANK 기반 제조물류 공정 자동화"],
  ["2026.06", "1학기 성적 우수상", "삼성청년SW·AI아카데미"],
  ["2025.11", "제15회 ECC 학술제 대상", "상명대학교 융합공과대학"]
];
export const credentials = [
  ["2026.09", "정보처리기사"], ["2026.09", "SQL 개발자(SQLD)"], ["2026.06", "전기공사기사"],
  ["2026.03", "삼성 상시 SW 역량테스트 B형"], ["2025.12", "전기기사"],
  ["2026.03", "TOEIC Speaking IM3"], ["2025.10", "TOEIC 890점"]
];
export const activities = [
  ["2024.06 – 11", "학수고대 고등학생 학습 멘토링", "은평교육복지센터, 총 20회 104시간 교육 봉사"]
];
