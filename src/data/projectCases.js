export const projectCases = {
  'smart-chair': {
    summary: {
      title: "카메라와 압력 센서로 앉은 자세를 구분",
      evidence: "졸업작품 발표·논문 그림 · 시연 영상",
      rows: [
        ["참여", "6인 졸업작품 팀 · 국내학술대회 논문 공동 저자"],
        ["팀 구현", "카메라로 허리 기울기를 계산하고, 좌판 압력 센서 6개의 값은 로지스틱 회귀로 분류했습니다."],
        ["공개 자료", "시제품, 통신 구성도, 자세 통계 화면과 시연 영상을 볼 수 있습니다."],
      ],
    },
    topic: '영상과 압력으로 앉은 자세를 판별하는 졸업작품',
    intent: '오래 앉아 있으면 본인이 어떤 자세를 취하는지 알아차리기 어렵습니다. 자세가 흐트러졌을 때 바로 알려주고, 나중에 착석 시간과 자세별 빈도를 확인할 수 있게 만들었습니다.',
    design: {
      kind: '시스템 구성도',
      text: '카메라를 연결한 라즈베리파이와 압력 센서 측정값을 받는 라즈베리파이가 각각 데이터를 처리합니다. 두 장치의 결과는 UDP로 서버 라즈베리파이에 전달해 데이터베이스에 기록하고, PyQt5 화면에서 확인합니다.',
      figures: ['smartChairNetwork'],
    },
    work: {
      label: '핵심 구현',
      title: '영상과 압력 데이터로 자세 판별',
      text: '카메라 영상에서는 OpenPose로 목·엉덩이·무릎의 위치를 찾아 허리 기울기를 계산했습니다. 좌판에 2열 3행으로 배치한 압력 센서 6개의 값은 로지스틱 회귀로 분류했습니다. 논문에 기록된 압력 학습 데이터는 참가자 1명의 7가지 자세를 기준으로 수집했습니다.',
      cover: true,
      figures: ['smartChairInterface'],
    },
  },
  "ieum": {
    summary: {
      title: "같은 결재 문서에서 지급 티켓이 중복되지 않도록 설계",
      evidence: "TicketMapper.xml과 상세의 트러블슈팅 · 장비 지급 영상",
      rows: [
        ["담당", "DB 설계와 IT 티켓·자산 지급 및 회수 구현"],
        ["설계 판단", "승인과 티켓 생성을 한 트랜잭션으로 묶고 결재 문서 ID의 기존 고유 제약을 활용했습니다."],
        ["확인 범위", "DB에서 같은 문서의 티켓이 중복 생성되는 것을 막았습니다. 영상에서는 정상 지급 흐름을 볼 수 있습니다."],
      ],
    },
    "topic": "근태·전자결재·IT 지원을 연결하는 사내 그룹웨어",
    "intent": "사내 장비 신청을 예로 들면, 결재가 끝나도 IT 담당자가 처리할 기록이 필요합니다. 신청에서 승인, 지급, 회수까지 각 담당자가 이어받을 수 있도록 만들었습니다.",
    "design": {
      "kind": "시스템 구성도",
      "text": "Spring Security를 거쳐 요청을 받고, 서비스와 MyBatis를 통해 Oracle에 기록합니다. 장비 신청 결재와 지급 티켓은 같은 트랜잭션에서 처리합니다.",
      "figures": [
        "ieumArchitecture"
      ]
    },
    "work": {
      "title": "장비 결재를 지급 티켓으로 연결",
      "text": "최종 승인 시 장비 지급 티켓을 생성하고, 운영 담당자가 티켓에서 자산 지급과 회수를 진행할 수 있도록 연결했습니다.",
      notes: [
        "최종 스키마를 82개 테이블에서 60개로 정리했습니다. 신규 설치용 DDL과 기존 DB 이행·점검 SQL을 작성하고, ERD와 테이블 정의서를 갱신했습니다.",
        "자산 지급·회수에 잠금과 버전 검사를 적용하고, 처리 결과를 티켓과 자산 이력에 남겼습니다.",
        "장애·문의 접수와 첨부, 관리자 검색과 페이지 처리, 지점 관리 백엔드를 맡았습니다.",
      ],
      "figures": [
        "ieumTicket"
      ],
      "code": {
        "file": "TicketMapper.xml",
        "text": "INSERT /*+ IGNORE_ROW_ON_DUPKEY_INDEX(IT_TICKET (EQUIPMENT_DOCUMENT_ID)) */\n  INTO it_ticket (company_id, requester_employee_id, equipment_document_id,\n                  branch_id, ticket_type, title, content)\nVALUES (#{companyId}, #{requesterEmployeeId}, #{approvalDocumentId},\n        #{branchId}, 'TK_EQUIPMENT', '장비 지급 요청', #{purpose})"
      }
    },
    "issue": {
      "title": "동일 결재 문서의 중복 티켓 방지",
      "problem": "같은 장비 결재 요청이 다시 처리되면 지급 티켓이 중복될 수 있었습니다.",
      "cause": "결재의 상태 변경과 티켓 생성은 별도 작업이며, 애플리케이션의 사전 조회만으로는 동시에 들어온 요청의 중복을 막을 수 없습니다.",
      "solution": "최종 승인과 티켓 생성을 한 트랜잭션에 묶고, 결재 문서 ID의 기존 고유 제약을 활용했습니다. 동일 문서는 기존 티켓을 다시 사용하고, 그 외 오류는 승인까지 롤백되도록 뒀습니다.",
      "result": "DB에서 결재 문서당 지급 티켓을 한 건만 허용합니다. 결재 이후의 지급 흐름은 장비 지급 시연에서 확인할 수 있습니다."
    },
    "reflection": {
      "limitation": "시연은 정상 승인과 지급 흐름 위주라 승인 재시도와 롤백까지 한 번에 확인하기 어렵습니다.",
      "next": "동일 문서 재처리와 티켓 생성 실패를 각각 만들어 최종 결재 상태와 티켓 수를 함께 검증하고 싶습니다."
    }
  },
  "mapledew": {
    summary: {
      title: "미니홈피에만 PWA 설치 범위를 적용",
      evidence: "install.js와 상세의 트러블슈팅",
      rows: [
        ["담당", "1인 개발 · 서비스 기획, 화면 설계, 프론트엔드 구현"],
        ["설계 판단", "설치 범위를 /minihome/으로 제한하고 시작 화면을 /minihome/app으로 정했습니다."],
        ["확인 범위", "Chrome에서 새 설치와 기존 설치 흐름을 확인했습니다."],
      ],
    },
    "topic": "개인 기록과 방문자 교류를 위한 미니홈피",
    "team": "1인 개발",
    "intent": "다이어리와 사진을 모아 두고, 방문한 사람이 방명록을 남길 수 있는 공간을 만들고 싶었습니다. 서비스 안내와 개인 공간의 역할을 나누어 화면을 설계했습니다.",
    "design": {
      "kind": "화면 구성",
      "text": "공식 홈페이지는 서비스·상점 탐색, 미니홈피는 기록·꾸미기 중심으로 나눴습니다. 현재 계정·재화·운영 변경과 채팅은 브라우저 예시 데이터로 체험할 수 있습니다.",
      "figures": [
        "mapleOfficial"
      ]
    },
    "work": {
      "title": "미니홈피의 PWA 설치 범위 설정",
      "text": "미니홈피에 들어왔을 때만 앱 설치에 쓰이는 서비스 워커를 등록하고, 설치 후에는 미니홈피 전용 화면으로 진입하도록 구성했습니다.",
      notes: [
        "다이어리·사진첩·방명록을 화면별 주소로 연결하고, 다이어리에 기본·네온·일러스트 스킨을 적용했습니다.",
        "운영자 체험 화면에서 상품·공지·이야기를 등록하거나 상태를 바꿀 수 있게 하고, 변경 내용은 브라우저에 저장했습니다.",
      ],
      "cover": true,
      "code": {
        "file": "install.js",
        "text": "if (isMiniHomePath()) {\n  const path = import.meta.env.DEV ? `${workerFile}?dev=1` : workerFile;\n  await serviceWorker.register(path, { scope: appScope });\n}"
      }
    },
    "issue": {
      "title": "공식 홈페이지와 설치 앱의 범위가 겹치는 문제",
      "problem": "공식 홈페이지를 탐색하는 방문자도 미니홈피 설치 동작의 영향을 받을 수 있었습니다.",
      "cause": "서비스 워커가 루트 범위로 등록되면 공식 홈페이지의 경로까지 관리 범위에 포함됩니다.",
      "solution": "서비스 워커와 매니페스트 범위를 /minihome/로 좁히고 시작 URL을 /minihome/app으로 고정했습니다. 이전에 배포한 워커와 일치하는 루트 등록만 정리합니다.",
      "result": "별도 Chrome 환경에서 새 설치와 기존 설치 흐름을 확인했습니다. 다른 브라우저와 OS의 설치 창은 확인이 남아 있습니다."
    },
    "reflection": {
      "limitation": "현재 기록과 저장 상태는 브라우저 예시 데이터에 의존해 기기 사이에서 공유할 수 없습니다.",
      "next": "Spring Boot와 DB를 연결해 다이어리와 방명록부터 계정 단위로 저장하는 흐름을 만들고 싶습니다."
    }
  },
  "pettopia": {
    summary: {
      title: "홈에서 고른 조건으로 상품 탐색을 이어가기",
      evidence: "HomePage.jsx와 메인 화면 데모",
      rows: [
        ["담당", "팀장 · 전체 디자인, 메인 화면 구현과 팀원 기능 보완"],
        ["설계 판단", "홈에서 동물이나 카테고리를 고르면 이전 검색어를 비우고 선택한 조건을 상품 목록에 전달했습니다."],
        ["확인 범위", "홈에서 선택한 동물·카테고리가 상품 목록의 검색 조건으로 전달됩니다."],
      ],
    },
    "topic": "반려동물 용품 주문과 돌봄 예약을 체험하는 웹 데모",
    "intent": "보호자가 필요한 용품을 고르는 일과 돌봄을 맡길 곳을 찾는 일을 한곳에서 할 수 있도록, 둘러보기부터 주문·예약 기록까지 화면을 구성했습니다.",
    "design": {
      "kind": "화면 구성",
      "text": "상품과 펫시터는 시연용 데이터를 사용합니다. 장바구니와 주문·예약 기록은 브라우저에 저장하며, 결제와 서버 연동은 데모 범위에서 다루지 않았습니다."
    },
    "work": {
      "title": "메인 화면에서 상품 탐색으로 이어지는 흐름",
      "text": "메인 화면의 배너와 추천 영역을 설계하고 구현했습니다. 메인에서 동물이나 카테고리를 고르면 이전 검색어를 지우고, 선택 조건을 상품 목록에 전달하도록 연결했습니다.",
      notes: [
        "펫시터 선택부터 서비스·일정 선택, 모의 예약, 이용 후기까지 이어지는 메뉴와 흐름을 팀과 검토했습니다.",
      ],
      "cover": true,
      "code": {
        "file": "HomePage.jsx",
        "text": "function openShop(petType = 'all', categoryId = 'all') {\n  applySearch('');\n  setAppliedPetType(petType);\n  setAppliedCategoryId(categoryId);\n  navigate('/products');\n}"
      }
    },
    "issue": {
      "title": "저장 실패 시 화면과 기록의 불일치",
      "problem": "저장 공간이 부족할 때 장바구니가 바뀐 것처럼 보여도 새로고침하면 이전 기록이 남을 수 있었습니다.",
      "cause": "화면 변경과 localStorage 저장의 성공 여부를 따로 처리하면 두 상태가 어긋날 수 있습니다.",
      "solution": "localStorage 저장이 성공한 뒤 화면 상태를 바꾸고, 실패하면 기존 기록을 유지하며 실패 메시지를 반환했습니다.",
      "result": "저장 공간 부족을 재현한 저장소 테스트에서 실패가 성공으로 반환되지 않는 것을 확인했습니다.",
      "kind": "팀 트러블슈팅",
      "figures": [
        "pettopiaCart"
      ]
    },
    "reflection": {
      verification: "팀 검증에서 당일 종료 규칙이 장기 돌봄에도 적용되는 문제를 발견했습니다. 맡기는 날과 찾는 날의 이용 시간을 따로 검사하도록 수정한 뒤, 2박 예약은 저장되고 찾는 날이 휴무인 예약은 차단되는 것을 확인했습니다.",
      "limitation": "브라우저에 저장한 예약만으로는 여러 사용자가 고른 시간대를 함께 조정할 수 없습니다.",
      "next": "서버 연동 시 예약 가능 시간을 서버에서 다시 확인하고, 이미 예약된 시간대를 사용자에게 알려 주도록 개선하고 싶습니다."
    },
    "role": "팀장. 전체 UI 디자인과 메인 화면을 구현하고, 팀원들이 만든 화면의 디자인과 기능을 다듬고 보완"
  },
  "pet-amigo": {
    summary: {
      title: "회사소개 지도에서 중심 좌표와 핀을 맞추기",
      evidence: "Company_Introduction.js · 회사소개 발표 자료",
      rows: [
        ["담당", "팀장 · 인트로, 회사소개와 사이드 메뉴"],
        ["설계 판단", "OpenLayers의 fromLonLat()를 지도 중심과 위치 핀에 모두 적용했습니다."],
        ["확인 범위", "발표 자료에서 회사소개 메뉴와 위치 핀을 볼 수 있습니다."],
      ],
    },
    "topic": "반려동물 가맹점·돌봄·용품 안내 사이트",
    "intent": "가맹점과 돌봄 서비스를 알아보는 보호자가 메뉴를 오가며 필요한 정보를 한곳에서 찾도록 구성했습니다.",
    "design": {
      "kind": "화면 구성",
      "text": "인트로 영상으로 사이트를 소개하고, 회사소개 하위 메뉴와 사이드 메뉴로 주요 정보에 접근하도록 구성했습니다."
    },
    "work": {
      "title": "회사소개 페이지에 위치 지도와 진입 경로 구현",
      "text": "인트로에 자동 재생 영상 배경을 적용하고, 회사소개에는 OpenLayers 지도를 넣어 방문 위치를 핀으로 표시했습니다.",
      notes: ["사이드 메뉴에서 회사소개, 가맹점, 펫시터, 용품 상점으로 이동하도록 팀원이 만든 화면을 연결했습니다."],
      "figures": [
        "petCompany"
      ],
      "code": {
        "file": "Company_Introduction.js",
        "text": "const pinLocation = ol.proj.fromLonLat([126.927081, 37.489996]);\n\nconst pinFeature = new ol.Feature({\n  geometry: new ol.geom.Point(pinLocation),\n});\n\npinFeature.setStyle(iconStyle);",
        "url": "https://github.com/jbjsw0716/pet-amigo/blob/1d203af32ca11083d941c4a83058422084de8b76/JAVASCRIPT/Company_Introduction.js"
      }
    },
    "issue": {
      "title": "위치를 배경 지도와 같은 기준으로 표시",
      "kind": "설계 검증",
      "problem": "회사소개 화면에서 지도 중앙과 위치 핀이 같은 장소를 가리켜야 했습니다.",
      "cause": "위치 값은 경도·위도 형식이고, 기본 OSM 지도는 다른 좌표계를 사용합니다.",
      "solution": "지도 중앙과 위치 핀에 모두 fromLonLat()를 적용한 뒤 핀을 벡터 레이어에 추가했습니다.",
      "result": "발표 자료에서 회사소개 메뉴와 지도 위치 표시를 함께 확인할 수 있습니다."
    },
    "reflection": {
      "limitation": "브라우저와 화면 크기를 바꿔 사이드 메뉴와 로그인·회원가입 화면을 충분히 확인하지 못했습니다.",
      "next": "모바일과 여러 브라우저에서 메뉴 열기와 화면 이동, 로그인·회원가입의 입력과 제출을 점검하고, 지도에는 텍스트 주소도 제공하고 싶습니다."
    }
  },
  "amigo": {
    summary: {
      title: "제목이 같은 영화도 구분하는 데이터 모델",
      evidence: "Movie.java · 영화 커뮤니티 ERD",
      rows: [
        ["담당", "팀장 · 영화 DB 설계·관리와 영화 목록·상세"],
        ["설계 판단", "내부 기본키와 수집 영화 코드를 분리하고 영화 코드에 고유 제약을 선언했습니다."],
        ["확인 범위", "코드가 있는 데이터의 중복 판정 기준은 영화 코드입니다."],
      ],
    },
    "topic": "영화 정보 탐색과 리뷰·커뮤니티",
    "intent": "영화를 찾은 뒤 관람 후기를 읽고 의견을 나누는 과정을 한 서비스로 연결하고 싶었습니다.",
    "design": {
      "kind": "ERD",
      "text": "영화, 장르, 국가, 감독을 관계로 연결하고 영화 한 편에 여러 리뷰를 붙일 수 있도록 모델링했습니다.",
      "figures": [
        "amigoModel"
      ]
    },
    "work": {
      "title": "영화 식별자와 상세 정보 관계 설계",
      "text": "영화 목록과 상세 페이지를 구현하고, 두 페이지에서 참조하는 영화 DB를 설계했습니다. 영화 코드를 제목과 별도로 두고 장르와 감독을 영화와 연결했습니다.",
      notes: ["페르소나와 이용 시나리오로 영화 탐색에 필요한 기능을 정리하고, 영화 기본 정보와 장르·제작 국가·감독·부가 정보의 관계를 JPA 엔티티로 매핑했습니다."],
      "code": {
        "file": "Movie.java",
        "text": "@Column(name = \"movie_code\", unique = true)\nprivate String movieCode;   // 영화 코드\n\n@Column(name = \"title\", nullable = false)\nprivate String title;   //제목\n\n@ManyToOne(fetch = FetchType.LAZY)\n@JoinColumn(name = \"genre_id\")\nprivate Genre genreId;  //장르 아이디",
        "url": "https://github.com/jbjsw0716/movie-community-amigo/blob/3e46b66dc985ad9a4549821e8b7ac2bb64e5bc86/src/main/java/com/keduit/board/entity/Movie.java"
      }
    },
    "issue": {
      "title": "같은 영화 정보를 중복 식별할 수 있는 경우",
      "kind": "설계 검증",
      "problem": "제목이 같은 별개의 영화는 구분하면서, 같은 영화 코드가 여러 건으로 쌓이는 것은 막아야 했습니다.",
      "cause": "제목은 고유 식별자로 쓰기 어렵고, 내부 기본키만 있으면 같은 외부 영화 코드에 새 기본키를 부여할 수 있습니다.",
      "solution": "내부 기본키와 별도로 수집 데이터의 영화 코드를 두고, 엔티티에서 고유 제약을 선언했습니다.",
      "result": "모델에서 영화 제목과 외부 식별 코드의 역할이 분리됐습니다. 코드가 있는 데이터의 중복 판정 기준은 영화 코드입니다."
    },
    "reflection": {
      "limitation": "목록을 열 때 전체 작품을 조회하고, 상세 화면에서 쓰는 줄거리까지 목록에 전달했습니다. 개봉일을 문자열로 저장해 날짜 조건을 사용하기도 어려웠습니다.",
      "next": "목록에 필요한 항목만 정해 페이지 단위로 조회하고, 줄거리는 상세 화면을 열 때 불러오도록 개선하고 싶습니다. 개봉일은 수집 단계에서 날짜형으로 변환합니다."
    }
  }
}
