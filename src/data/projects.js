import ieum from '../assets/images/ieum.webp'
import amigo from '../assets/images/amigo.webp'
import pettopia from '../assets/images/pettopia.webp'
import petAmigo from '../assets/images/pet-amigo.webp'
import mapleMinihome from '../assets/images/maple-minihome.webp'
import smartChair from '../assets/images/smart-chair.webp'
import { awards } from './profile'

const smartChairTitle = '자세인식과 압력센서를 이용한 스마트 체어'

export const projects = [
  {
    id: 'ieum',
    institution: '쌍용교육센터',
    type: '팀 프로젝트',
    tone: 'cool',
    title: '이음 (IEUM)',
    description: '근태, 전자결재, IT 지원을 한곳에서 처리하는 사내 그룹웨어입니다.',
    period: '2026.10.26 ~ 2026.11.12',
    team: '6인 팀',
    role: 'DB 리드로 스키마와 공통 코드, 시연 데이터를 설계했습니다. IT 티켓, 자산 지급·회수, 지점 관리 구현을 맡았습니다.',
    tags: ['Spring MVC', 'MyBatis', 'Oracle'],
    stack: ['Java 11', 'Spring MVC', 'Spring Security', 'MyBatis', 'Spring JDBC', 'Oracle', 'JSP·JSTL', 'JavaScript', 'Maven', 'JUnit 5'],
    features: ['근태 및 휴가 신청', '전자결재', 'IT 티켓과 자산 관리', '공지와 채팅'],
    image: { src: ieum, alt: '이번 주 일정과 공지사항을 보여주는 이음 홈 화면', caption: '이음 그룹웨어 화면', thumbnailPosition: '20% center' },
    links: [{ label: 'GitHub 저장소', url: 'https://github.com/fds213/IEUM', icon: 'github' }],
  },
  {
    id: 'mapledew',
    type: '개인 프로젝트',
    status: '개발 중',
    tone: 'cool',
    title: '메이플듀 (MapleDew)',
    description: '다이어리와 사진으로 일상을 남기고, 일촌의 미니홈피에 방명록을 남기는 미니홈피 서비스입니다.',
    role: '서비스 기획, 화면·사용 흐름 설계, 프론트엔드 구현',
    tags: ['React', 'PWA', 'Service Worker'],
    stack: ['React', 'Vite', 'CSS', 'Web App Manifest', 'Service Worker', 'localStorage'],
    features: ['미니홈피의 다이어리·사진·방명록과 스킨 선택', '공식 홈페이지의 공지·이야기, 아이템 상점, 주크박스', '상품·공지·이야기를 등록하고 상태를 바꾸는 운영자 화면'],
    image: { src: mapleMinihome, alt: '메이플듀 공개 미니홈피 봄이의 작은 방', caption: '공개 미니홈피 체험 화면' },
  },
  {
    id: 'pettopia',
    institution: '쌍용교육센터',
    type: '팀 프로젝트',
    tone: 'warm',
    title: '펫토피아',
    description: '용품을 탐색하고 주문하거나 펫시터 돌봄을 예약하는 React 데모입니다.',
    period: '2026년',
    tags: ['React', 'React Router', 'localStorage'],
    stack: ['React', 'React Router', 'Vite', 'JavaScript', 'CSS', 'localStorage'],
    features: ['상품 검색·필터와 장바구니', '주문 및 주문 내역', '펫시터 탐색과 돌봄 예약', '찜 목록과 후기', '규칙 기반 추천 도우미'],
    image: { src: pettopia, alt: '반려동물 용품을 소개하는 펫토피아 홈 화면', caption: '펫토피아 데모 홈' },
    links: [
      { label: 'GitHub 저장소', url: 'https://github.com/jbjsw0716/PetTopia', icon: 'github' },
      { label: '데모 열기', url: 'https://pettopia.pages.dev/', icon: 'external' },
    ],
  },
  {
    id: 'pet-amigo',
    institution: '한국정보교육원',
    type: '팀 프로젝트',
    tone: 'warm',
    title: '반려동물과 함께 하는 AMIGO',
    description: '가맹점 정보와 펫시터, 반려동물 용품을 한곳에서 둘러보는 웹사이트입니다.',
    period: '2024.02.15 ~ 2024.02.28',
    team: '4인 팀',
    role: '팀장으로 소통과 화면 구성을 조율했습니다. 인트로와 회사소개 화면, 사이트 이동용 사이드 메뉴를 담당했습니다.',
    tags: ['HTML', 'CSS', 'JavaScript'],
    stack: ['HTML', 'CSS', 'JavaScript', 'OpenLayers'],
    features: ['가맹점 및 회사 정보', '펫시터 서비스 소개', '반려동물 용품 탐색'],
    image: { src: petAmigo, alt: '반려동물 AMIGO 웹페이지 디자인 및 구현 과정 발표 자료', caption: 'AMIGO 발표 자료' },
    links: [
      { label: 'GitHub 저장소', url: 'https://github.com/jbjsw0716/pet-amigo', icon: 'github' },
      { label: '시연 영상 보기', url: 'https://youtu.be/At1nh1iG75c', icon: 'play' },
    ],
  },
  {
    id: 'amigo',
    institution: '한국정보교육원',
    type: '팀 프로젝트',
    tone: 'warm',
    title: '영화 커뮤니티 AMIGO',
    description: '영화 정보를 찾아보고 영화에 대한 이야기를 나누는 커뮤니티입니다.',
    period: '2024.04.11 ~ 2024.05.08',
    team: '4인 팀',
    role: '팀장으로 일정과 역할을 조율했습니다. 요구사항 분석, 영화 DB 설계·관리, 영화 목록과 상세 페이지를 맡았습니다.',
    tags: ['Spring Boot', 'MySQL', 'Thymeleaf'],
    stack: ['Java', 'Spring Boot', 'Spring Security', 'Spring Data JPA', 'Querydsl', 'MySQL', 'Thymeleaf'],
    features: ['영화 정보 탐색', '영화 커뮤니티'],
    image: { src: amigo, alt: '', caption: '영화 커뮤니티를 표현한 대표 이미지' },
    links: [
      { label: 'GitHub 저장소', url: 'https://github.com/jbjsw0716/movie-community-amigo', icon: 'github' },
      { label: '시연 영상 보기', url: 'https://youtu.be/dT4tVgNpvo4', icon: 'play' },
    ],
  },
  {
    id: 'smart-chair',
    institution: '강원대학교 삼척캠퍼스',
    type: '졸업작품',
    title: smartChairTitle,
    description: '카메라와 좌판의 압력 센서로 앉은 자세를 구분하고, 잘못된 자세를 화면과 소리로 알려주는 의자입니다.',
    period: '2022.03.02 ~ 2022.06.15',
    team: '6인 팀',
    role: '졸업작품 제작 참여 · 국내학술대회 논문 공동 저자',
    tags: ['Raspberry Pi', 'Arduino', 'OpenPose', 'PyQt5'],
    stack: ['Python', 'Raspberry Pi', 'Arduino', '압력 센서', 'OpenCV', 'OpenPose', 'scikit-learn', '로지스틱 회귀', 'UDP', 'PyQt5'],
    features: ['카메라로 허리 기울기 계산', '좌판 센서 6개로 압력 분포 측정', '화면·스피커 자세 알림과 착석 통계'],
    image: { src: smartChair, alt: '측면 카메라와 좌판 센서를 설치한 스마트 체어 시제품', caption: '졸업작품 발표자료 · 스마트 체어 시제품' },
    awards: awards.filter(({ description }) => description.includes(smartChairTitle)),
    links: [
      { label: '시연 영상 보기', url: 'https://youtu.be/Uv2vXFUgr0Y', icon: 'play' },
    ],
  },
]
