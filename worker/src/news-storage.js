import { createNewsExplorer } from "./news-explorer.js";

const explorer = createNewsExplorer();
const LINK_TTL_MS = 72 * 3600000;

export async function incomingNews(db, collected, nowMs) {
  const keys = [...new Set(collected.map((item) => explorer.urlKey(item.link)).filter(Boolean))];
  const ids = JSON.stringify(collected.map((item) => item.id));
  const links = JSON.stringify(keys);
  const known = await db.prepare(`SELECT id, link_key FROM news_articles
    WHERE id IN (SELECT value FROM json_each(?)) OR link_key IN (SELECT value FROM json_each(?))
    UNION ALL SELECT NULL, link_key FROM news_discarded_links
    WHERE expires_at > ? AND link_key IN (SELECT value FROM json_each(?))`).bind(ids, links, nowMs, links).all();
  const seenIds = new Set(known.results.map((row) => row.id).filter(Boolean));
  const seenLinks = new Set(known.results.map((row) => row.link_key).filter(Boolean));
  return collected.filter((item) => {
    const link = explorer.urlKey(item.link);
    if (seenIds.has(item.id) || (link && seenLinks.has(link))) return false;
    seenIds.add(item.id);
    if (link) seenLinks.add(link);
    return true;
  });
}

export async function existingNewsForIssues(db, incoming, now, timestamp, compact = false) {
  if (compact) return (await db.prepare("SELECT * FROM news_articles").all()).results;
  if (!incoming.length) return [];
  const oldest = incoming.reduce((oldest, item) => {
    const time = Date.parse(item.published_at ? item.published_at.replace(" ", "T") + "+09:00" : "");
    return Number.isFinite(time) ? Math.min(time, oldest) : oldest;
  }, now.getTime());
  const since = timestamp(new Date(oldest - LINK_TTL_MS));
  return (await db.prepare(`SELECT * FROM news_articles WHERE published_at >= ?
    OR issue_id IN (SELECT issue_id FROM news_articles WHERE published_at >= ? AND issue_id IS NOT NULL)`)
    .bind(since, since).all()).results;
}

export async function newsOnDateForCompany(db, day, nextDay, company) {
  const { results } = await db.prepare(`WITH selected AS (
    SELECT id, issue_id FROM news_articles WHERE published_at >= ? AND published_at < ?
      AND (company = ? OR instr(title, ?) > 0 OR instr(COALESCE(summary,''), ?) > 0)
    ) SELECT * FROM news_articles WHERE id IN (SELECT id FROM selected)
      OR issue_id IN (SELECT issue_id FROM selected WHERE issue_id IS NOT NULL)`)
    .bind(day, nextDay, company, company, company).all();
  return results;
}

export function planNewsIssues(existing, incoming, companies, fromDb) {
  const all = [...existing.map((row) => ({ ...fromDb(row), is_representative: false })), ...incoming];
  const { groups } = explorer.build(all, companies, false);
  const placements = new Map();
  for (const members of groups) {
    const { head, related } = explorer.selectArticles(members);
    for (const article of [head, ...related]) {
      placements.set(article.item.id, { issue: head.item.id, head: article === head ? 1 : 0, link: article.key });
    }
  }
  const keptLinks = new Set([...placements.values()].map((placement) => placement.link));
  const discarded = all.filter((item) => !placements.has(item.id));
  const discardedLinks = [...new Set(discarded.map((item) => explorer.urlKey(item.link)).filter((link) => link && !keptLinks.has(link)))];
  return {
    placements,
    newRows: incoming.filter((item) => placements.has(item.id)),
    updates: existing.flatMap((row) => {
      const placement = placements.get(row.id);
      return placement && (row.issue_id !== placement.issue || row.is_representative !== placement.head || row.link_key !== placement.link)
        ? [[row.id, placement.issue, placement.head, placement.link]] : [];
    }),
    deletedIds: existing.filter((row) => !placements.has(row.id)).map((row) => row.id),
    discardedLinks,
    discardedCount: discarded.length,
    representativeCount: groups.length,
  };
}

export function newsIssueStatements(db, plan, now, nowText) {
  const statements = [db.prepare("DELETE FROM news_discarded_links WHERE expires_at <= ?").bind(now.getTime())];
  if (plan.discardedLinks.length) {
    statements.push(db.prepare(`INSERT INTO news_discarded_links (link_key, expires_at)
      SELECT value, ? FROM json_each(?) WHERE true ON CONFLICT(link_key) DO UPDATE SET expires_at=excluded.expires_at`)
      .bind(now.getTime() + LINK_TTL_MS, JSON.stringify(plan.discardedLinks)));
  }
  if (plan.deletedIds.length) {
    const ids = JSON.stringify(plan.deletedIds);
    statements.push(db.prepare("DELETE FROM item_ai_summaries WHERE item_type='news' AND item_id IN (SELECT value FROM json_each(?))").bind(ids));
    statements.push(db.prepare("DELETE FROM news_articles WHERE id IN (SELECT value FROM json_each(?))").bind(ids));
  }
  for (let offset = 0; offset < plan.updates.length; offset += 400) {
    statements.push(db.prepare(`UPDATE news_articles AS n SET issue_id=json_extract(entry.value,'$[1]'),
      is_representative=json_extract(entry.value,'$[2]'), link_key=json_extract(entry.value,'$[3]')
      FROM json_each(?) AS entry WHERE n.id=json_extract(entry.value,'$[0]')`)
      .bind(JSON.stringify(plan.updates.slice(offset, offset + 400))));
  }
  if (plan.newRows.length) {
    const rows = plan.newRows.map((item) => {
      const placement = plan.placements.get(item.id);
      return [item.id, item.company, item.category, item.title, item.summary, item.link, item.media, item.published_at, item.important ? 1 : 0,
        placement.issue, placement.head, placement.link];
    });
    statements.push(db.prepare(`INSERT INTO news_articles
      (id,company,category,title,summary,link,media,published_at,important,issue_id,is_representative,link_key,first_seen_at,last_seen_at)
      SELECT json_extract(value,'$[0]'),json_extract(value,'$[1]'),json_extract(value,'$[2]'),json_extract(value,'$[3]'),
        json_extract(value,'$[4]'),json_extract(value,'$[5]'),json_extract(value,'$[6]'),json_extract(value,'$[7]'),
        json_extract(value,'$[8]'),json_extract(value,'$[9]'),json_extract(value,'$[10]'),json_extract(value,'$[11]'),?,?
      FROM json_each(?) WHERE true ON CONFLICT(id) DO NOTHING`).bind(nowText, nowText, JSON.stringify(rows)));
  }
  if (plan.updates.length) {
    statements.push(db.prepare(`DELETE FROM item_ai_summaries WHERE item_type='news' AND item_id IN
      (SELECT id FROM news_articles WHERE is_representative=0)`));
  }
  return statements;
}
