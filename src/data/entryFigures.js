import ieumArchitecture from '../assets/images/case-ieum-architecture.webp'
import ieumTicket from '../assets/images/case-ieum-ticket.webp'
import pettopiaCart from '../assets/images/case-pettopia-cart.webp'
import petCompany from '../assets/images/case-pet-company.webp'
import amigoModel from '../assets/images/case-amigo-model.webp'
import mapleOfficial from '../assets/images/maple-official.webp'
import oracleConstraint from '../assets/images/case-oracle-constraint.webp'
import bowlingResult from '../assets/images/case-bowling-result.webp'
import smartChairNetwork from '../assets/images/case-smart-chair-network.webp'
import smartChairInterface from '../assets/images/case-smart-chair-interface.webp'

export const entryFigures = {
  smartChairNetwork: { src: smartChairNetwork, alt: '카메라와 압력 센서 클라이언트가 UDP로 서버 라즈베리파이에 연결되는 구성도', caption: '졸업작품 논문 · 서버와 클라이언트 통신 구성도', zoom: true },
  smartChairInterface: { src: smartChairInterface, alt: '휴식 알림, 의자 사용 시간과 자세별 빈도를 보여주는 화면', caption: '졸업작품 논문 · 알림과 자세 통계 화면' },
  ieumArchitecture: { src: ieumArchitecture, alt: '이음 그룹웨어의 요청 처리와 배포 구성도', caption: '이음 시스템 구성도', zoom: true },
  ieumTicket: { src: ieumTicket, alt: '장비 지급 요청 티켓에서 처리 담당자를 선택하는 화면', caption: '장비 지급 시연 · IT 티켓 처리' },
  pettopiaCart: { src: pettopiaCart, alt: '상품과 주문 금액을 보여주는 펫토피아 장바구니', caption: '펫토피아 데모 · 장바구니' },
  petCompany: { src: petCompany, alt: '회사소개 하위 메뉴와 OpenLayers 위치 지도를 보여주는 시연 자료', caption: '발표 자료 · 회사소개 메뉴와 오시는 길' },
  amigoModel: { src: amigoModel, alt: '영화, 장르, 국가, 감독, 리뷰의 관계를 그린 ERD', caption: '발표 자료 · 영화 커뮤니티 ERD', zoom: true },
  mapleOfficial: { src: mapleOfficial, alt: '메이플듀 공식 홈페이지 첫 화면', caption: '메이플듀 공식 홈페이지' },
  oracleConstraint: { src: oracleConstraint, alt: '과정, 강의실, 시작일을 묶은 고유 제약을 강조한 DDL 화면', caption: '발표 자료 · 개설 과정 DDL', zoom: true },
  bowlingResult: { src: bowlingResult, alt: '10프레임에서 투구 3회를 입력해 최종 300점을 출력한 콘솔', caption: '팀 시연 · 10프레임 보너스 투구와 최종 점수' },
}
