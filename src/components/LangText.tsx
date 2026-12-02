// Arabic script blocks (incl. presentation forms); a run may contain spaces/ZWNJ between words
const ARABIC_RUN =
  /([؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]+(?:[\s‌]+[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]+)*)/;

/**
 * Renders plain text, wrapping every run of Arabic script in <span lang="ar" dir="rtl">
 * so screen readers and the browser's text layout treat it as Arabic.
 * Content files stay plain strings: "Dora Poultry (مجزرة الدورة)" just works.
 */
export default function LangText({ text }: { text: string }) {
  // split() with a capture group puts the Arabic runs at the odd indexes
  const parts = text.split(ARABIC_RUN);
  if (parts.length === 1) return text;

  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span key={i} lang="ar" dir="rtl">
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </>
  );
}
