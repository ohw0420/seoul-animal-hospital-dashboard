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
- 카카오 지도 SDK: 허용 도메인 미등록 상태에서 로딩 실패 확인. 앱 소유 팀원에게 공개 도메인 등록 요청 필요. 지도 화면까지 완료됐다고 간주하지 않습니다.
- 공개 저장소 URL 방식으로 연결했으므로 후속 Git push만으로 자동 배포되지 않습니다. Render에서 Manual Deploy → Deploy latest commit으로 반영합니다.
