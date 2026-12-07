---
layout: post
title: "Anthropic 브리핑 12/7 — 다음 모델 학습 미루고 '속도 제한' 입법 제안"
date: 2026-12-07 00:00:00 +0900
kind: daily
topics: [tech, anthropic]
tags: [Anthropic, 다리오 아모데이, AI 규제, AWS AI Factories, 동해 AI 데이터센터, 인도, Claude 프로젝트, Claude Code]
---
## 오늘의 한 줄
- Anthropic이 차세대 모델 사전학습을 최소 6주 늦추고 AI 개발 속도를 늦추는 법을 만들자고 제안했습니다.
- AWS가 고객 데이터센터 안에서 Claude를 돌리는 방식을 처음 내놨고 국내에서는 동해 AI 데이터센터 입주 협상 보도가 나왔습니다.
- 제품 쪽에서는 Team·Enterprise용 새 프로젝트 베타, Apple Watch 앱, Claude Design·Science 통합이 이어졌습니다.

## 뉴스
- **다음 모델 사전학습 6주 이상 연기… 아모데이 "개발 속도 늦추는 법 필요"**: 다리오 아모데이 CEO가 차세대 모델의 사전학습 시작을 11월에서 1월로, 최소 6주 늦춘다고 밝혔습니다. 모델 보안과 정렬 수준을 끌어올리기 위한 결정이며 특정 사고 때문은 아니라고 했습니다. 함께 AI가 다음 세대 AI 개발에 쓰이기 전 60~90일을 기다리게 하는 법을 제안했습니다. — [TechCrunch](https://techcrunch.com/2026/11/30/anthropic-delays-its-next-ai-model-as-amodei-calls-for-laws-to-slow-the-frontier/) · 2026-11-30
  - Insight: 선두권 AI 기업이 스스로 개발 일정을 늦춘다고 공개하고 구체적인 대기 기간까지 제시해 규제 논의에서 참고할 기준점이 하나 생겼습니다.
  - 상세: 회사는 성능 경쟁을 맡던 기술 인력 100명 이상을 정렬과 보안 업무로 옮긴다고 했습니다. 소규모 내부 연구개발은 계속합니다. 회사 안에서는 새 모델을 학습한 뒤 14일을 기다렸다가 차세대 연구에 쓰는 방식을 시험합니다. 입법 제안에는 일정 능력 기준에 이른 모델의 학습·배포 제한, 정부나 제3자의 의무 시험, 직원 수준의 접근권을 가진 평가자 배치가 들어 있습니다. 비판도 나왔습니다. 시민단체 CivAI는 14일과 60~90일 모두 너무 짧다고 했습니다. LawAI는 회사가 그동안 해 온 로비와 이번 주장이 맞지 않는다고 지적했습니다. 평가기관 METR은 Anthropic 모델의 성능 향상 속도가 1년 사이 거의 두 배가 됐다고 보고한 바 있습니다. The Verge도 같은 날 같은 내용을 전했습니다. 원문: 「Anthropic delays its next AI model as Amodei calls for laws to slow the frontier」

- **AWS, 고객 데이터센터 안에서 Claude 처음 제공**: AWS와 Anthropic이 연례 행사 re:Invent에서 기업 고객이 자기 데이터센터 안에서 Claude를 쓸 수 있게 한다고 발표했습니다. AWS가 고객 설비 안에 전용 시설을 짓고 운영하는 'AI Factories'를 통해서입니다. Claude가 고객 설비 안에 놓이는 것은 처음입니다. 요금과 제공 시점은 공개되지 않았습니다. — [TechCrunch](https://techcrunch.com/2026/12/02/aws-is-making-anthropic-claude-available-on-premises-for-the-first-time/) · 2026-12-02 / [Claude](https://claude.com/resources/articles/run-claude-on-premises-via-AWS-AI-factories) · 2026-12-02
  - Insight: 데이터를 밖으로 보낼 수 없어 폐쇄형 모델을 쓰기 어려웠던 금융·의료·공공 분야에 Claude가 들어갈 경로가 생겼습니다.
  - 상세: 고객은 전력과 공간만 대고 칩·네트워크·스토리지는 AWS가 설치하고 관리합니다. 아마존은 새 하드웨어 '니트로 v7'이 프롬프트와 출력, 파일을 모델 제공사도 AWS도 볼 수 없게 격리한다고 설명했습니다. 이 격리 기능을 Anthropic이 처음으로 온프레미스 제공을 허락한 이유 중 하나로 들었습니다. 다만 보안 성능은 아마존 쪽 설명입니다. Anthropic 공식 안내에 따르면 입력과 출력이 고객 사내에 머물고, 승인된 지역에서 Anthropic 계정팀을 통해 신청합니다. 같은 행사에서 오래 도는 에이전트를 만들고 운영하는 'Claude Managed Agents'도 Amazon Bedrock에 공개 프리뷰로 나왔습니다. Managed Agents 자체에는 추가 요금이 없고 기존 Bedrock 모델 요금과 AWS 자원 요금만 냅니다. 원문: 「AWS is making Anthropic Claude available on-premises for the first time」

- **동해 GS AI 데이터센터, Anthropic 입주 협상 보도**: GS그룹이 강원 동해시에 짓는 AI 데이터센터의 핵심 임차인으로 Anthropic이 떠올랐다고 한국경제가 11월 30일 보도했습니다. 투자은행 업계를 인용한 보도로, 두 회사가 입주 조건을 협의하고 있고 계약 체결 직전 단계까지 진전됐다는 내용입니다. 데이터센터는 11월 28일 착공했고 1단계 규모는 1.2GW입니다. 계약은 아직이고 Anthropic의 공식 발표도 없습니다. — [한국경제](https://www.hankyung.com/article/2026113099451) · 2026-11-30
  - Insight: 한국에 거점이 없던 Anthropic이 국내에 컴퓨팅 설비를 둘 가능성이 처음 구체적인 이름과 장소로 보도됐습니다.
  - 상세: 한국경제가 투자은행 업계 관계자를 인용해 단독으로 전한 소식입니다. 사업 구조는 외부 투자자를 유치해 지분을 나눠 갖는 방식으로, SK그룹의 울산 AI 데이터센터와 비슷하다고 기사는 설명합니다. GS그룹은 Anthropic 말고도 컴퓨팅 자원이 많이 필요한 글로벌 빅테크를 임차인으로 더 들일 계획입니다. 이들과 합작법인을 세워 임대·운영 법인의 지분을 나누는 투자 유치도 추진하고 있습니다. 임차 기업 유치와 사업성 검토를 맡을 자문사로는 글로벌 투자은행과 국내 회계법인을 골랐습니다. 착공식은 11월 28일 동해시 북평제2일반산업단지에서 열렸습니다. 1단계에는 15조원을 들여 2029년까지 마무리할 계획이고, 같은 규모의 2단계까지 끝나면 2.4GW가 됩니다. 보도는 업계 전언에 근거한 것이어서 계약 여부와 시점은 회사 발표를 기다려야 합니다. 원문: 「앤트로픽, GS 15조 AI데이터센터 쓴다」

- **인도에 첫 응용 AI 랩 설립… 2027년 초 가동**: Anthropic이 인도에 공공 분야를 전담하는 응용 AI 랩을 세운다고 12월 3일 밝혔습니다. 벵갈루루와 델리의 엔지니어가 정부 기관·연구기관·비영리단체와 함께 Claude를 공공 문제에 적용하는 곳입니다. 새 모델을 학습시키는 연구소는 아닙니다. 가동 시점은 2027년 초로 제시됐습니다. — [The Times of India](https://timesofindia.indiatimes.com/business/india-business/anthropic-to-set-up-first-applied-ai-lab-in-india-bengaluru-and-delhi-to-host-teams/articleshow/136415640.cms) · 2026-12-03
  - Insight: Anthropic은 인도를 다른 개발도상국으로 옮겨 쓸 AI 활용 사례의 시험장으로 보고, 연구소 대신 공공 분야 적용 거점을 택했습니다.
  - 상세: 티노 쿠에야르 최고글로벌업무책임자가 벵갈루루에서 타임스오브인디아에 밝힌 내용입니다. 랩은 현지에서 뽑은 소규모 엔지니어 팀으로 시작하고 본사 팀이 지원합니다. 첫 과제로는 정부 서비스, 보건, 농업이 꼽혔습니다. 주 정부와는 재산세 납부 포털 같은 디지털 민원 서비스 개선을 논의하고 있습니다. 투자 규모와 초기 채용 목표는 밝히지 않았습니다. 회사는 2월에 인도 사무소를 열었고 국가전자정부국(NeGD), 사이버보안 대응기관 CERT-In과 협력하고 있습니다. 인도과학원의 뱀독 해독제 연구, Digital Green의 농업 자문, Pratham의 교사 지원에도 Claude가 쓰이고 있습니다. 인도에서 프런티어 모델을 학습시킬지 묻는 질문에는 확답하지 않았습니다. 원문: 「Anthropic to set up first applied AI lab in India, Bengaluru and Delhi to host teams」

## 기술 업데이트
- **Claude 새 '프로젝트' Team·Enterprise 베타**: 새로 설계한 프로젝트가 Team·Enterprise 요금제에 베타로 들어왔습니다. 프로젝트마다 '코디네이터'라는 주 대화창이 있어서 요청을 넣으면 Claude가 일을 여러 스레드로 나눠 동시에 진행하고, 각 스레드는 프로젝트 지시문과 메모리를 이어받습니다. 웹·데스크톱·모바일에서 쓸 수 있고 기존 프로젝트는 '클래식 프로젝트'로 남습니다. 자격이 되는 Team 조직은 12월 9일부터 기본으로 켜지고 Enterprise는 소유자가 직접 켜야 합니다. 사용 한도는 일반 채팅보다 빨리 줄어든다고 안내했습니다. — [Claude](https://claude.com/resources/articles/claude-projects-beta-on-team-and-enterprise) · 2026-11-30
  - 달라지는 점: 여러 채팅으로 나눠 하던 일을 한 대화에 맡기고 진행 상황을 한곳에서 보게 됩니다.

- **Apple Watch용 Claude 출시**: 손목에서 음성으로 새 대화를 시작하거나 작업을 승인할 수 있게 됐습니다. Free부터 Enterprise까지 모든 요금제가 대상입니다. Enterprise는 처음에는 꺼져 있어 소유자가 켜야 합니다. HIPAA 설정을 켠 조직 등 일부는 쓸 수 없습니다. — [Claude](https://claude.com/changelog/claude-comes-to-apple-watch) · 2026-12-01
  - 달라지는 점: 짧은 질문이나 승인 요청을 휴대폰 없이 처리할 수 있습니다.

- **Claude Design·Claude Science, Claude 안으로 통합**: Claude Design은 이제 모든 요금제에서 Claude 안의 아티팩트 유형으로 씁니다. 따로 있던 사이트는 12월 14일에 닫힙니다. 기존 프로젝트는 옮기거나 ZIP으로 내려받아야 합니다. 채팅과 댓글은 함께 넘어가지 않고 옮긴 뒤에는 되돌릴 수 없습니다. Claude Science(베타)도 플러그인으로 Claude 웹·데스크톱 안에서 쓰는 방식으로 바뀝니다. 독립 앱은 12월 16일(Enterprise는 2027년 1월 8일)까지만 쓸 수 있습니다. — [Claude](https://claude.com/changelog/claude-design-has-moved-into-claude) · 2026-12-01 / [Claude](https://claude.com/changelog/claude-science-moving-into-claude) · 2026-12-02
  - 달라지는 점: 디자인·과학 도구를 Claude 한 곳에서 쓰게 되고 기존 사용자는 마감 전에 자료를 옮겨야 합니다.

- **Claude Code 2.1.333~2.1.337**: 닷새 동안 다섯 버전이 나왔습니다. `/code-review`가 저장소의 REVIEW.md 규칙을 따르게 됐고 터미널에서 원격 MCP 서버를 claude.ai 커넥터로 바로 추가하는 명령과 git 주소로 플러그인을 곧바로 설치하는 기능이 들어갔습니다. Enterprise 관리 콘솔에서 훅과 상태줄 설정을 배포하는 기능도 추가됐습니다. — [Claude Code 변경 기록](https://github.com/anthropics/claude-code/blob/main/CHANGELOG.md) · 2026-12-04
  - 달라지는 점: 팀 규칙에 맞춘 코드 리뷰와 커넥터·플러그인 설치를 터미널 안에서 더 짧게 끝낼 수 있습니다.

---
*공개된 기사와 자료를 요약한 개인 학습 기록입니다. 수치는 각 출처의 게재 시점 기준이며, 투자 판단 전에는 원문을 확인하세요.*
