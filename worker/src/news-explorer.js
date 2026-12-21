// Browser code is embedded verbatim to keep it independent of the Worker bundle.
export const NEWS_EXPLORER_JS = String.raw`function createNewsExplorer() {
  const categories = [
    "실적·사업전략", "임상·파이프라인", "허가·약가·정책",
    "계약·기술이전·해외진출", "투자·M&A", "품질·공급·리스크", "기타",
  ];
  const events = [
    ["safety", 5, /회수|판매\s*중지|공급\s*(?:중단|부족|차질)|품절|품질\s*문제|제조\s*정지|부작용|소송|행정\s*처분/],
    ["license-deal", 3, /기술\s*(?:이전|수출|도입)|라이선스\s*(?:계약|아웃|인)/],
    ["acquisition", 4, /(?:인수|흡수|신설)\s*합병|(?<![가-힣])합병(?!증|원)|인수\s*(?:계약|결정|추진|완료)|m\s*&\s*a|경영권\s*(?:인수|매각)/i],
    ["filing", 2, /(?:품목\s*)?허가\s*(?:신청|접수|제출)|승인\s*신청|(?:NDA|BLA)\s*(?:제출|접수)/i],
    ["approval", 2, /품목\s*허가|허가\s*(?:획득|승인)|승인\s*(?:획득|받)|시판\s*허가/],
    ["product-launch", 0, /출시(?!\s*(?:예정|전망|기대))|츨시|발매|시판\s*개시/],
    ["policy", 2, /약가|급여|(?:건강보험|건보)\s*적용|입법\s*예고|행정\s*예고|규제\s*(?:개정|완화|강화)|제도\s*(?:개편|변경)/],
    ["trial-result", 1, /(?:임상|[1-4][ab]?\s*상).{0,20}(?:결과|데이터|유효성|평가지표|실패)|톱\s*라인|탑\s*라인/i],
    ["trial-start", 1, /(?:임상|[1-4][ab]?\s*상).{0,20}(?:개시|진입|착수|첫\s*투약|환자\s*등록)|임상시험\s*계획\s*승인/i],
    ["trial-phase", 1, /임상\s*(?:시험\s*)?3\s*(?:[ab]\s*)?상|3\s*(?:[ab]\s*)?상\s*임상/i],
    ["earnings", 0, /잠정\s*실적|영업이익|당기순이익|매출(?:액)?\s*[\d,]+\s*(?:조|억)|실적\s*(?:발표|공개)|흑자\s*전환|적자\s*전환/],
    ["funding", 4, /유상\s*증자|전환\s*사채|지분\s*(?:취득|투자|매각)|투자\s*(?:유치|결정)|공장\s*(?:건설|증설)|설비\s*투자/],
    ["commercial-deal", 3, /공급\s*계약|판매\s*계약|유통\s*계약|계약\s*체결|공동\s*개발\s*계약|해외\s*(?:진출|출시)/],
    ["strategy", 0, /사업\s*(?:철수|매각|재편)|제품\s*출시/],
  ];
  const noise = /수상|봉사|사회\s*공헌|캠페인|채용|영입|행사\s*개최|(?:정기|임원)\s*인사|기념식|후원/;
  const hints = [
    [0, /실적|매출|영업이익|사업전략|포트폴리오/],
    [1, /임상|신약|파이프라인|연구개발|R&D/i],
    [2, /허가|약가|급여|식약처|FDA|정책/i],
    [3, /공급|계약|수출|파트너|기술이전|라이선스/],
    [4, /투자|지분|경영권|증자|주주/],
    [5, /소송|리스크|품질|안전|회수/],
  ];
  const stop = new Set(["단독", "속보", "종합", "관련", "기자", "바이오", "제약", "헬스", "소식", "회사", "이번", "오늘", "발표", "공개", "전망", "추진", "본격", "성공", "확대", "강화", "체결", "계약", "공급", "임상", "결과", "신약", "품목", "허가", "매출", "실적", "영업이익"]);
  const industryEvents = new Set(["safety", "license-deal", "acquisition", "filing", "approval", "policy", "trial-result", "trial-start", "trial-phase"]);
  const genericIssueWords = /^(?:약가|급여|건강보험|건보|식약처|복지부|제약사|의약품|치료제|바이오텍|기술이전|기술수출|인수합병|공급중단|품목허가|등재|적용|인하|개편|고시|시행|회수|중단|부족|품절|라이선스|임상3상|3상|[0-9]+(?:년|월|일|억원|건))$/;
  const broker = /(?:^|\.)(?:naver\.com|daum\.net)$/i;
  const companyAliases = { "JW중외제약": ["JW중외", "제이더블유중외제약"] };

  function headlineCompanies(title, knownCompanies) {
    const compact = title.toLowerCase().replace(/\s+/g, "");
    return knownCompanies.filter((name) => {
      if (name === "보령") {
        return /(?<!충남)(?<!충청남도)보령(?!시|군|머드|해수욕장|화력|앞바다)/.test(compact);
      }
      if (name === "동아에스티") return /동아\s*(?:st(?![a-z0-9])|에스티)/i.test(title);
      return [name, ...(companyAliases[name] || [])].some((alias) => compact.includes(alias.toLowerCase()));
    });
  }

  function launchMarkets(title) {
    const matches = title.matchAll(/(?:^|[^가-힣])((?:국내|한국|미국|캐나다|일본|중국|인도|태국|베트남|인도네시아|싱가포르|대만|호주|독일|프랑스|영국|이탈리아|스페인|브라질|멕시코|쿠웨이트|사우디(?:아라비아)?|이집트|요르단|레바논))(?=$|[^가-힣]|(?:에서|에|서|과|와|도|로|의)(?=$|[^가-힣]))/g);
    return new Set([...matches].map((match) => match[1] === "국내" ? "한국" : match[1] === "사우디" ? "사우디아라비아" : match[1]));
  }

  function dayKey(time = Date.now()) {
    return new Date(time + 9 * 3600000).toISOString().slice(0, 10);
  }

  function published(item) {
    const raw = String(item.published_at || item.pub_date || item.date || "").trim();
    const normalized = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}(:\d{2})?$/.test(raw) ? raw.replace(" ", "T") + "+09:00"
      : /^\d{8}$/.test(raw) ? raw.replace(/^(\d{4})(\d{2})(\d{2})$/, "$1-$2-$3") : raw;
    const time = Date.parse(normalized);
    return Number.isFinite(time) ? time : null;
  }

  function urlKey(link) {
    try {
      const url = new URL(link);
      for (const key of [...url.searchParams.keys()]) {
        if (/^utm_/i.test(key) || /^(?:fbclid|gclid)$/i.test(key)) url.searchParams.delete(key);
      }
      if (!broker.test(url.hostname)) url.searchParams.sort();
      return url.hostname.replace(/^www\./, "") + url.pathname.replace(/\/$/, "") + url.search;
    } catch (_) { return ""; }
  }

  function normalizeProduct(name) {
    return name.length >= 4 ? name.replace(/(?:정|캡슐|주사제)$/, "") : name;
  }

  function issueStage(title, event) {
    if (event === "policy") {
      if (/입법\s*예고|행정\s*예고|개정\s*안|초안/.test(title)) return "draft";
      if (/시행|시행일/.test(title)) return "effective";
      if (/의결|확정|최종\s*고시/.test(title)) return "decision";
    }
    if (event === "safety") {
      if (/회수|판매\s*중지/.test(title)) return "recall";
      if (/공급\s*(?:중단|부족|차질)|품절/.test(title)) return "shortage";
    }
    return "";
  }

  function describe(item, knownCompanies) {
    const title = String(item.title || "");
    const excerpt = String(item.summary || item.description || "");
    const companies = headlineCompanies(title, knownCompanies);
    const event = events.find((rule) => rule[2].test(title));
    const titleHint = hints.find((rule) => rule[1].test(title));
    const excerptHint = hints.find((rule) => rule[1].test(excerpt));
    const category = (item.source_type === "official" || item.source_type === "industry") && categories.includes(item.category)
      ? item.category : categories[event?.[1] ?? titleHint?.[0] ?? excerptHint?.[0] ?? 6];
    const time = published(item);
    let content = title.toLowerCase();
    for (const name of companies) content = content.replaceAll(name.toLowerCase(), " ");
    const tokens = new Set((content.match(/[a-z0-9가-힣][a-z0-9가-힣-]+/g) || [])
      .map((word) => word.replace(/(?:으로|에서|에게|하는|했다|한다|하며|에는|까지|부터|은|는|이|가|을|를|에|도)$/u, ""))
      .filter((word) => word.length >= 2 && !stop.has(word) && !/^\d+$/.test(word)));
    const link = urlKey(item.link || item.url);
    const assetCodes = new Set((title.match(/\b[A-Z]{2,}[- ]?\d{2,}[A-Z]?\b/g) || []).map((code) => code.replace(/[- ]/g, "")));
    const productNames = new Set([...(title.matchAll(/['"‘“]([가-힣A-Za-z0-9-]{3,24})['"’”]/g))]
      .map((match) => normalizeProduct(match[1].toLowerCase()))
      .filter((name) => !stop.has(name) && !/^\d+$/.test(name) && !companies.some((company) => company.toLowerCase() === name)));
    const phases = new Set([...(title.matchAll(/(?:임상\s*)?([1-4][ab]?)\s*상(?!품|장|승)/gi))].map((match) => match[1].toLowerCase()));
    const quarters = new Set([...(title.matchAll(/([1-4])\s*분기/g))].map((match) => match[1]));
    return {
      item, companies, category, event: event?.[0] || "", stage: issueStage(title, event?.[0]),
      key: link, time, day: time === null ? "" : dayKey(time), tokens, assetCodes, productNames, phases, quarters,
      markets: event?.[0] === "product-launch" ? launchMarkets(title) : new Set(),
      titleKey: title.toLowerCase().replace(/[^a-z0-9가-힣]/g, ""),
      important: (item.source_type === "official" || item.source_type === "industry" || !noise.test(title)) && (Boolean(event) || item.important && category !== "기타"),
      hasAi: Boolean(item.ai_summary || item.key_points || item.caution || item.ai_briefing),
      search: [title, excerpt, item.ai_summary, item.key_points, item.caution, item.media, item.source, ...companies].filter(Boolean).join(" ").toLowerCase(),
    };
  }

  function overlaps(left, right) { return [...left].filter((value) => right.has(value)); }
  function conflicts(left, right) { return left.size > 0 && right.size > 0 && overlaps(left, right).length === 0; }

  function sameEvent(a, b) {
    if (a.key && a.key === b.key) return true;
    if (a.time === null || b.time === null || Math.abs(a.time - b.time) > 72 * 3600000) return false;
    if (a.event && b.event && a.event !== b.event) return false;
    if (a.stage && b.stage && a.stage !== b.stage) return false;
    if (conflicts(a.assetCodes, b.assetCodes) || conflicts(a.phases, b.phases) || conflicts(a.quarters, b.quarters)) return false;
    if (conflicts(a.markets, b.markets)) return false;
    const sharedCompany = a.companies.some((company) => b.companies.includes(company));
    if (a.titleKey === b.titleKey && a.titleKey.length >= 12) return sharedCompany || a.event !== "earnings" && b.event !== "earnings";
    const sharedAsset = overlaps(a.assetCodes, b.assetCodes).length > 0;
    const sharedProduct = overlaps(a.productNames, b.productNames).length > 0 ||
      [...a.tokens].some((word) => b.productNames.has(normalizeProduct(word))) ||
      [...b.tokens].some((word) => a.productNames.has(normalizeProduct(word)));
    const shared = overlaps(a.tokens, b.tokens);
    const similarity = shared.length / Math.max(a.tokens.size, b.tokens.size, 1);
    if (!sharedCompany) {
      const industry = a.item.source_type === "industry" || b.item.source_type === "industry";
      if (industry && a.category === b.category && a.event === b.event && industryEvents.has(a.event)) {
        if (conflicts(a.productNames, b.productNames) && !sharedProduct && !sharedAsset) return false;
        const distinctive = shared.filter((word) => !genericIssueWords.test(word));
        if (sharedAsset || sharedProduct && distinctive.length >= 1 || distinctive.length >= 3 && similarity >= 0.5) return true;
      }
      return a.event && a.event === b.event && ["license-deal", "commercial-deal", "acquisition"].includes(a.event) &&
        (sharedAsset && shared.length >= 1 || shared.length >= 4 && similarity >= 0.65);
    }
    if (a.category !== b.category) return false;
    if (a.event === "product-launch" && b.event === "product-launch") {
      if (sharedProduct) return true;
      if (conflicts(a.productNames, b.productNames)) return false;
    }
    if (sharedAsset && a.event && a.event === b.event && shared.length >= 2) return true;
    return shared.length >= 3 && similarity >= 0.52 && Boolean(a.event) === Boolean(b.event);
  }

  function build(items, knownCompanies) {
    const described = items.map((item) => describe(item, knownCompanies));
    const existingLinks = new Set(described.filter((article) => article.item.source_type !== "industry" && article.key).map((article) => article.key));
    const articles = described.filter((article) => article.item.source_type !== "industry" || !existingLinks.has(article.key))
      .sort((a, b) => (b.time ?? 0) - (a.time ?? 0));
    const groups = [];
    for (const article of articles) {
      const group = groups.find((members) => members.every((member) => sameEvent(member, article)));
      if (group) group.push(article);
      else groups.push([article]);
    }
    return { articles, groups };
  }

  function matches(article, filters) {
    return (!filters.company || article.companies.includes(filters.company)) &&
      (!filters.category || article.category === filters.category) &&
      (!filters.start || article.day && article.day >= filters.start) &&
      (!filters.end || article.day && article.day <= filters.end) &&
      (!filters.query || article.search.includes(filters.query));
  }

  function browse(data, filters, view, sourcePriority) {
    if (view === "all") {
      return data.articles.filter((article) => matches(article, filters))
        .map((article) => ({ article, related: [], companies: article.companies, time: article.time }));
    }
    return data.groups.flatMap((members) => {
      if (!members.some((member) => member.important)) return [];
      const matching = members.filter((article) => matches(article, filters));
      if (!matching.length) return [];
      const ranked = matching.slice().sort((a, b) => Number(b.hasAi) - Number(a.hasAi) ||
        sourcePriority(b.item) - sourcePriority(a.item) || (b.time ?? 0) - (a.time ?? 0));
      const head = ranked[0];
      const seen = new Set([head.key || head.titleKey]);
      const related = members.filter((member) => {
        const key = member.key || member.titleKey;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
      return [{ article: head, related, companies: head.companies, time: matching[0].time }];
    }).sort((a, b) => (b.time ?? 0) - (a.time ?? 0));
  }

  return { categories, dayKey, build, browse };
}`;
