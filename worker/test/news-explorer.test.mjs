import assert from "node:assert/strict";
import { test } from "node:test";
import { createNewsExplorer } from "../src/news-explorer.js";
import { INDUSTRY_NEWS_SEARCHES, matchesIndustryNews, researchPolicyNews } from "../src/industry-news.js";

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

test("collects public biomedical R&D policy and groups reports about the same announced budget", () => {
  const policyTitle = "내년 바이오·의료 R&D에 8736억 투입…희귀·난치질환 민관합작법인 추진";
  const policyIntro = "정부와 민간이 희귀·난치질환 치료제 개발 관련 원천기술의 사업화를 지원한다.";
  const otherTitle = "AI 신약 개발에 8,736억원 투입…바이오 R&D 15% 확대";
  const otherIntro = "과기정통부가 내년도 바이오·의료기술개발사업 시행계획을 확정했다.";
  const research = INDUSTRY_NEWS_SEARCHES.filter((search) => search.matches === researchPolicyNews);
  assert.ok(research.some((search) => matchesIndustryNews(search, policyTitle, policyIntro)));
  assert.ok(research.some((search) => matchesIndustryNews(search, otherTitle, otherIntro)));
  assert.ok(research.every((search) => !matchesIndustryNews(search,
    "바이오기업 자체 R&D에 8736억 투입", "회사는 신약 연구를 위해 민간 투자를 유치했다.")));
  assert.ok(research.every((search) => !matchesIndustryNews(search,
    "정부 우주 연구개발에 예산 8736억 투입", "과기정통부의 우주산업 사업 계획이다.")));

  const officialBudget = article("budget", policyTitle, policyIntro);
  const relatedBudget = article("copy-budget", otherTitle, otherIntro);
  const differentBudget = article("other-budget", "내년 보건의료 R&D 2조5290억 투입", "복지부가 연구개발 시행계획을 발표했다.");
  const proposal = article("budget-request", "내년 바이오·의료 R&D 예산안 8736억 투입 검토", otherIntro);
  assert.equal(issueCount(officialBudget, relatedBudget, differentBudget, proposal), 3);
});

test("prioritizes a science publication within the limit for related articles", () => {
  const title = "정부, 바이오·의료 R&D에 8736억 투입";
  const lead = "과기정통부가 바이오·의료기술개발사업 시행계획을 확정했다.";
  const peers = Array.from({ length: 8 }, (_, index) => article(String(index), title, lead));
  const science = { ...article("science", title, lead), media: "동아사이언스" };
  const { groups } = explorer.build([...peers, science], [], false);
  assert.equal(groups.length, 1);
  const { head, related } = explorer.selectArticles(groups[0]);
  assert.equal(head.item.id, science.id);
  assert.equal(related.length, 5);
});

test("browses issues in representative publication order and finds article times", () => {
  const representative = { ...article("representative", "가상제약, 사업 소식", ""),
    issue_id: "issue", is_representative: true, published_at: "2026-12-23 12:01:10" };
  const related = { ...article("related", "가상제약, 사업 관련 보도", ""),
    issue_id: "issue", is_representative: false, published_at: "2026-12-23 14:40:00" };
  const newer = { ...article("newer", "가상제약, 다른 소식", ""), published_at: "2026-12-23 13:00:00" };
  const dateOnly = { ...article("date-only", "가상제약, 발행일만 있는 소식", ""), published_at: "2026-12-23" };
  const index = explorer.build([representative, related, newer, dateOnly], [company]);
  const visible = explorer.browse(index, {});
  assert.deepEqual(visible.map((row) => row.article.item.id), ["newer", "representative", "date-only"]);

  const atNoon = explorer.browse(index, { query: "오후 12시 1분" });
  assert.equal(atNoon[0].article.clock, "12:01");
  assert.equal(atNoon[0].openRelated, false);

  const later = explorer.browse(index, { query: "14:40" });
  assert.equal(later[0].article.item.id, "representative");
  assert.equal(later[0].related[0].item.id, "related");
  assert.equal(later[0].openRelated, true);
  assert.equal(explorer.browse(index, { query: "09:00" }).length, 0);
});

test("merges stored stories using corroborated AI summaries and still finds the original articles", () => {
  const withSummary = (id, title, lead, summary, detail = "") => ({
    ...article(id, title, lead), issue_id: id, is_representative: true, ai_summary: summary, key_points: detail,
  });
  const launch = withSummary("first", "가상제약, ‘셀피안 브라이트닝 앰플’ 출시",
    "가상제약은 약국에서 미백 기능성 화장품 ‘셀피안 브라이트닝 앰플’을 출시했다.",
    "가상제약이 약국용 기능성 화장품 ‘셀피안 브라이트닝 앰플’을 출시했다.");
  const copy = withSummary("second", "가상제약, 약국 제품군 확대…자체 발효 기술 적용",
    "가상제약이 약국 유통을 위해 기능성 화장품 ‘셀피안 브라이트닝 앰플’을 선보였다.",
    "가상제약이 기능성 화장품으로 약국 제품군을 확대한다.", "신제품 ‘셀피안 브라이트닝 앰플’을 선보였다.");
  const misleading = withSummary("misleading", "가상제약, 약국 기능성 화장품 출시",
    "가상제약이 약국용 기능성 화장품 ‘루피아 브라이트닝 앰플’을 출시했다.", launch.ai_summary);
  const planned = withSummary("planned", "가상제약, ‘셀피안 브라이트닝 앰플’ 출시 예정",
    "가상제약은 약국에서 기능성 화장품 ‘셀피안 브라이트닝 앰플’을 출시할 예정이다.", launch.ai_summary);
  const roundup = withSummary("roundup", "[제약뷰티] 가상제약 제품 출시 外 다른 기업 이야기",
    launch.summary, launch.ai_summary);
  const data = explorer.build([launch, copy, misleading, planned, roundup], [company]);

  assert.equal(data.groups.length, 4);
  assert.equal(data.articles.length, 5);
  assert.equal(data.groups.find((group) => group.some((row) => row.item.id === launch.id)).length, 2);
  const byRelatedHeadline = explorer.browse(data, { query: "자체 발효 기술" });
  assert.equal(byRelatedHeadline.length, 1);
  assert.equal(byRelatedHeadline[0].related[0].item.id, "second");
});

test("keeps different approval markets and event editions separate with similar AI summaries", () => {
  const stored = (id, title, lead, ai_summary) => ({
    ...article(id, title, lead), issue_id: id, is_representative: true, ai_summary,
  });
  const domestic = stored("mfds", "가상제약, ‘셀미라’ 국내 품목허가",
    "가상제약은 치료제 ‘셀미라’의 국내 품목허가를 식약처에서 받았다.",
    "가상제약의 치료제 ‘셀미라’가 식약처 품목허가를 받았다.");
  const overseas = stored("fda", "가상제약, ‘셀미라’ 미국 품목허가",
    "가상제약은 치료제 ‘셀미라’의 미국 품목허가를 FDA에서 받았다.",
    "가상제약의 치료제 ‘셀미라’가 FDA 품목허가를 받았다.");
  const meeting = (id, edition) => stored(id, "가상제약, 당뇨병 치료 전략 공유",
    "가상제약이 서울에서 내과 의료진과 당뇨병 치료를 논의하며 ‘제" + edition + "회 4D 심포지엄’을 개최했다.",
    "가상제약이 서울에서 당뇨병 치료 전략을 공유한 ‘제" + edition + "회 4D 심포지엄’을 개최했다.");
  assert.equal(explorer.build([domestic, overseas, meeting("6th", 6), meeting("7th", 7)], [company]).groups.length, 4);
});

test("adds a fresh article to a confirmed issue without needing another AI summary", () => {
  const original = {
    ...article("main", "가상제약, ‘셀피안 브라이트닝 앰플’ 출시",
      "가상제약이 약국 기능성 화장품 ‘셀피안 브라이트닝 앰플’을 출시했다."),
    ai_summary: "가상제약이 약국 기능성 화장품 ‘셀피안 브라이트닝 앰플’을 출시했다.",
    issue_id: "main",
    is_representative: true,
  };
  const fresh = {
    ...article("fresh", "가상제약 약국 유통 시작",
      "가상제약이 약국 유통 채널에서 기능성 화장품 ‘셀피안 브라이트닝 앰플’을 판매한다고 밝혔다."),
    issue_id: "fresh",
    is_representative: true,
    media: "데일리팜",
  };
  const data = explorer.build([fresh, original], [company]);
  assert.equal(data.groups.length, 1);
  assert.equal(explorer.selectArticles(data.groups[0]).head.item.id, "main");
});
