export function aiSentenceLines(text) {
  return String(text || "")
    .replace(/(?:<br\s*\/?>|&lt;br\s*\/?&gt;)/gi, "\n")
    .split(/\r?\n|(?<=[가-힣0-9)\]”’][.!?。！？])\s+/)
    .map((line) => line.trim().replace(/^[-*•]\s+/, ""))
    .filter(Boolean)
    .map((line) => line
      .replace(/아닙니다(?=[.!?。！？]?\s*$)/, "아니다")
      .replace(/입니다(?=[.!?。！？]?\s*$)/, "이다")
      .replace(/습니다(?=[.!?。！？]?\s*$)/, "다")
      .replace(/([가-힣])니다(?=[.!?。！？]?\s*$)/, (ending, syllable) => {
        const code = syllable.charCodeAt(0);
        return (code - 0xac00) % 28 === 17 ? String.fromCharCode(code - 13) + "다" : ending;
      }));
}
