import assert from "node:assert/strict";
import { test } from "node:test";
import { createNewsExplorer } from "../src/news-explorer.js";

const explorer = createNewsExplorer();
const company = "가상제약";

function article(id, title, summary) {
  return {
    id, title, summary, company,
    published_at: "2026-12-22 13:30:00",
    link: `https://example.com/${id}`,
    media: id,
    source_type: "press",
  };
}

function issueCount(...articles) {
  return explorer.build(articles, [company], false).groups.length;
}

test("uses shared lead text for events without a dedicated rule", () => {
  const lead = "가상제약은 22일 정밀분광장비 교정법으로 저온측정 환경에서 청록파장 오차를 줄이는 기술 문서를 공개했다. 신뢰도 측정 결과에 대한 세부 보정값을 포함했다.";
  const original = article("original", "가상제약, 정밀분광장비 교정법 문서 공개", lead);
  const withoutCompany = article("copy", "정밀분광장비 교정법 공개…측정 오차 줄인다", `최수진 기자 | ${lead}`);
  const award = article("award", "가상제약 정밀분광장비 교정법 논문 대회 수상",
    "가상제약은 정밀분광장비 교정법 분야의 논문으로 학술대회 포스터 부문에서 특별상을 받았다.");
  const planned = article("planned", "가상제약 정밀분광장비 교정법 공개 예정", lead);
  const completed = article("completed", "가상제약 정밀분광장비 교정법 공개 완료", lead);

  assert.equal(issueCount(original, withoutCompany, award), 2);
  assert.equal(issueCount(planned, completed), 2);
});

test("identifies the same authorization amid product formulations and launch plans", () => {
  const lead = (name, dose = "1.2%", regulator = "식약처", market = "국내", day = 15) =>
    `가상제약은 노안 개선 점안제 ‘${name}점안액 ${dose}(성분명 가상성분)’가 지난 ${day}일 ${regulator}로부터 ${market} 품목허가를 받았다고 22일 밝혔다.`;
  const title = "가상제약 ‘셀미라’ 국내 품목허가";
  const authorization = article("authorization", title, lead("셀미라"));
  const launchPlan = article("plan", "가상제약, 눈 건강 치료제 내년 2월 출시", lead("셀미라"));
  const teaser = article("teaser", "가상제약 노안 점안제 ‘셀미라’ 허가…내년 2월 정식 출시",
    "지난 15일 식약처 허가 획득…내년 2월 정식 출시");

  assert.equal(issueCount(authorization, launchPlan, teaser), 1);
  for (const independent of [
    article("other-product", "가상제약 ‘루미사’ 국내 품목허가", lead("루미사")),
    article("other-market", "가상제약 ‘셀미라’ 미국 품목허가", lead("셀미라", "1.2%", "FDA", "미국")),
    article("other-strength", title, lead("셀미라", "0.6%")),
    article("other-decision", title, lead("셀미라", "1.2%", "식약처", "국내", 19)),
    article("launched", "가상제약 ‘셀미라’ 점안제 출시했다", lead("셀미라")),
    article("filed", "가상제약 ‘셀미라’ 국내 품목허가 신청", lead("셀미라")),
    article("roundup", "[제약·바이오 트렌드] 가상제약 셀미라 허가·다른 기업 신약 소식", lead("셀미라")),
  ]) {
    assert.equal(issueCount(authorization, independent), 2, independent.id);
  }
});

test("uses a confirmed trial plan for a shortened headline about the same approval", () => {
  const proof = article("plan-approved", "가상제약, ‘셀미라’ 2형 당뇨병 3상 시험계획 승인",
    "가상제약은 신약 후보물질 ‘셀미라’의 2형 당뇨병 국내 임상 3상 시험계획을 식약처로부터 승인받았다.");
  const short = article("short", "가상제약 셀미라 국내 3상 승인",
    "가상제약의 후보물질 셀미라는 2형 당뇨병 환자를 대상으로 임상에 착수할 예정이다.");
  const otherUse = article("other-use", "가상제약 셀미라 비만 국내 3상 승인", "가상제약이 비만 적응증 임상에 착수한다.");
  const filing = article("filing", "가상제약 셀미라 국내 3상 승인 신청", "가상제약이 같은 후보물질의 임상 승인을 신청했다.");
  assert.equal(issueCount(proof, short, otherUse, filing), 3);
});

test("recognizes a facility transition without relying on the name of a campaign", () => {
  const adoption = article("adoption", "가상제약, 평택·팔탄 공장 재생에너지 도입…비중 확대",
    "가상제약은 주요 제조시설의 에너지 사용 비중을 단계적으로 변경한다.");
  const transition = article("transition", "가상제약, 평택·팔탄 공장 재생에너지 전환…비중 확대",
    "국내외 기업이 공급 과정에서 환경 관련 요건에 대응하고 있다.");
  const plan = article("future-plan", "가상제약, 평택·팔탄 공장 재생에너지 전환 계획 발표",
    "가상제약은 평택·팔탄 공장의 재생에너지 전환 계획을 발표했다.");
  assert.equal(issueCount(adoption, transition, plan), 2);
});

test("uses explicit trial indications outside the original subject areas", () => {
  const approval = article("solid-tumor", "가상제약 ‘프라니칼’ 2상 IND 승인",
    "가상제약은 항암제 ‘프라니칼’의 고형암 적응증 국내 임상 2상 시험계획을 식약처로부터 승인받았다.");
  const copy = article("another-headline", "가상제약 프라니칼 국내 2상 승인",
    "가상제약의 후보물질 프라니칼은 고형암 환자를 대상으로 임상에 진입한다.");
  const different = article("ovarian-cancer", "가상제약 프라니칼 국내 2상 승인",
    "가상제약이 난소암 적응증의 별도 임상 계획을 진행한다.");
  assert.equal(issueCount(approval, copy, different), 2);
});
