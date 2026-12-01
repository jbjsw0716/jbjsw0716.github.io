export const learningCases = {
  "cine21-db": {
    summary: {
      title: "동률 영화도 담는 장르별 관객 수 1위 조회",
      evidence: "씨네21_검증 쿼리.sql · 영화 DB 물리 모델",
      rows: [
        ["실습 목표", "씨네21 영화·장르·리뷰 데이터를 관계형 모델로 설계"],
        ["적용한 방법", "장르별로 RANK()를 매긴 뒤 순위가 1인 행을 선택했습니다."],
        ["확인 결과", "같은 장르에서 관객 수가 같으면 동률 영화가 모두 결과에 남는 쿼리를 작성했습니다."],
      ],
    },
    "topic": "씨네21 주간 랭킹과 영화 리뷰를 관계형 데이터로 모델링",
    "team": "1인 실습",
    "role": "논리·물리 ERD, 테이블과 제약조건, 데이터 적재 및 검증 쿼리 작성",
    "intent": "영화 한 편에 여러 장르와 출연진이 붙는 데이터를 골라, 관계를 나눈 뒤에도 순위와 평점을 원하는 기준으로 조회할 수 있는지 확인했습니다.",
    "design": {
      "text": "영화와 장르·배우의 다대다 관계는 연결 테이블에 두고, 전문가와 관객 리뷰는 영화 ID로 연결했습니다.",
      "cover": true,
      "kind": "ERD"
    },
    "work": {
      "title": "장르별 누적 관객 수 1위 조회",
      "text": "영화와 장르를 연결한 뷰에서 장르별 그룹을 만들고, 그 안에서 누적 관객 수 순위를 계산했습니다.",
      "code": {
        "file": "씨네21_검증 쿼리.sql",
        "text": "SELECT genre_name AS 장르, movie_title AS 영화, total_audience AS 누적관객수\n  FROM ( SELECT g.genre_id, g.genre_name, g.movie_title, g.total_audience,\n                RANK() OVER (PARTITION BY g.genre_id ORDER BY g.total_audience DESC) AS rn\n           FROM VW_MOVIE_GENRE g )\n WHERE rn = 1\n ORDER BY 누적관객수 DESC;"
      }
    },
    "issue": {
      "title": "장르별 공동 1위가 있는 경우",
      "kind": "설계 검증",
      "problem": "한 장르에서 누적 관객 수가 같은 영화가 1위일 때 두 편 모두 조회되어야 했습니다.",
      "cause": "전체 영화에 순위를 한 번만 매기면 장르별 순위를 구할 수 없고, 행 번호를 매기면 공동 순위가 생기지 않습니다.",
      "solution": "장르 ID로 그룹을 나눠 RANK()를 매긴 후 순위가 1인 행을 골랐습니다.",
      "result": "같은 장르의 동률 영화가 모두 결과에 남는 쿼리를 작성했습니다."
    },
    "reflection": {
      "limitation": "순위가 바뀌는 주간 데이터를 이어서 적재하고 비교하는 과정은 다루지 못했습니다.",
      "next": "랭킹 기준 주차를 별도로 저장하고, 같은 주차 데이터를 다시 넣을 때 중복이 생기는지도 확인하고 싶습니다."
    }
  },
  "oracle-training": {
    summary: {
      title: "같은 과정의 중복 개설을 DB에서 막기",
      evidence: "개설 과정 테이블 DDL · 최종 테스트 자료",
      rows: [
        ["참여", "팀장 · 요구사항 정리와 ERD·DDL 설계"],
        ["적용한 방법", "과정 번호, 강의실 번호, 시작일을 묶어 복합 고유 제약을 뒀습니다."],
        ["확인 결과", "최종 테스트에서 같은 조합의 재등록이 ORA-00001로 거절됐습니다."],
      ],
    },
    "topic": "교육센터 과정 개설, 수강 등록과 출결·성적 관리",
    "team": "5인 팀",
    "role": "팀장으로 요구사항을 정리하고, 팀과 함께 ERD와 DDL을 설계",
    "intent": "과정 개설에서 수료까지 기록이 이어지는 교육센터 업무를 골라, 각 단계에서 지켜야 할 규칙을 DB로 표현했습니다.",
    "design": {
      "text": "과정 정보와 실제 개설 일정을 분리하고, 개설 과정을 기준으로 수강·출결·성적을 연결했습니다.",
      "cover": true,
      "kind": "ERD"
    },
    "work": {
      "title": "중복 개설을 막는 복합 고유 제약",
      "text": "공동으로 설계한 개설 과정 테이블에서 과정, 강의실, 시작일을 중복 판정 기준으로 삼았습니다.",
      "code": {
        "file": "개설 과정 테이블 DDL",
        "text": "CONSTRAINT uqOpenCurriculumSchedule\n    UNIQUE (curriculumNum, classroomNum, curriculumStartDate),"
      },
      "figures": [
        "oracleConstraint"
      ]
    },
    "issue": {
      "title": "같은 개설 일정이 다시 저장되는 문제",
      "problem": "과정·강의실·시작일이 같은 일정을 중복 등록할 수 있었습니다.",
      "cause": "기존 고유 제약에 매번 새로 발급되는 기본키가 포함돼 업무상 같은 일정도 별도 조합으로 인정됐습니다.",
      "solution": "고유 제약에서 기본키를 빼고 과정 번호, 강의실 번호, 시작일만 묶었습니다.",
      "result": "최종 테스트 자료에서 동일 조합의 재등록이 ORA-00001로 거절되는 것을 확인했습니다."
    },
    "reflection": {
      "limitation": "수강 정원 보호는 모든 등록 경로가 같은 개설 과정 행을 잠그는 방식에 의존합니다.",
      "next": "등록·취소 경로를 통일하고, 두 세션이 남은 한 자리에 동시에 등록하는 테스트를 추가하고 싶습니다."
    }
  },
  "java-bowling": {
    summary: {
      title: "10프레임의 보너스 투구 규칙 구현",
      evidence: "Frame.java · 팀 시연 화면",
      rows: [
        ["담당", "BowlingGame.java, Frame.java, Player.java"],
        ["적용한 방법", "마지막 프레임에서만 스트라이크·스페어 뒤에 보너스 투구를 허용했습니다."],
        ["확인 결과", "팀 시연에서 보너스 투구를 포함해 퍼펙트게임 300점이 출력됐습니다."],
      ],
    },
    "topic": "볼링 규칙에 따른 콘솔 점수 기록과 조회",
    "role": "경기·프레임·선수 모델 구현 (BowlingGame.java, Frame.java, Player.java)",
    "intent": "경기, 선수, 프레임을 나눠 보고, 투구 결과에 따라 다음 입력을 받는 조건을 객체로 표현하기 좋은 주제였습니다.",
    "design": {
      "text": "경기·선수·프레임 모델을 두고, 콘솔 메뉴에서 투구를 입력하고 저장된 기록을 조회하도록 구성했습니다.",
      "cover": true,
      "kind": "화면 설계"
    },
    "work": {
      "title": "경기 점수 계산과 10프레임 판정",
      "text": "BowlingGame에서 앞뒤 투구를 읽어 프레임 점수를 갱신하고, Frame에서 스트라이크·스페어와 마지막 프레임의 보너스 투구를 판정했습니다. Player에는 선수 이름과 총점을 두었습니다.",
      "code": {
        "file": "Frame.java",
        "text": "public boolean canHaveBonusRoll() {\n    if (frameNumber != 10)\n        return false;\n\n    return isStrike() || isSpare();\n}"
      },
      "figures": [
        "bowlingResult"
      ]
    },
    "issue": {
      "title": "마지막 프레임이 첫 투구로 끝나는 경우",
      "kind": "설계 검증",
      "problem": "10프레임의 스트라이크·스페어는 보너스 투구까지 받은 뒤 종료해야 합니다.",
      "cause": "앞선 프레임과 동일한 종료 조건을 적용하면 마지막 프레임의 보너스 점수가 빠집니다.",
      "solution": "프레임 번호를 먼저 확인한 뒤, 10프레임에서만 스트라이크 또는 스페어에 보너스 투구를 허용했습니다.",
      "result": "팀 시연 자료에서 보너스 투구 입력과 퍼펙트게임 점수 출력을 확인할 수 있습니다."
    },
    "reflection": {
      "limitation": "콘솔 시연으로 점수를 확인하면 프레임 규칙을 수정할 때 같은 투구를 일일이 다시 입력해야 합니다.",
      "next": "오픈 프레임, 10프레임 스페어, 퍼펙트게임을 고정 입력과 예상 점수로 테스트하고 싶습니다."
    }
  },
  "todo": {
    summary: {
      title: "같은 제목의 할 일도 한 건씩 수정",
      evidence: "TodoMapper.xml · Todo List 실습 자료",
      rows: [
        ["실습 목표", "제목이 같은 할 일이 있어도 선택한 항목만 수정"],
        ["적용한 방법", "한 건을 조회하고 수정할 때 할 일 번호인 tno를 조건으로 사용했습니다."],
        ["확인 범위", "제목이 같아도 수정 조건에는 선택한 번호만 들어갑니다."],
      ],
    },
    "topic": "할 일과 마감일, 완료 상태를 관리하는 웹 게시판",
    "team": "1인 실습",
    "role": "할 일 목록·등록·조회·수정·삭제, Oracle 연동",
    "intent": "할 일 등록부터 완료 상태 수정까지 한 흐름에서 Spring의 요청 처리와 DB 변경을 따라가 보기 위해 만들었습니다.",
    "work": {
      "title": "할 일 번호로 수정 대상을 지정",
      "text": "제목이나 작성자가 같아도 화면에서 선택한 한 건만 수정하도록 MyBatis 매퍼의 조건에 할 일 번호를 넣었습니다.",
      "code": {
        "file": "TodoMapper.xml",
        "text": "update t_todo set title=#{title}, writer=#{writer}, dueDate=#{dueDate}, finished=#{finished}\nwhere tno=#{tno}",
        "url": "https://github.com/jbjsw0716/Todo-List/blob/475fa0658a7167d721616d1ff8db27aa65b84bc7/src/main/resources/com/keduit/mapper/TodoMapper.xml"
      }
    },
    "issue": {
      "title": "제목이 같은 할 일을 수정하는 경우",
      "kind": "설계 검증",
      "problem": "같은 제목의 할 일이 여럿 있어도 선택한 한 건의 완료 상태만 바뀌어야 합니다.",
      "cause": "제목은 사용자가 바꿀 수 있고, 여러 행에 같은 값이 들어갈 수 있습니다.",
      "solution": "단건 조회와 수정 조건에 할 일 번호인 tno를 사용했습니다.",
      "result": "동일한 제목의 다른 할 일은 수정 조건에 포함되지 않습니다."
    },
    "reflection": {
      "limitation": "이미 삭제된 할 일을 수정하려 할 때 결과를 알려 주는 흐름까지는 다루지 못했습니다.",
      "next": "수정된 행 수가 0이면 다시 목록을 확인하도록 안내하고, 같은 제목을 쓰는 할 일로 단건 수정도 검증하고 싶습니다."
    },
    "design": {
      "kind": "프로그램 구조",
      "text": "웹 요청을 받는 Controller와 할 일의 데이터 접근을 담당하는 MyBatis 매퍼를 나누었습니다.",
      "cover": true
    }
  },
  "employee-board": {
    summary: {
      title: "요청 종류에 따라 사원 관리 기능을 분리",
      evidence: "EmployeeServlet.java · 사원 관리 실습 자료",
      rows: [
        ["실습 목표", "MVC2 구조로 사원 정보의 등록·수정·삭제 처리"],
        ["적용한 방법", "ActionFactory에서 요청에 맞는 Action을 선택하고 Servlet이 실행하도록 나눴습니다."],
        ["확인 범위", "등록·수정·삭제 처리를 각 Action에서 확인할 수 있습니다."],
      ],
    },
    "topic": "MVC2 구조를 적용한 사원 정보 관리",
    "team": "1인 실습",
    "role": "사원 정보 CRUD, Servlet 요청 분기, DAO와 JSP 화면 연결",
    "intent": "웹 요청, 데이터 접근, 화면 출력의 역할을 실제로 나눠 보기 위해 사원 정보 관리 기능을 만들었습니다.",
    "design": {
      "text": "Servlet이 요청을 받아 Action에 맡기고, Action은 DAO를 통해 데이터를 읽어 JSP에 전달합니다.",
      "cover": true,
      "kind": "시스템 구성도"
    },
    "work": {
      "title": "요청 종류에 따라 Action 선택",
      "text": "공통 Servlet에서 요청의 command를 읽은 뒤, ActionFactory가 반환한 Action을 실행하도록 연결했습니다.",
      "code": {
        "file": "EmployeeServlet.java",
        "text": "ActionFactory af = ActionFactory.getInstance();\nAction action = af.getAction(command);\n\n// 중간 주석 생략\nif (action != null) {\n    action.execute(request, response);\n}",
        "url": "https://github.com/jbjsw0716/MVC2-Employee/blob/4a8f711eb398d31877eda54352a3efc22a681e21/src/main/java/com/keduit/controller/EmployeeServlet.java"
      }
    },
    "issue": {
      "title": "등록·수정 등 요청마다 처리 코드가 늘어나는 경우",
      "kind": "설계 검증",
      "problem": "한 진입점으로 들어온 요청을 목록, 등록, 수정, 삭제 기능에 각각 전달해야 합니다.",
      "cause": "Servlet에 처리 로직까지 모으면 요청 분기와 각 기능의 변경이 한 클래스에 겹칩니다.",
      "solution": "ActionFactory가 command에 맞는 Action을 고르고, Servlet은 선택한 Action을 실행하도록 나눴습니다.",
      "result": "등록·수정·삭제의 실제 처리를 각 Action에서 확인하고 수정할 수 있습니다."
    },
    "reflection": {
      "limitation": "등록되지 않은 command에 대한 오류 응답을 이 분기에서 명시하지 않았습니다.",
      "next": "잘못된 command의 응답 코드를 정하고, 기존 요청과 나란히 검증하고 싶습니다."
    }
  },
  "movie-detail": {
    summary: {
      title: "영화 조회 결과의 열 수에 맞춰 출력",
      evidence: "MovieTable.java · 영화 상세 정보 실습 자료",
      rows: [
        ["실습 목표", "영화 공공데이터를 DB에 저장하고 콘솔에서 조회"],
        ["적용한 방법", "ResultSetMetaData에서 실제 열 개수를 읽어 반복 범위를 정했습니다."],
        ["확인 범위", "코드에서 조회 결과에 들어 있는 열을 모두 출력합니다."],
      ],
    },
    "topic": "영화 공공데이터를 저장하고 콘솔에서 조회",
    "team": "1인 실습",
    "role": "JSON 처리, MySQL 데이터 모델링과 JDBC 조회·출력",
    "intent": "영화 데이터처럼 연결된 항목이 여럿인 자료를 DB에 넣고, 직접 작성한 SQL의 결과가 Java에서 어떻게 읽히는지 확인하기 위해 만들었습니다.",
    "design": {
      "text": "영화와 상세 정보를 담은 테이블의 관계를 먼저 그리고, JDBC 조회에서는 필요한 정보를 묶어 받았습니다.",
      "cover": true,
      "kind": "ERD"
    },
    "work": {
      "title": "조회 결과의 열 개수에 맞춰 콘솔 출력",
      "text": "JDBC가 돌려준 결과에서 열 개수를 읽어 한 행씩 출력했습니다.",
      "code": {
        "file": "MovieTable.java",
        "text": "ResultSetMetaData rsMetaData = rs.getMetaData();\nint columnCount = rsMetaData.getColumnCount();\nwhile (rs.next()) {\n    for (int i = 1; i <= columnCount; i++) {\n        System.out.print(\"\\t\" + rs.getObject(i));\n    }\n    System.out.println();\n}"
      }
    },
    "issue": {
      "title": "조회 쿼리의 열 개수가 바뀌는 경우",
      "kind": "설계 검증",
      "problem": "상세 조회에 출력할 항목을 추가하거나 빼도 출력 코드가 해당 결과를 읽어야 합니다.",
      "cause": "출력 코드에 고정된 열 번호를 쓰면 조회 항목을 바꿀 때 출력 루프도 함께 수정해야 합니다.",
      "solution": "ResultSetMetaData에서 열 개수를 읽고 그 범위 안에서 각 열의 값을 출력했습니다.",
      "result": "같은 루프로 조회 결과의 실제 열 수만큼 출력합니다."
    },
    "reflection": {
      "limitation": "조회 로직과 콘솔 출력이 한 메서드에 있어 결과 값만 독립적으로 확인하기 어렵습니다.",
      "next": "조회 결과를 모델로 반환하고 출력은 별도로 두어, 결과가 없을 때의 동작부터 테스트하고 싶습니다."
    }
  }
}
