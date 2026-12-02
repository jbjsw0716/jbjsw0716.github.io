import portrait from '../assets/images/profile-sanguk.webp'
import portfolioQr from '../assets/images/portfolio-qr.png'
import resumeQr from '../assets/images/resume-qr.png'

export const profile = {
  name: '정상욱',
  englishName: 'Jeong SangUk',
  roleTags: ['#기발자 = 기획자 + 개발자', '#신입 Java 풀스택 개발자', '#백엔드 개발자', '#DBA'],
  headline: ['사용자 경험과 안정적인 구현을', '함께 고민하는 신입 개발자'],
  intro: '기능을 만들기 전에 무엇이 필요한지 묻고, 쓰는 사람의 입장에서 화면을 살핍니다. 새로 배운 내용은 작은 기능부터 적용해 봅니다. 예상과 다르게 동작하면 데이터와 화면에 무엇이 남는지 확인합니다. AI로 구현 방법을 비교하고, 선택한 코드는 직접 검증합니다.',
  portrait: { src: portrait, alt: '정상욱 증명사진' },
  email: 'jbjsw0716@gmail.com',
  githubHandle: 'jbjsw0716',
  github: 'https://github.com/jbjsw0716',
  footerQrLinks: [
    { label: '모바일 포트폴리오 보기', url: 'https://jbjsw0716.github.io/#/', image: portfolioQr },
    { label: '이력서 보기', url: 'https://drive.google.com/file/d/1wH6pdH7q-LwnHscxcO-TGwgKK0DVF4lp/view', image: resumeQr },
  ],
}

export const career = [
  {
    name: '(주)아이젝스 · 기술지원부 사원',
    period: '2024.12 ~ 2026.07 · 1년 8개월',
    subject: 'NetHelper 자산관리 솔루션 운영 및 유지보수',
    description: '고객사에 설치된 NetHelper를 운영했습니다. 고객 문의와 시스템 장애에 대응하고 데이터베이스 운영을 지원했습니다.',
    notes: [
      'MSSQL·MySQL 데이터 조회·수정, 저장 프로시저 실행 결과 검증, 데이터 정합성 점검',
      '배치 작업 모니터링, 서버 로그를 통한 장애 원인 분석과 조치, NetHelper 서비스 점검',
      '고객사 인사 데이터 연동·검증, 외부 시스템 데이터 연계, 데이터 이관 지원',
      '계정 및 권한 관리, 고객 문의와 운영 이슈 대응',
    ],
  },
  {
    name: '(주)신한항업 · 공공사업부 사원',
    period: '2024.06 ~ 2024.12 · 7개월',
    subject: '측량업 정보 종합관리시스템 유지관리',
    description: '한국공간정보산업협회에 파견돼 측량업 정보 종합관리시스템 운영을 지원했습니다. 이 시스템에서는 측량업체의 수행실적과 수행능력평가, 기술인력 정보를 관리합니다.',
    notes: [
      '사용자 문의와 시스템 장애 접수·처리, 데이터 확인 및 오류 원인 분석',
      '측량업 신규 등록·변경 신청 등 민원 업무 지원',
      '측량업체 및 기술인력 증명서·확인서 발급 기능 운영 지원',
    ],
  },
]

export const education = [
  {
    name: '강원대학교 삼척캠퍼스',
    kind: 'school',
    period: '2015.03 ~ 2022.08',
    subject: '정보통신공학과 졸업',
    notes: [
      '졸업작품 「자세인식과 압력센서를 이용한 스마트 체어」로 2022년 벤처캡스톤디자인 최우수상 수상',
      '같은 주제의 졸업 논문으로 2022년 국내학술대회 우수논문상 수상',
      '총학생회 연대국 차장으로 교내 행사 운영과 회의 일정·안건 조정에 참여',
    ],
  },
  {
    name: '쌍용교육센터',
    kind: 'training',
    period: '2026.07 ~ 2026.12 예정',
    subject: '(디지털컨버전스) Java Full-Stack 개발자를 위한 AWS 기반 Docker 컨테이너 구축 양성과정(C)',
    description: '쌍용교육센터 운영 관리 시스템(Oracle)과 펫토피아(React) 프로젝트에서 팀장을 맡았습니다.',
  },
  {
    name: '한국정보교육원',
    kind: 'training',
    period: '2023.11 ~ 2024.05',
    subject: '자바(JAVA) 기반 공공데이터 융합 개발자 양성(스프링) A',
    description: '교육반 반장을 맡았고, 2차 프로젝트 「반려동물과 함께 하는 AMIGO」와 Final 프로젝트에서는 팀장으로 참여했습니다.',
  },
]

export const certifications = [
  { name: '정보처리기사', period: '2023.11', description: '한국산업인력공단' },
  { name: 'SQL 개발자(SQLD)', period: '2022.12', description: '한국데이터산업진흥원' },
  { name: '네트워크관리사 2급', period: '2022.11', description: '한국정보통신자격협회' },
  { name: '한국사능력검정시험 4급', period: '2016.11', description: '국사편찬위원회' },
  { name: '컴퓨터활용능력 2급', period: '2016.03', description: '대한상공회의소' },
  { name: '1종보통운전면허', period: '2015.01', description: '경찰청(운전면허시험관리단)' },
  { name: '정보기술자격(ITQ) 아래한글 A등급', period: '2013.11', description: '한국생산성본부' },
]

export const awards = [
  { name: '강원대학교 모범상', period: '2022년', description: '학교의 명예를 드높이고 다른 학생들의 귀감이 된 공로로 수상' },
  { name: '벤처캡스톤디자인 최우수상', period: '2022년', description: '강원대학교 · 「자세인식과 압력센서를 이용한 스마트 체어」' },
  { name: '국내학술대회 우수논문상', period: '2022년', description: '(사)국제문화기술진흥원 · 「자세인식과 압력센서를 이용한 스마트 체어」' },
  { name: '창의적입문설계 금상', period: '2019년', description: '강원대학교 · 「엔진 전동탱크」' },
]

export const strengths = [
  { icon: 'target', title: '원인을 좁히는 습관', description: '장애가 나면 SQL, 서버 로그, 연동 상태를 차례로 확인합니다.' },
  { icon: 'users', title: '팀이 함께 결정하는 방식', description: '의견이 갈릴 때는 요구사항과 일정부터 맞추고 역할을 조율합니다.' },
  { icon: 'sprout', title: '구현을 확인하는 학습', description: '동작하는 화면을 만든 뒤 정상 흐름과 예외 상황을 함께 살핍니다.' },
]
