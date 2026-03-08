# Check Mate - GitHub 이슈 TODO

아래 항목들을 GitHub Issues로 등록해 두면 좋습니다.  
**Repository → Issues → New issue** 에서 제목/내용 복사해 사용하세요.

---

## 1. [Backend] BE API 연동

**Title:** `[BE] FE와 API 연동`

**Body:**
```markdown
## 개요
- Check Mate FE에서 사용할 REST API 스펙 정리 및 연동

## 할 일
- [ ] 인증 API (로그인/회원가입/토큰 갱신) 스펙 확정
- [ ] 체크리스트 CRUD API
- [ ] 일정 CRUD API
- [ ] 루틴 CRUD API
- [ ] FE authStore/checklistStore/scheduleStore/routineStore 에 API 호출 적용
- [ ] 에러 핸들링 및 로딩 상태 처리
```

---

## 2. [Infra] Dev 서버 세팅

**Title:** `[Infra] 개발(Dev) 서버 환경 세팅`

**Body:**
```markdown
## 개요
- FE/BE 개발용 공통 dev 서버 또는 배포 환경 구성

## 할 일
- [ ] Dev용 API 서버 URL 확정 및 배포 (또는 로컬 터널)
- [ ] FE .env.development 에 실제 dev API URL 반영
- [ ] CORS 설정 (BE)
- [ ] 필요 시 CI/CD 파이프라인 (빌드/테스트)
```

---

## 3. [FE] 인증 실제 API 연동

**Title:** `[FE] 로그인/회원가입 실제 API 연동`

**Body:**
```markdown
## 개요
- authStore mock 제거 후 백엔드 인증 API 연동

## 할 일
- [ ] 로그인 API 호출 (토큰 저장)
- [ ] 회원가입 API 호출
- [ ] 로그아웃 시 토큰 제거
- [ ] API 요청 시 Authorization 헤더 첨부
- [ ] 토큰 만료 시 재로그인 유도
```

---

## 4. [FE] 체크리스트 API 연동

**Title:** `[FE] 체크리스트 API 연동`

**Body:**
```markdown
## 개요
- checklistStore를 백엔드 API와 연동하여 데이터 영속화

## 할 일
- [ ] 체크리스트 목록 조회 API 연동
- [ ] 항목 추가/수정/삭제/토글 API 연동
- [ ] 오프라인 대비 로컬 캐시 전략 검토 (선택)
```

---

## 5. [FE] 일정 API 연동

**Title:** `[FE] 일정 API 연동`

**Body:**
```markdown
## 개요
- scheduleStore API 연동 및 일정 추가/수정 UI 구현

## 할 일
- [ ] 일정 목록 조회 API 연동
- [ ] 일정 추가/수정/삭제 API 연동
- [ ] 일정 추가/수정 모달 또는 화면 구현
```

---

## 6. [FE] 루틴 API 연동

**Title:** `[FE] 루틴 API 연동`

**Body:**
```markdown
## 개요
- routineStore API 연동 및 루틴 추가/수정 UI 구현

## 할 일
- [ ] 루틴 목록 조회 API 연동
- [ ] 루틴 추가/수정/삭제 API 연동
- [ ] 루틴 항목 추가/삭제 API 연동
- [ ] 루틴을 오늘 체크리스트로 불러오기 기능
```

---

## 7. [FE] 통계 화면 구현

**Title:** `[FE] 통계 화면 실제 데이터 연동`

**Body:**
```markdown
## 개요
- 완료율, 연속 달성일 등 통계 API 연동 및 UI 완성

## 할 일
- [ ] 통계용 API 스펙 확정 (또는 기존 데이터 집계)
- [ ] 이번 주/이번 달 완료율 표시
- [ ] 연속 달성일 표시
- [ ] 차트 또는 시각화 (선택)
```

---

## 8. [기타] 프로덕션 배포

**Title:** `[Ops] 프로덕션 배포 환경 구성`

**Body:**
```markdown
## 개요
- 앱/웹 프로덕션 배포 및 환경변수 관리

## 할 일
- [ ] FE 프로덕션 빌드 (expo export / EAS Build 등)
- [ ] BE 프로덕션 배포
- [ ] .env.production 값 관리 (시크릿)
- [ ] 도메인/HTTPS 설정
```

---

*이 문서는 이슈 등록용 템플릿입니다. 이슈 생성 후 필요에 따라 수정해 사용하세요.*
