import DOMPurify from 'dompurify'
import styles from './question-text.module.css'

const inlineTags = ['b', 'strong', 'i', 'em', 'u', 'mark', 'sub', 'sup', 'br']
const hasFormatting = new RegExp(`<(?:${inlineTags.join('|')})(?:\\s|/?>)`, 'i')

export function QuestionText({ text }: { text: string }) {
  if (!hasFormatting.test(text)) {
    return <span className="whitespace-pre-line">{text}</span>
  }

  const html = DOMPurify.sanitize(text, {
    ALLOWED_TAGS: inlineTags,
    ALLOWED_ATTR: [],
    ALLOW_ARIA_ATTR: false,
    ALLOW_DATA_ATTR: false,
  })
  return (
    <span
      className={`${styles.formatted} whitespace-pre-line`}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  )
}
