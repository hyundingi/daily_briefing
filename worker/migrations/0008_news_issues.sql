ALTER TABLE news_articles ADD COLUMN issue_id TEXT;
ALTER TABLE news_articles ADD COLUMN link_key TEXT;
ALTER TABLE news_articles ADD COLUMN is_representative INTEGER NOT NULL DEFAULT 1;

CREATE INDEX idx_news_issue ON news_articles(issue_id);
CREATE INDEX idx_news_link_key ON news_articles(link_key);

CREATE TABLE news_discarded_links (
  link_key TEXT PRIMARY KEY,
  expires_at INTEGER NOT NULL
);

CREATE INDEX idx_news_discarded_expiry ON news_discarded_links(expires_at);
