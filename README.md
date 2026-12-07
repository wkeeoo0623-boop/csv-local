# CSV Local

A small, dependency-free browser tool for cleaning CSV files without uploading them.

## Run

Download this repository and open `index.html` in a modern browser. No installation, API key, account or build step is required. All three files (`index.html`, `core.js`, `app.js`) must remain together.

1. Open a UTF-8 CSV/TSV file or paste text.
2. Select comma, semicolon or tab as the delimiter.
3. Choose whether to preserve the first row as a header, trim whitespace, remove blank rows and remove exact duplicate rows.
4. Click **Clean & preview**, inspect the result and download a separate file.

## 한국어 사용법

압축을 풀고 `index.html`을 더블클릭하세요. CSV를 선택한 뒤 정리 옵션을 고르고 `Clean & preview`를 누릅니다. 결과를 확인하고 `Download CSV`로 저장하세요. 원본은 바뀌지 않습니다.

## Behavior and limits

- Quoted delimiters, embedded newlines, escaped quotes, UTF-8 BOM and CRLF are supported.
- Duplicate detection uses all cleaned cell values, is case-sensitive, and excludes the header.
- Malformed quotes produce an error. Inconsistent column counts produce a warning and are preserved.
- Only UTF-8 is supported. Maximum input size: 5 MB. Processing is in memory; extremely wide files may still slow the browser.
- Output uses CRLF and a UTF-8 BOM. Numeric/date types are not inferred.
- Formula protection prefixes potential formula-like values with an apostrophe. This also changes negative numbers into text. It is a precaution, not a guarantee across spreadsheet software. Disable it only when the input is trusted and exact values are required.
- The preview shows up to 50 cleaned rows before export-only formula protection.
- No uploads, analytics, browser storage or remote dependencies. Downloaded output remains on your device.

## Development

Run `node --test core.test.js` with Node.js 22 or later. The application itself does not need Node.js.

`core.js` contains the CSV parser, cleanup and serializer. `app.js` manages browser interaction. `index.html` contains the interface. Tests cover quoting, multilingual roundtrips, delimiters, deduplication, empty fields and export protection.

## Project status

Initial prototype, prepared with AI assistance. No adoption, download counts, external contributors or ecosystem dependencies are claimed. This is not an established infrastructure project. Community feedback and independent review are welcome.

## Roadmap (not implemented)

- Larger-file streaming with cancellation
- Selectable deduplication columns
- Accessibility and browser compatibility review
- Additional encodings with explicit user selection

## Contributing

See CONTRIBUTING.md. MIT licensed; see LICENSE.
