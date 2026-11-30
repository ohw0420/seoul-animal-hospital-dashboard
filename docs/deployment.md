# Render 배포

Python 클래스와 실제 CSV를 그대로 실행하는 Web Service입니다.

1. Render에 로그인하고 New → Web Service에서 이 GitHub 저장소를 연결합니다.
2. 브랜치는 integration/final-dashboard, 런타임은 Python 3을 선택합니다.
3. Build Command는 `pip install -r requirements.txt`, Start Command는 `python -u map_preview.py`입니다.
4. Free 인스턴스를 선택하고 환경변수 PYTHON_VERSION을 3.11.11로 설정합니다.
5. KAKAO_JAVASCRIPT_KEY를 환경변수에 직접 입력합니다. 실제 값을 GitHub에 올리지 않습니다. 필요하면 주소 검색용 KAKAO_API_KEY도 별도로 설정합니다.
6. Health Check Path는 /health입니다. Render의 PORT를 읽고 0.0.0.0으로 서버를 실행합니다. 로컬에서는 기존 localhost:8000 설정을 유지합니다.
7. 배포된 https://이름.onrender.com 주소를 카카오 앱의 JavaScript SDK 허용 도메인에 추가합니다. 이 단계가 끝나야 지도 API가 표시됩니다.
8. 공개 주소에서 전체 지도·구 선택·마커·주소 검색·반경 변경을 확인합니다. 실제 공개 주소를 README와 제출 문서에 기록합니다.

render.yaml을 이용한 Blueprint 설정도 제공합니다. 환경변수의 실제 키는 계정 소유자가 입력합니다. 외부 방문자는 계정 없이 접속할 수 있는 공개 주소를 제출합니다.

무료 서비스는 비활성 상태에서 중지될 수 있으므로 발표 전에 접속해 초기 구동을 기다립니다. 주소 API는 외부 서비스 상태에 영향을 받습니다.


## 현재 배포 기록 (2026-11-30)

- 공개 URL: https://seoul-animal-hospital-team11.onrender.com
- Render 서비스: seoul-animal-hospital-team11 / Free / Singapore
- 배포 커밋: 567296a (Python 서버 배포 설정)
- /health: HTTP 200, status ok
- /api/district?name=마포구: HTTP 200, 병원 51개·자치구 25개
- 공개 시연 주소 서울특별시 중구 세종대로 110, 2km 주변 검색: HTTP 200, 병원 14개·사용자 좌표·반경 응답
- 최초 배포에서는 카카오 SDK 도메인 오류가 있었으나, 최종 점검에서는 공개 사이트의 지도·집계 원·구 선택·병원 이름·팝업·주소 검색이 정상 표시됨을 확인했습니다.
- 공개 저장소 URL 방식으로 연결했으므로 후속 Git push만으로 자동 배포되지 않습니다. Render에서 Manual Deploy → Deploy latest commit으로 반영합니다.


## 최종 점검 및 팝업 수정

PR #4의 c239b69를 Render에 재배포했습니다. 상세정보 창의 zIndex를 10으로 지정해 이름 오버레이(zIndex 3)가 상세정보를 덮는 문제를 수정했습니다. 공개 사이트에서 이름 클릭(와우 동물병원)과 마커 클릭(우리동생 동물병원) 모두 다른 이름보다 앞에 팝업이 표시됨을 확인했습니다.

병합 전 기준 main 65750e7과 최종 코드 비교: 삭제 파일 0개, 팀원 핵심 클래스 5개와 원본 CSV 변경 없음, 실제 .env·가상환경·pyc 추적 없음. 두 예제/검사 파일의 import만 현재 모듈 위치에 맞췄습니다. Python 17개와 지도 SDK 회귀 검사 통과. 공개 시연 주소 2km 검색에서 병원 14개와 사용자 위치·반경이 표시되고 효자동물병원의 휴업·전화번호 누락 안내와 사용자 위치 초기화를 확인했습니다.

모든 브라우저·모든 화면 크기·모든 외부 API 장애 상황을 전수 검증한 것은 아닙니다. 외부 주소 API 응답과 무료 호스팅의 초기 구동 지연은 운영 시 영향을 줄 수 있습니다.


## 배포 환경의 주소 검색 수정

외부 주소 API에서 JSON이 아닌 응답이 와서 주소가 없다는 400 오류로 안내되던 문제를 재현했습니다. 웹에서는 카카오 services 라이브러리의 Geocoder.addressSearch()를 사용하고 주소 결과가 없으면 Places.keywordSearch()로 장소명을 찾도록 수정했습니다. 조회한 서울 좌표를 서버로 보내 UserLocation에서 검증하고 기존 거리·반경 계산을 호출합니다. 서버 외부 지오코딩이 실패해도 브라우저 좌표 경로는 동작하도록 분리했습니다. Controller.search_nearby_location()을 추가하고 기존 search_nearby()는 이 메서드를 재사용합니다. LocationService의 좌표 변환·거리 계산 코드는 변경하지 않았습니다.

Python 19개, 지도 SDK 검사, 주소/장소 검색 SDK 대역 검사를 통과했습니다. 주소 없음·서울 외 결과·SDK 실패·시간 초과·잘못된 좌표를 검사했습니다.
