import java from 'devicon/icons/java/java-original.svg'
import spring from 'devicon/icons/spring/spring-original.svg'
import oracle from 'devicon/icons/oracle/oracle-original.svg'
import mysql from 'devicon/icons/mysql/mysql-original.svg'
import sqlServer from 'devicon/icons/microsoftsqlserver/microsoftsqlserver-original.svg'
import html from 'devicon/icons/html5/html5-original.svg'
import css from 'devicon/icons/css3/css3-original.svg'
import javascript from 'devicon/icons/javascript/javascript-original.svg'
import react from 'devicon/icons/react/react-original.svg'
import github from 'devicon/icons/github/github-original.svg'
import springBoot from '../assets/icons/spring-boot.svg'
import githubDesktop from '../assets/icons/github-desktop.webp'

const backend = [{ name: 'Java', image: java }, { name: 'Spring', image: spring }, { name: 'Spring Boot', image: springBoot }]
const database = [{ name: 'Oracle', image: oracle }, { name: 'MySQL', image: mysql }, { name: 'SQL Server', image: sqlServer }]
const frontend = [
  { name: 'React', image: react }, { name: 'JavaScript', image: javascript },
  { name: 'HTML', image: html }, { name: 'CSS', image: css },
]
const collaboration = [{ name: 'GitHub Desktop', image: githubDesktop }, { name: 'GitHub', image: github }]

export const skills = [...backend, database[0], ...frontend.slice(0, 3), collaboration[0]]

export const skillGroups = [
  { title: '백엔드', items: backend },
  { title: '데이터베이스', items: database },
  { title: '프론트엔드', items: frontend },
  { title: '협업 및 환경', items: collaboration },
]
