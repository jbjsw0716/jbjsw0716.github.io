# 정상욱의 개발 포트폴리오

Java 백엔드·풀스택·솔루션 개발 및 운영 직무를 위한 한국어 포트폴리오입니다. React, Vite, JSX, CSS로 구성하며, GitHub Pages에서 정적 사이트로 동작합니다.

## 로컬 실행

Node.js 24 환경을 사용합니다.

```sh
npm ci
npm run dev
```

Windows에서 의존성을 다시 설치할 때는 개발·미리보기 서버를 `Ctrl+C`로 종료한 후 `npm ci`를 실행합니다. 실행 중인 Vite가 Rolldown 파일을 사용하고 있으면 `EPERM` 오류가 발생할 수 있습니다.

```sh
npm run build
npm run preview
```

`dev`는 개발 서버를 실행하고, `preview`는 `dist/`의 프로덕션 빌드를 미리 보여줍니다. 터미널에 표시되는 주소를 브라우저에서 여세요. 메뉴별 주소는 `/#/`, `/#/about`, `/#/skills`, `/#/learning`, `/#/projects`입니다. 상세 주소는 `/#/projects/<id>`와 `/#/learning/<id>`입니다. 각 주소를 열면 목록 위에 상세 모달이 표시됩니다.

## 파일 구성

| 경로 | 내용 |
| --- | --- |
| `src/pages/` | 홈, 소개, 기술 스택, 학습, 프로젝트 목록과 상세 화면 |
| `src/components/` | 헤더, 푸터, 아이콘 |
| `src/data/profile.js` | 자기소개, 사진, 연락처, 이력서 요약 |
| `src/data/projects.js` | 프로젝트 카드와 기본 정보 |
| `src/data/learningCases.js`, `src/data/projectCases.js` | 학습·프로젝트 상세 사례 |
| `src/data/learning.js` | 학습 실습 목록과 저장소 링크 |
| `src/data/skills.js` | 기술 카드 |
| `src/styles/site.css` | 색상 변수, 레이아웃, 반응형 스타일 |
| `src/assets/images/` | WebP 프로필·장식·프로젝트 이미지 |

## 콘텐츠 수정

- **증명사진** — 세로형 WebP를 `src/assets/images/`에 추가하고 `profile.js`의 사진 import와 대체 텍스트를 수정합니다. 현재는 하늘색 배경의 증명사진을 WebP로 표시합니다.
- **프로젝트** — `projects.js` 배열에 중복 없는 `id`, 제목, 유형, 한 줄 소개, 기술 태그를 추가합니다. `image`는 이미지 import, 대체 텍스트, 선택 캡션을 받습니다. 프로젝트는 배열 순서대로 표시합니다. 학습과 프로젝트의 상세 사례는 `learningCases.js` 또는 `projectCases.js`에 같은 `id`로 추가합니다. 기획 의도, 관련 설계, 담당 기능과 근거, 문제·원인·해결·결과, 회고를 담습니다. 화면과 설계도는 `entryFigures.js`에서 연결합니다.
- **저장소·시연·서비스** — 프로젝트의 `links` 배열에 `label`, `url`, 선택 `icon`을 추가합니다. 공개 저장소는 \`github\`, 시연 영상은 \`play\` 아이콘으로 지정합니다. 펫토피아의 체험 사이트는 상세 화면에서 열 수 있습니다.
- **기술 스택** — `skills.js`의 홈 미리보기와 `skillGroups`의 페이지용 그룹에서 기술 항목을 관리합니다.
- **학습** — `learning.js`의 배열 순서대로 실습을 표시합니다. 기관, 설명, 기술과 공개 저장소 URL을 추가할 수 있습니다.
- **연락처와 소개** — 공개 연락처는 `profile.js`에서 관리합니다. 같은 파일의 경력, 학력·교육, 자격, 수상 목록을 수정하면 소개 페이지에 반영합니다.

Hero 장식과 영화 커뮤니티 AMIGO의 영화관 이미지는 ImageGen으로 제작했습니다. 이음에는 저장소의 그룹웨어 화면, 펫토피아에는 배포 화면 캡처, 반려동물 AMIGO에는 노션의 발표 자료 이미지를 사용했습니다. 글꼴과 이미지는 빌드에서 로컬 정적 파일로 제공됩니다. [서드파티 라이선스](public/third-party-licenses.txt)

## GitHub Pages 배포

이력서에 사용할 공개 주소는 [정상욱의 개발 포트폴리오](https://jbjsw0716.github.io/)입니다.

1. 로컬에서 `npm run dev`로 수정 사항을 확인하고 `npm run build`로 빌드를 검증합니다.
2. 공개할 변경을 `main` 브랜치에 커밋하고 GitHub에 푸시합니다.
3. GitHub의 **Actions → Deploy portfolio to GitHub Pages → Run workflow**에서 `main`을 선택해 배포합니다.
4. 실행이 성공하면 공개 주소에서 홈과 프로젝트 상세 화면을 확인합니다.

저장소의 **Settings → Pages → Source**는 **GitHub Actions**를 사용합니다. 워크플로는 Node.js 24에서 빌드한 `dist/` 디렉터리를 배포합니다. 해시 라우팅을 사용하므로 상세 주소를 새로고침해도 같은 화면을 열 수 있습니다.

학습 썸네일은 원본 ERD, Java 메뉴 구조도와 노션의 발표 자료를 사용했습니다. 메이플듀 이미지는 현재 프론트엔드 빌드의 화면입니다. Spring Boot 아이콘은 Simple Icons(CC0), GitHub Desktop 아이콘은 공식 GitHub Desktop 저장소의 제품 아이콘입니다.
