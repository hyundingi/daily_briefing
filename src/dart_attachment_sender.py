"""Download the DART viewer's individual PDF attachments and send them together."""

import os
import re
import smtplib
import time
from email.message import EmailMessage
from urllib.parse import urlencode

import requests

from .email_sender import send_message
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
    job_id = os.environ["DART_ATTACHMENT_JOB_ID"].strip()
    if not re.fullmatch(r"[0-9a-f-]{36}", job_id):
        raise RuntimeError("DART 발송 요청 번호 형식이 올바르지 않습니다.")
    for attempt in range(8):
        response = worker_request("POST", "/api/disclosures/attachment-mail-job", json={"job_id": job_id})
        if response.status_code == 200:
            break
        if attempt < 7:
            time.sleep(10)
    else:
        raise RuntimeError("발송 요청을 찾지 못했습니다. 대시보드에서 다시 요청해주세요.")
    report = response.json()
    receipt_no = report["receipt_no"]
    if not re.fullmatch(r"[0-9]{14}", receipt_no):
        raise RuntimeError("DART 접수번호 형식이 올바르지 않습니다.")
    recipient = report["recipient"]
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
    try:
        send_message(message, [recipient])
    except (smtplib.SMTPException, OSError):
        raise RuntimeError("SMTP 서버에서 첨부 메일을 보내지 못했습니다.") from None


if __name__ == "__main__":
    main()
