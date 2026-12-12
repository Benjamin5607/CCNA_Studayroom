# CCNA 200-301

1일차는 네트워크의 뼈대다. 허브·스위치·라우터가 충돌 도메인과 브로드캐스트 도메인을 어떻게 나누는지, OSI 7계층과 TCP/IP가 어떻게 포개지는지, 데이터가 세그먼트·패킷·프레임·비트로 포장되는 과정을 다룬다. 주소는 `/`다.

2일차는 이더넷 프레임과 MAC, ARP, 스위치의 다섯 동작, UTP·광케이블·PoE, 인터페이스 점검 명령이다. 주소는 `/day/2/`다.

1일차 장비 비교, OSI, 캡슐화는 눌러 보며 읽고 카드와 12문제로 닫는다. 2일차는 프레임 칸, ARP 단계, 스위치 다섯 동작, 케이블 종류, 인터페이스 오류를 같은 방식으로 눌러 본다.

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
