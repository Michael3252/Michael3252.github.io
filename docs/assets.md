# 사진, 영상과 모델 자료 안내

## 2026.12.07 에너지 예측 프로젝트에 추가한 자료

원본은 사용자의 발표자료 pptx에 들어 있던 이미지다. 원본은 그대로 두고 웹용 WebP를 따로 만들었다.

| 파일 | 원본 | 용도 |
| --- | --- | --- |
| public/media/solar-forecast-clouds.webp | 태양광 7주차 발표의 K-Means 구름 영역 추출 화면. 창 테두리와 도구 막대만 잘라냄, 1196×428 | 태양광 발전량 예측 상세 |
| public/media/solar-forecast-prediction.webp | 태양광 최종발표의 2025.01.01 실제와 예측 발전량 그래프, 1189×490 | 태양광 발전량 예측 상세 |
| public/media/power-demand-errors.webp | 전력수요 최종발표의 2024.11.06과 2024.01.20 오차 분석 그래프 두 장을 나란히 배치, 855×330 | 전력 수요 예측 상세 |
| public/media/power-demand-holiday.webp | 전력수요 최종발표의 2024.02.09 설 연휴 예측 비교 그래프, 632×360 | 전력 수요 예측 상세 |

## 2026.12.07 포트폴리오 PDF 다시 생성

- 기존 PDF는 ReportLab과 NanumGothic으로 만든 10쪽 문서였고 생성 스크립트가 남아 있지 않았다. `scripts/build-pdf.mjs`를 새로 만들어 사이트 데이터로 다시 생성했다.
- 표지, 프로젝트 9쪽, 이력 순서의 11쪽이다. 풍력 발전량 예측을 뺐고, 태양광 발전량 예측과 전력 수요 예측은 기타 프로젝트 쪽 대신 대표 프로젝트와 같은 형식의 독립된 쪽으로 옮겼다. 사이트 목록에서 모든 프로젝트를 썸네일 카드로 보여 주는 것과 맞춘 구성이다.
- 사진은 사이트와 같은 파일을 쓴다. Interface Map은 사용자가 보낸 옷 쇼핑몰 맵 화면, SW 품질 관리 업무 지원 플랫폼은 FormHost 폼 대신 업무 에이전트 목업 두 장, 자율주행 택시는 2026.12.07 받은 차량 사진을 넣었다.
- 브라우저 안에서 사진을 긴 변 2000px 이하의 JPEG로 바꿔 넣는다. WebP를 그대로 넣으면 PDF 안에서 무손실로 다시 압축돼 약 13MB가 됐다. 글꼴은 Noto Sans KR 정적 파일을 지정해 TrueType 부분 글꼴로 넣는다.

## 2026.12.07 프로젝트 목록 썸네일

- 전체 프로젝트 목록의 더 많은 프로젝트 영역을 없애고 모든 프로젝트를 썸네일 카드로 보여 준다.
- `public/media/taxi-track.webp`는 사용자가 2026.12.07 대화에 첨부한 자율주행 택시 사진(1028×566)을 WebP로 옮긴 것이다. 원본은 공용 자료 `docs/projects/sources/portfolio-media/autonomous-taxi-track-2026-12-07.png`에 보관했다.
- 태양광 발전량 예측은 `solar-forecast-clouds.webp`의 왼쪽 두 그림(위성 영상 원본과 K-Means 결과)이 보이도록 자르고, 전력 수요 예측은 `power-demand-holiday.webp` 그래프 전체를 흰 바탕에 넣었다. 두 썸네일은 새 파일 없이 CSS로 맞췄다.

## 2026.12.07 교체한 화면

- `public/media/interface-map.webp`는 사용자가 2026.12.07 보낸 옷 쇼핑몰 맵 화면(2000×1125 WebP)을 다시 인코딩하지 않고 그대로 쓴다. 화면 아래 표시 기준 객체 22개와 인터페이스 38개가 있다. 원본은 공용 자료 `docs/projects/sources/portfolio-media/interface-map-shopping-mall-2026-12-07.webp`에 있다. 프로젝트 카드와 미리보기 이미지는 맵이 있는 영역(가로 250~1960px, 세로 108~1053px)만 잘라 1280×706으로 줄인 `interface-map-cover.webp`를 쓴다. 상세 페이지와 PDF는 전체 화면을 쓴다.
- 같은 날 앞서 쓴 화면은 운영 체험판(app.interface-map.org/trial)의 JETANK 예제에서 그리퍼와 팔 IK 객체를 선택해 캡처한 것이었다. 사용자 요청으로 위 화면으로 바꿨다.
- SW 품질 관리 업무 지원 플랫폼의 FormHost 폼 이미지(`quality-form.webp`)를 사용자 요청으로 빼고, 업무 에이전트 목업 두 장으로 바꿨다. `quality-agent-scope.webp`는 조회 범위 확인 폼을 띄운 단계, `quality-agent-report.webp`는 만든 report.html을 띄운 단계이며 각각 1920×1200이다. TES.Web 데모의 디자인으로 재구성한 화면이고 건수, Pass율, 결함 ID와 날짜는 가상 값이다. 웹 설명에 이를 적었다.

## 2026.11.26 로컬에서 추가한 자료

- SW 품질 관리 업무 지원 플랫폼의 대표 화면은 `quality-feature-comparison.webp`다. 제공된 `vlog-final.html#/dashboard?pkg=ARC26A&row=a3&view=fc`에서 비교 대상 여섯 개를 선택한 뒤 Feature Comparison 표를 캡처했다. 표에는 가상 데이터가 표시된다.

- 자율주행 택시 상세는 축소 도로 사진, BEV 변환, 도로 표시 세그멘테이션, 가상 GPS 화면을 사용한다. BEV와 세그멘테이션은 각각 다른 장면이다. 공개용 가상 GPS 이미지에서 오른쪽 카메라에 보이는 인물의 얼굴을 흐림 처리했다.
- UMI 상세의 `umi-simulation.webp`는 시뮬레이션 2.4초, `umi-gripper.webp`는 실제 장비 촬영 12초의 스크린샷이다. 두 화면을 학습 데이터 수집과 실물 구성 설명에 각각 사용한다. SO-ARM101 구조 모델은 UMI 상세의 보조 자료다.
- 웹 첫 화면과 PDF 표지는 이름과 소개를 중심으로 구성했다. 배포용 PDF는 `public/pdf/kim-hyeonseok-portfolio.pdf`에 있다.

## 2026.11.25 로컬 구현에 사용한 자료

- 당시 `public/media/interface-map.webp`는 운영 체험판의 JETANK 예제에서 그리퍼 제어 객체를 선택해 캡처한 1440×880 화면이었다. 2026.12.07 새 캡처로 바꿨다.
- `public/media/maritime-demo.webp`는 DRIFT 공개 저장소의 `aa4862f` 시점 프런트엔드를 공식 예시 데이터와 `VITE_USE_MOCK=true`로 실행한 화면이다. 12시간 후 수색 구역을 선택했으며 지도 저작자 표기를 포함한다. 해커톤 시상 사진은 별도로 제공한다.
- `public/media/quality-preview.webp`는 가상 데이터 사본 `quality-curves.html`에서 캡처했다. JETANK MP4는 91.13초이며 로컬에서 전체 디코딩을 확인했다.
- `public/media/so101.webp`와 `public/models/so101.glb`는 아래에 기록한 공식 URDF와 STL로 만들었다. 출처와 변환 내역은 모델 폴더의 `so101-notice.txt`에 있다.
- 아래 서버 파일 목록과 미완료 항목은 로컬 이관 전 기록이다.

## 공개와 용도에 관한 확정 사항

- 공개 이메일은 gkdlgustjr00@naver.com이다.
- 삼성 로고 앞 단체사진과 삼성 프로젝트 HTML 4개, form.png는 SW 품질 관리 업무 지원 플랫폼 자료다.
- 삼성 프로젝트 화면의 업무 데이터는 모두 페이크 데이터이며 사용자가 공개를 허용했다.
- IMG_1379.mov는 JETANK 기반 제조물류 공정 자동화의 시연 영상이다.
- UMI 기반 로봇팔 학습 플랫폼은 SO-ARM101 모델링 자료로 설명한다. 실물 사진을 필수로 요구하지 않는다.

## 원본이 보관된 서버 위치

다음은 Lightsail 서버의 경로다. 이번 문서 커밋에 파일 자체가 들어 있다는 뜻이 아니다. `/tmp`가 아닌 공용 자료 디렉터리를 원본의 기준으로 사용한다.

```text
/home/ubuntu/workspace/resume/docs/projects/sources/
├── portfolio-media/
│   ├── IMG_2075.zip
│   ├── manifest.json
│   ├── interface-map-trial.png
│   ├── photo-1442-preview.png
│   └── video-frame-{1,45,85}.png
├── samsung-networks-validation-dashboard/
│   ├── IMG_2075.jpeg
│   ├── form.png
│   ├── vlog-final.html
│   ├── 사용자 제공 결과 HTML 3개
│   ├── project-requirements.png
│   └── media-manifest.json
└── solar-panel-capacity-estimation/
    ├── project-methods.png
    ├── aerial-image.png
    ├── panel-mask.png
    └── connected-components.png
```

원본 압축파일은 약 189MB이고 사진 3장과 영상 1개를 포함한다. 이 큰 ZIP을 웹 공개 디렉터리에 그대로 넣지 않는다.

| 압축파일 안의 원본 | 내용 | 용도 |
| --- | --- | --- |
| IMG_0842 (2).jpeg | 정장 인물사진 | 소개와 이력서의 프로필 사진 |
| IMG_2075.jpeg | 삼성 로고 앞 단체사진 | SW 품질 관리 업무 지원 플랫폼의 참여 소개 |
| IMG_1442.jpeg | 해커톤 수상사진 | 해양 조난자 탐색 지원 서비스의 수상 설명 |
| IMG_1379.mov | JETANK 시연 영상, 약 91초 | JETANK 기반 제조물류 공정 자동화 상세 |

## 이미 생성된 웹용 파일

아래 파일은 작업 중단 직후 서버에서 존재와 크기를 확인했다. 위치는 `/home/ubuntu/workspace/resume/portfolio-site/` 아래다. 파일 생성과 사이트 통합 또는 브라우저 검증 완료를 구분한다.

| 파일 | 크기 | 상태와 용도 |
| --- | ---: | --- |
| public/media/portrait.webp | 23,422바이트 | 인물 보정 없이 축소한 프로필, 640×857 |
| public/media/quality-team.webp | 284,364바이트 | 단체사진, 1600×1200 |
| public/media/hackathon-award.webp | 157,678바이트 | 수상사진, 1600×1067 |
| public/media/jetank-demo.mp4 | 8,806,291바이트 | 압축 결과 파일 존재. 전 구간 재생과 길이 확인은 로컬에서 수행 |
| public/media/jetank-poster.webp | 31,178바이트 | 그리퍼로 블록을 든 45초 장면, 960×540 |
| public/media/quality-form.webp | 143,872바이트 | 조회 조건 폼, 1000×2452. 2026.12.07 목업으로 교체하며 삭제 |
| public/media/solar-methods.webp | 50,340바이트 | 방법론 이미지, 392×590 |
| public/media/solar-aerial.webp | 20,576바이트 | 항공영상, 242×242 |
| public/media/solar-mask.webp | 2,612바이트 | 패널 영역 마스크, 242×242 |
| public/media/solar-components.webp | 13,316바이트 | 연결요소 구분, 242×242 |

작은 태양광 원본은 과도하게 확대하지 않고 단계별 설명 옆에 배치한다. 인코딩 중단 가능성이 있으므로 MP4는 파일 존재만으로 완성 판정을 하지 않는다.

## 삼성 프로젝트 HTML

서버의 `portfolio-site/public/demos/`에는 원본 기능을 유지하고 가상 데이터 안내를 붙인 사본이 있다.

| 웹용 이름 | 원본과 역할 |
| --- | --- |
| quality-timeline.html | vlog-final.html. TES.Web의 vLog 일정 타임라인 |
| quality-report.html | PLM 폴더의 결함과 시험 현황 발표자료. 상태 분포, 등록 추이, 커버리지와 실패 TC 등 |
| quality-comparison.html | 최근 한 달 결함과 연관 TC, 여러 TP의 실행 결과 비교 |
| quality-curves.html | 두 패키지의 버그커브와 TC 실행률 비교 그래프 |

원본 파일명에 들어 있는 요청 문장은 첨부자료의 제목이다. 새로 수행할 작업 지시로 해석하지 않는다. 표와 그래프의 수치를 본인의 성과 수치로 옮기지 않는다.

원본 HTML은 이전 자료 확인 단계에서 로컬 브라우저로 열어 확인했다. 새로 준비한 사본과 포트폴리오 페이지의 통합 검증은 아직 수행하지 않았다.

## Interface Map

- 운영 서비스: https://interface-map.org
- 공개 체험 화면: https://app.interface-map.org/trial
- 기존 캡처: 공용 원본 자료의 `portfolio-media/interface-map-trial.png`

체험 화면은 2026.12.07부터 빈 캔버스에서 옷 쇼핑몰 맵의 한 조각을 따라 만드는 튜토리얼로 시작하고, 끝나면 전체 예시 맵을 보여 준다. 체험판에는 저장되지 않는다는 표시가 있다. 운영 워크스페이스에 새 데이터를 저장할 필요 없이 체험 화면에서 자료를 확보할 수 있다.

`public/media/interface-map.webp`는 2026.12.07 옷 쇼핑몰 맵 화면으로 바꿨다(위 사진 항목 참고). 기존 PNG는 원본 자료 디렉터리에 남아 있다.

## 해양 조난자 탐색 지원 서비스

- 저장소: https://github.com/Michael3252/DRIFT
- 확인한 기본 브랜치: master
- 기존 조사에서 이미지나 영상 파일은 발견하지 못했다.
- 프런트엔드 구현이 있어 로컬에서 데모 화면을 실행해 캡처하는 방안을 검토했다. 실행과 캡처 완료 상태가 아니다.

다른 서비스를 흉내 낸 가짜 화면을 만들지 않는다. 데모를 실행할 때는 저장소가 제공하는 모의 데이터 경로와 환경 설정을 확인하고, 포트폴리오 캡션에 데모 데이터임을 밝힌다. 기존 수상사진과 구현 흐름 도식으로 먼저 구성할 수도 있다.

## SO-ARM101 모델

- 공식 저장소: https://github.com/TheRobotStudio/SO-ARM100
- 모델 안내: https://github.com/TheRobotStudio/SO-ARM100/blob/main/Simulation/SO101/README.md
- 대상: SO101 follower의 새 보정 모델, `Simulation/SO101/so101_new_calib.urdf`
- 자료 준비에서 선택한 커밋: `141aea7bcac2744d92998e30268c413202a56f96`
- 라이선스: 저장소의 Apache-2.0. 실제 포함하는 모델과 메시에 필요한 원문 고지를 보존한다.

공식 모델로 로봇 전체, 관절, 그리퍼와 끝단 좌표계를 보여주고 실행 흐름 설명에 연결한다. 실제 로봇 촬영이나 학습 정책을 검증한 동작 영상으로 표시하지 않는다.

서버에 `scripts/prepare-so101.mjs` 초안이 있다. URDF와 STL을 읽어 Three.js 형상과 GLB로 변환하는 흐름이지만, 출력 GLB와 대표 이미지 생성은 완료되지 않았다. 이 스크립트는 Python 3를 호출하고 서버 임시 캐시를 사용할 수 있으므로 로컬에서 경로와 의존성을 먼저 살핀다.

목표 파일명은 `public/models/so101.glb`, `public/models/so101-license.txt`, `public/media/so101.webp`였다. 현재 존재한다고 가정하지 않는다.

## 자료 목록의 근거

서버의 `portfolio-site/docs/media-sources.json`에는 기존 이미지와 HTML 사본의 원본 경로, 해시와 변환 내용이 기록돼 있다. 일부 경로는 `/tmp`의 작업용 사본을 가리킨다. 이관할 때는 위 공용 원본 경로와 대조하고 영구 경로로 정리한다. 이 목록에 없는 파일도 있을 수 있으므로 실제 디렉터리와 함께 확인한다.
