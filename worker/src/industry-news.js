const pharmaContext = /의약품|의료기기|약제|제약|바이오(?!\s*(?:연료|플라스틱))|임상|치료제|신약|백신|식약처|pharmaceutical|\bFDA\b/i;

export function researchPolicyNews(title, summary) {
  const excerpt = title + " " + summary;
  const research = /R\s*&\s*D|연구\s*개발|(?:바이오|의료)기술개발사업/i;
  const medical = /(?:바이오\s*[·ㆍ・/]\s*의료|바이오\s*헬스|보건\s*의료)|(?:바이오|의료|신약|치료제)\s*(?:분야|기술|R\s*&\s*D|연구\s*개발)/i;
  const policy = /예산|시행\s*계획|투입|지원\s*(?:계획|확대|규모)|(?:정부|국가)\s*(?:전략|투자)|육성|로드맵/;
  if (!research.test(excerpt) || !medical.test(excerpt) || !policy.test(title)) return null;

  const agencies = [
    ["과기정통부", /과학기술정보통신부|과기정통부|과기부/],
    ["복지부", /보건복지부|복지부/],
    ["산업부", /산업통상(?:자원)?부|산업부/],
    ["중기부", /중소벤처기업부|중기부/],
    ["식약처", /식품의약품안전처|식약처/],
    ["질병청", /질병관리청|질병청/],
  ];
  const headlineAgencies = agencies.filter(([, pattern]) => pattern.test(title));
  const authorities = headlineAgencies.length ? headlineAgencies : agencies.filter(([, pattern]) => pattern.test(summary));
  if (!authorities.length && !/정부|관계\s*부처|범\s*부처|민관\s*(?:합작|공동)|국가\s*(?:연구개발|사업|전략)|국책\s*사업/.test(excerpt)) return null;

  const budgets = [...title.matchAll(/(\d[\d,]*)\s*조(?:\s*(\d[\d,]*)\s*억)?|(\d[\d,]*)\s*억/g)];
  const toNumber = (value) => Number((value || "").replace(/,/g, ""));
  const amount = budgets.length === 1
    ? toNumber(budgets[0][1]) * 10000 + toNumber(budgets[0][2] || budgets[0][3]) : 0;
  const isDraft = /예산안|편성\s*요구|(?:투입|투자|지원).{0,6}(?:검토|요청)|(?:심의|의결)\s*예정/.test(title);
  return { authority: authorities.length === 1 ? authorities[0][0] : "", amount: isDraft ? 0 : amount };
}

// Each search has its own filter so a passing mention in an unrelated article is insufficient.
export const INDUSTRY_NEWS_SEARCHES = [
  ...[
    { query: "바이오 의료 R&D", display: 60 },
    { query: "보건의료 R&D", display: 60 },
    { query: "바이오 의료기술개발사업", display: 30, sort: "sim" },
  ].map((search) => ({ ...search, category: "허가·약가·정책", matches: researchPolicyNews })),
  { query: "약가", category: "허가·약가·정책", signal: /약가|약제\s*상한금액/ },
  { query: "건강보험 급여", category: "허가·약가·정책", signal: /급여\s*(?:등재|적용|확대|기준|범위|신설|삭제|제외|인정)|(?:건강보험|건보)\s*적용/, context: pharmaContext },
  { query: "임상 3상", category: "임상·파이프라인", signal: /임상\s*(?:시험\s*)?3\s*(?:[ab]\s*)?상|3\s*(?:[ab]\s*)?상\s*임상/i },
  { query: "품목허가", category: "허가·약가·정책", signal: /품목\s*허가|시판\s*(?:허가|승인)/, context: pharmaContext },
  { query: "제약 바이오 기술이전", category: "계약·기술이전·해외진출", signal: /기술\s*(?:이전|수출|도입)|라이선스\s*(?:아웃|인|계약)/, context: pharmaContext },
  { query: "제약 M&A", category: "투자·M&A", signal: /m\s*&\s*a|인수\s*합병|(?:경영권|기업|제약사|바이오텍)\s*(?:인수|매각)|합병|인수\s*(?:계약|추진|완료|결정)/i, context: pharmaContext },
  { query: "의약품 공급 중단", category: "품질·공급·리스크", signal: /공급\s*(?:중단|부족|차질)|품절/, context: pharmaContext },
  { query: "의약품 회수", category: "품질·공급·리스크", signal: /회수\s*(?:조치|명령|결정|진행|처분|공표)|(?:자진|자율|제품|의약품|약품|식약처)\s*회수|판매\s*중지/, context: pharmaContext },
];

const unrelatedHeadline = /보조금\s*부정수급|(?:투자금|채권|자금|원금|대출금)\s*회수|식품\s*회수|임직원\s*(?:연봉|급여)|오늘의\s*(?:운세|날씨)|수상자|시상식|(?:올해의|자랑스러운).{0,20}(?:선정|시상)|(?:회계법인|세무법인).{0,30}(?:상륙|공략|서비스\s*출범)/;

export function matchesIndustryNews(search, title, summary) {
  return !unrelatedHeadline.test(title) && (search.matches
    ? Boolean(search.matches(title, summary))
    : search.signal.test(title) && (!search.context || search.context.test(`${title} ${summary}`)));
}

export function isIndustryNewsArticle(row) {
  return INDUSTRY_NEWS_SEARCHES.some((search) => search.category === row.category &&
    matchesIndustryNews(search, row.title, row.summary));
}

export function industryNewsLinkKey(link) {
  try {
    const url = new URL(link);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    for (const key of [...url.searchParams.keys()]) {
      if (/^(?:utm_|fbclid$|gclid$)/i.test(key)) url.searchParams.delete(key);
    }
    url.searchParams.sort();
    return url.hostname.replace(/^www\./, "") + url.pathname.replace(/\/$/, "") + url.search;
  } catch {
    return "";
  }
}
