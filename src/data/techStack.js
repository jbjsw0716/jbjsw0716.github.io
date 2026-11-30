import { Braces, Cable, CodeXml, Database, FileCode2, GitBranch, Layers3, Monitor, PencilLine, Server, ShieldKeyhole, Workflow } from 'lucide-react'
import java from 'devicon/icons/java/java-original.svg'
import spring from 'devicon/icons/spring/spring-original.svg'
import swagger from 'devicon/icons/swagger/swagger-original.svg'
import gradle from 'devicon/icons/gradle/gradle-original.svg'
import maven from 'devicon/icons/maven/maven-original.svg'
import html from 'devicon/icons/html5/html5-original.svg'
import css from 'devicon/icons/css3/css3-original.svg'
import javascript from 'devicon/icons/javascript/javascript-original.svg'
import jquery from 'devicon/icons/jquery/jquery-original.svg'
import react from 'devicon/icons/react/react-original.svg'
import thymeleaf from 'devicon/icons/thymeleaf/thymeleaf-original.svg'
import bootstrap from 'devicon/icons/bootstrap/bootstrap-original.svg'
import windows from 'devicon/icons/windows11/windows11-original.svg'
import linux from 'devicon/icons/linux/linux-original.svg'
import ubuntu from 'devicon/icons/ubuntu/ubuntu-original.svg'
import centos from 'devicon/icons/centos/centos-original.svg'
import rocky from 'devicon/icons/rockylinux/rockylinux-original.svg'
import nginx from '../assets/tech/nginx.svg'
import tomcat from 'devicon/icons/tomcat/tomcat-original.svg'
import notion from 'devicon/icons/notion/notion-original.svg'
import git from 'devicon/icons/git/git-original.svg'
import github from 'devicon/icons/github/github-original.svg'
import oracle from 'devicon/icons/oracle/oracle-original.svg'
import sqlServer from 'devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg'
import mysql from 'devicon/icons/mysql/mysql-original.svg'
import postgresql from 'devicon/icons/postgresql/postgresql-original.svg'
import redis from 'devicon/icons/redis/redis-original.svg'
import aws from 'devicon/icons/amazonwebservices/amazonwebservices-original.svg'
import docker from 'devicon/icons/docker/docker-original.svg'
import postman from 'devicon/icons/postman/postman-original.svg'
import junit from 'devicon/icons/junit/junit-original.svg'
import springBoot from '../assets/icons/spring-boot.svg'
import githubDesktop from '../assets/icons/github-desktop.webp'
import springAi from '../assets/tech/spring-ai.svg'
import springSecurity from '../assets/tech/spring-security.svg'
import mybatis from '../assets/tech/mybatis.webp'
import exerd from '../assets/tech/exerd.webp'
import erdCloud from '../assets/tech/erdcloud.png'
import erdEditor from '../assets/tech/erd-editor.svg'

export const techCategories = [
  {
    id: 'backend',
    title: 'Back-end',
    description: 'Java 및 Spring 생태계를 기반으로 한 서버 개발 기술',
    icon: CodeXml,
    items: [
      { name: 'Java', image: java },
      { name: 'Spring Boot', image: springBoot },
      { name: 'Spring Framework', image: spring },
      { name: 'Spring AI', image: springAi },
      { name: 'JPA', icon: Database },
      { name: 'MyBatis', image: mybatis },
      { name: 'JSP / Servlet', icon: FileCode2 },
      { name: 'Spring Security', image: springSecurity },
      { name: 'JWT / OAuth2', icon: ShieldKeyhole },
      { name: 'RESTful API', icon: Braces },
      { name: 'WebSocket', icon: Cable },
      { name: 'Swagger (OpenAPI)', image: swagger },
      { name: 'Gradle', image: gradle },
      { name: 'Maven', image: maven },
    ],
  },
  {
    id: 'frontend',
    title: 'Front-end',
    description: '사용자 친화적인 웹 인터페이스 구현 기술',
    icon: Monitor,
    items: [
      { name: 'HTML5', image: html },
      { name: 'CSS', image: css },
      { name: 'JavaScript', image: javascript },
      { name: 'jQuery', image: jquery },
      { name: 'React', image: react },
      { name: 'Thymeleaf', image: thymeleaf },
      { name: 'Bootstrap', image: bootstrap },
    ],
  },
  {
    id: 'os',
    title: 'OS',
    description: '개발 및 운영 환경',
    icon: Monitor,
    items: [
      { name: 'Windows 11', image: windows },
      {
        name: 'Linux',
        image: linux,
        children: [
          { name: 'Ubuntu', image: ubuntu },
          { name: 'CentOS', image: centos },
          { name: 'Rocky Linux', image: rocky },
        ],
      },
    ],
  },
  {
    id: 'servers',
    title: '웹 서버 / WAS',
    description: '웹 요청 처리 및 애플리케이션 실행 환경',
    icon: Server,
    items: [
      { name: 'Nginx', image: nginx, description: 'Web Server / Reverse Proxy' },
      { name: 'Apache Tomcat', image: tomcat, description: 'WAS / Servlet Container' },
    ],
  },
  {
    id: 'design',
    title: '설계도구',
    description: '시스템 설계 및 문서화 도구',
    icon: PencilLine,
    items: [
      { name: 'draw.io', icon: Workflow },
      { name: 'Notion', image: notion },
      { name: 'eXERD', image: exerd },
      { name: 'ERDCloud', image: erdCloud },
      { name: 'ERD Editor', image: erdEditor },
    ],
  },
  {
    id: 'version',
    title: '형상관리',
    description: '소스코드 버전 관리 및 협업 도구',
    icon: GitBranch,
    items: [
      { name: 'Git', image: git },
      { name: 'GitHub', image: github },
      { name: 'GitHub Desktop', image: githubDesktop },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    description: '데이터 저장 및 관리',
    icon: Database,
    groups: [
      {
        label: 'RDBMS',
        items: [
          { name: 'Oracle', image: oracle },
          { name: 'Microsoft SQL Server (MSSQL)', image: sqlServer },
          { name: 'MySQL', image: mysql },
          { name: 'PostgreSQL', image: postgresql },
        ],
      },
      {
        label: 'NoSQL / In-memory',
        items: [{ name: 'Redis', image: redis }],
      },
    ],
  },
  {
    id: 'tools',
    title: '기타',
    description: '개발, 테스트 및 배포에 활용하는 도구',
    icon: Layers3,
    items: [
      { name: 'AWS', image: aws },
      { name: 'Docker', image: docker },
      { name: 'Postman', image: postman },
      { name: 'JUnit', image: junit },
    ],
  },
]
