export const OFFICIAL_NEWS_FEEDS = [
  { agency: "mfds", name: "식품의약품안전처", url: "https://www.mfds.go.kr/www/rss/brd.do?brdId=ntc0021" },
  { agency: "mfds", name: "식품의약품안전처", url: "https://www.mfds.go.kr/www/rss/brd.do?brdId=data0009" },
  { agency: "mohw", name: "보건복지부", url: "https://www.mohw.go.kr/rss/board.es?mid=a10503000000&bid=0027&info" },
  { agency: "mohw", name: "보건복지부", url: "https://www.mohw.go.kr/rss/board.es?mid=a10409020000&update=&cg_code=&bid=0026" },
];

const pharmaceutical = /의약품|의약외품|약사법|약국|약제|약가|신약|치료제|백신|바이오의약|생물학적제제|의료기기|디지털\s*(?:헬스|의료|치료)|바이오\s*헬스|임상\s*(?:시험|연구)|첨단재생의료|비대면\s*진료|혁신제품\s*사전상담/;
const healthCoverage = /건강보험|요양급여|급여\s*[·ㆍ/]\s*비급여|비급여\s*(?:관리|목록|항목)|건정심|건강보험정책심의위원회|본인부담|신의료기술|보건의료\s*연구\s*데이터/;
const policy = /고시|예고|개정|제정|규정|심사|시행|허가|승인|심의|의결|기준|수급|안전|공급|발표|지원|등재|인하|인상|확대|위원회|관리|전략/;
const safety = /회수|판매\s*중지|공급\s*중단|공급\s*부족|부작용|품질\s*부적합|행정\s*처분|제조\s*정지|안전성\s*서한/;
const unrelated = /채용|입찰|인사발령|직제\s*시행규칙|포상\s*후보|어워드|(?:식품|화장품|위생용품).{0,15}(?:회수|부당\s*광고|부적합)|K-?푸드/i;
const agencies = /식품\s*의약품\s*안전처|보건\s*복지부/g;

function field(item, tag) {
  return item.match(new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\/${tag}>`, "i"))?.[1] || "";
}

function textValue(value) {
  const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", middot: "·", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”" };
  return value.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&(#\d+|#x[0-9a-f]+|[a-z]+);/gi, (match, entity) => {
      const key = entity.toLowerCase();
      if (key[0] !== "#") return entities[key] ?? match;
      const code = key[1] === "x" ? parseInt(key.slice(2), 16) : Number(key.slice(1));
      return code > 0 && code <= 0x10ffff ? String.fromCodePoint(code) : " ";
    })
    .replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
}

function topic(title, description) {
  const headline = title.replace(agencies, "");
  if (unrelated.test(headline)) return "";
  const relevantTitle = pharmaceutical.test(headline) || healthCoverage.test(headline) || /바이오.{0,36}(?:데이터|산업|클러스터)/.test(headline);
  const nonMedicalSubject = /건강기능식품|식품위생|수입식품|위생용품|축산물|화장품/.test(headline);
  const relevantPolicy = !nonMedicalSubject && policy.test(headline) && pharmaceutical.test(description.replace(agencies, ""));
  if (!relevantTitle && !relevantPolicy) return "";
  return safety.test(headline) ? "품질·공급·리스크" : "허가·약가·정책";
}

export function parseOfficialNewsFeed(xml, feed, notBefore, now) {
  if (!/<rss\b/i.test(xml)) throw new Error("공식 피드가 RSS 응답을 반환하지 않았습니다.");
  const feedOrigin = new URL(feed.url);
  const posts = [];
  for (const match of xml.matchAll(/<item\b[^>]*>([\s\S]*?)<\/item>/gi)) {
    const item = match[1];
    const title = textValue(field(item, "title"));
    const description = textValue(field(item, "description") || field(item, "content:encoded"));
    const category = topic(title, description);
    const published = new Date(textValue(field(item, "pubDate")));
    if (!title || !category || !Number.isFinite(published.getTime()) || published < notBefore || published > now) continue;
    let link;
    try { link = new URL(textValue(field(item, "link")), feed.url); } catch (_) { continue; }
    if (!/^https?:$/.test(link.protocol) || link.hostname.replace(/^www\./, "") !== feedOrigin.hostname.replace(/^www\./, "") ||
        !/(?:\/view\.do|\/board\.es)$/.test(link.pathname)) continue;
    link.protocol = "https:";
    link.hash = "";
    link.searchParams.sort();
    const postId = link.searchParams.get("seq") || link.searchParams.get("list_no");
    if (!postId || !/^\d+$/.test(postId)) continue;
    const board = link.searchParams.get("bid") || link.pathname;
    posts.push({
      id: `official:${feed.agency}:${board}:${postId}`,
      type: "news",
      source_type: "official",
      company: "",
      title,
      summary: description === title ? "" : description.slice(0, 2200),
      category,
      link: link.href,
      media: feed.name,
      published,
      important: true,
    });
  }
  return posts;
}
