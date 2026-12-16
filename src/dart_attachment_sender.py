"""Download the DART viewer's individual PDF attachments and send them together."""

import os
import re
from email.message import EmailMessage
from urllib.parse import urlencode

import requests

from .email_sender import required, send_message, split_addresses
from .worker_newsletter_sender import worker_request


DART = "https://dart.fss.or.kr"
MAX_PDF_BYTES = 15 * 1024 * 1024


def download_pdf(receipt_no: str, document_no: str, remaining: int) -> bytes:
    query = urlencode({"rcp_no": receipt_no, "dcm_no": document_no})
    menu = f"{DART}/pdf/download/main.do?{query}"
    with requests.get(
        f"{DART}/pdf/download/pdf.do?{query}",
        headers={"Referer": menu, "Accept": "application/pdf", "User-Agent": "Mozilla/5.0"},
        stream=True,
        allow_redirects=False,
        timeout=(10, 45),
    ) as response:
        if response.status_code != 200:
            raise RuntimeError(f"DART 첨부 다운로드 실패 ({document_no}, HTTP {response.status_code})")
        payload = bytearray()
        for chunk in response.iter_content(chunk_size=65536):
            if len(payload) + len(chunk) > remaining:
                raise RuntimeError("DART 첨부 PDF 합계가 15 MiB 제한을 넘었습니다.")
            payload.extend(chunk)
    if not payload.startswith(b"%PDF-"):
        raise RuntimeError(f"DART가 실제 PDF를 반환하지 않았습니다 ({document_no}).")
    return bytes(payload)


def main() -> None:
    receipt_no = os.environ["DART_RECEIPT_NO"].strip()
    if not re.fullmatch(r"[0-9]{14}", receipt_no):
        raise RuntimeError("DART 접수번호 형식이 올바르지 않습니다.")
    recipients = split_addresses(required("DART_ATTACHMENT_MAIL_TO"))
    report = worker_request("GET", f"/api/disclosures/attachments?receipt={receipt_no}").json()
    attachments = report.get("attachments") or []
    if not attachments:
        raise RuntimeError("이 공시에 발송할 첨부문서가 없습니다.")

    company = " ".join(report["company"].split())
    title = " ".join(report["title"].split())
    message = EmailMessage()
    message["Subject"] = f"[Insight Board] {company} {title} 첨부파일"
    message.set_content(
        f"{company} {title} 첨부문서 {len(attachments)}건입니다.\n"
        f"DART 원문: {DART}/dsaf001/main.do?rcpNo={receipt_no}\n"
    )
    remaining = MAX_PDF_BYTES
    for item in attachments:
        document_no = item["document_no"]
        if not re.fullmatch(r"[0-9]{1,15}", document_no):
            raise RuntimeError("DART 문서번호 형식이 올바르지 않습니다.")
        pdf = download_pdf(receipt_no, document_no, remaining)
        remaining -= len(pdf)
        name = re.sub(r'[\\/:*?"<>|\x00-\x1f]', "_", item["name"]).strip()[:100]
        message.add_attachment(pdf, maintype="application", subtype="pdf", filename=f"{name}-{document_no}.pdf")
    send_message(message, recipients)


if __name__ == "__main__":
    main()
