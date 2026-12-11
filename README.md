# CCNA 200-301 1일차

네트워크 기초를 한 장으로 읽는 교재다. 허브·스위치·라우터가 충돌 도메인과 브로드캐스트 도메인을 어떻게 나누는지, OSI 7계층과 TCP/IP가 어떻게 포개지는지, 데이터가 세그먼트·패킷·프레임·비트로 포장되는 과정을 다룬다.

장비 비교 그림은 직접 눌러 본다. 같은 전송이 허브, 스위치, 라우터에서 어떻게 다르게 끝나는지 나란히 보여 준다. OSI 층과 캡슐화 단계는 눌러 가며 읽고, 마지막에 카드와 12문제로 확인한다.

## 실행

```bash
npm install
npm run dev
```

개발 서버는 `http://127.0.0.1:3457` 에서 연다.

GitHub Pages로 올릴 때는 저장소 이름이 `CCNA_Studayroom`이어야 한다. `main`에 푸시하면 Actions가 정적 사이트를 빌드하고, 페이지 주소는 `https://benjamin5607.github.io/CCNA_Studayroom/` 이다.

```bash
npm run build
npm start
```

읽은 절과 퀴즈 최고 점수는 브라우저 `localStorage`에만 남는다.
