import cine21 from '../assets/images/learning-cine21.webp'
import oracleModel from '../assets/images/learning-oracle.webp'
import bowling from '../assets/images/learning-bowling.webp'
import todo from '../assets/images/learning-todo.webp'
import employee from '../assets/images/learning-employee.webp'
import movieDetail from '../assets/images/learning-movie.webp'

export const learningEntries = [
  {
    id: 'cine21-db',
    institution: '쌍용교육센터',
    type: 'DB 실습',
    title: 'DB 실습 프로젝트 · 씨네21 영화 DB',
    description: '씨네21 주간 랭킹을 바탕으로 영화, 출연진, 장르, 관객·전문가 리뷰의 관계를 모델링했습니다.',
    tags: ['Oracle', 'SQL', 'eXERD'],
    stack: ['Oracle', 'SQL DDL·DML', 'JOIN·GROUP BY', 'eXERD'],
    image: { src: cine21, alt: '씨네21 영화 데이터베이스의 물리 모델링', caption: '씨네21 DB 물리 모델' },
    url: 'https://github.com/jbjsw0716/cine21-movie-db',
  },
  {
    id: 'oracle-training',
    institution: '쌍용교육센터',
    type: '팀 프로젝트 · 팀장',
    title: '2차 프로젝트 - ORACLE',
    period: '2026.08.21 ~ 2026.08.26',
    description: '과정 개설부터 수강, 출결, 성적, 수료까지 교육센터 운영 흐름을 모델링한 관계형 데이터베이스입니다.',
    tags: ['Oracle 21c XE', 'PL/SQL', 'eXERD'],
    stack: ['Oracle 21c XE', 'ANSI SQL', 'PL/SQL', 'SQL Developer', 'eXERD'],
    image: { src: oracleModel, alt: '쌍용교육센터 운영 관리 시스템 최종 ERD', caption: '교육센터 운영 관리 시스템 ERD' },
    url: 'https://github.com/jbjsw0716/training-center-management-db',
  },
  {
    id: 'java-bowling',
    institution: '쌍용교육센터',
    type: '팀 프로젝트 · 참여',
    title: '1차 프로젝트 - JAVA',
    description: '스트라이크·스페어와 10프레임 보너스 투구 규칙을 적용한 콘솔 볼링 점수 관리 프로그램입니다.',
    tags: ['Java', '객체지향', '파일 입출력'],
    stack: ['Java', '객체지향 모델링', '콘솔 입출력', 'Java I/O'],
    image: { src: bowling, alt: 'Java 콘솔 볼링 프로젝트 메뉴 구조도', caption: '볼링 점수 관리 프로그램 메뉴 구조도' },
    url: 'https://github.com/jbjsw0716/bowling-score-manager',
  },
  {
    id: 'todo',
    institution: '한국정보교육원',
    type: '개인 실습',
    title: 'Todo List',
    period: '2024.04.01 ~ 2024.04.10',
    description: '할 일을 등록하고 마감일과 완료 상태를 관리하는 게시판으로 Spring 웹 개발을 실습했습니다.',
    tags: ['Spring', 'MyBatis', 'Oracle'],
    stack: ['Java', 'Spring Framework', 'MyBatis', 'Oracle', 'Bootstrap', 'Spring Tool Suite'],
    image: { src: todo, alt: 'Todo List 실습 포트폴리오 산출물', caption: 'Todo List 실습 자료' },
    url: 'https://github.com/jbjsw0716/Todo-List',
  },
  {
    id: 'employee-board',
    institution: '한국정보교육원',
    type: '개인 실습',
    title: '사원 관리 게시판',
    period: '2024.03.11 ~ 2024.03.20',
    description: 'JSP와 Servlet으로 사원 정보를 등록·조회·수정·삭제하는 MVC2 게시판을 만들었습니다.',
    tags: ['JSP', 'Servlet', 'Oracle'],
    stack: ['Java', 'JSP', 'Servlet', 'JSTL·EL', 'JDBC', 'Oracle', 'HTML·CSS', 'JavaScript'],
    image: { src: employee, alt: '사원 관리 게시판 실습 포트폴리오 산출물', caption: '사원 관리 게시판 실습 자료' },
    url: 'https://github.com/jbjsw0716/MVC2-Employee',
  },
  {
    id: 'movie-detail',
    institution: '한국정보교육원',
    type: '개인 실습',
    title: '영화 상세 정보 조회',
    period: '2024.01.22 ~ 2024.01.31',
    description: '영화 공공데이터를 MySQL에 넣고 Java 콘솔에서 영화 상세 정보를 관리하는 기능을 만들었습니다.',
    tags: ['Java', 'JDBC', 'MySQL'],
    stack: ['Java', 'JDBC', 'MySQL', 'JSON 공공데이터', 'Eclipse'],
    image: { src: movieDetail, alt: '영화 상세 정보 조회 실습 포트폴리오 산출물', caption: '영화 상세 정보 조회 실습 자료' },
    url: 'https://github.com/jbjsw0716/movie-detail-viewer',
  },
]
