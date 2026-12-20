import { EditorView } from '@codemirror/view'
import { HighlightStyle } from '@codemirror/language'
import { tags } from '@lezer/highlight'

// colours come from the same CSS variables as the code blocks on topic pages
export const highlight = HighlightStyle.define([
  { tag: [tags.keyword, tags.controlKeyword, tags.moduleKeyword, tags.operatorKeyword], color: 'var(--sh-keyword)' },
  { tag: [tags.string, tags.special(tags.string), tags.regexp], color: 'var(--sh-string)' },
  { tag: [tags.number, tags.bool, tags.null, tags.atom], color: 'var(--sh-class)' },
  { tag: tags.comment, color: 'var(--sh-comment)', fontStyle: 'italic' },
  { tag: [tags.function(tags.variableName), tags.function(tags.propertyName)], color: 'var(--sh-property)' },
  { tag: [tags.className, tags.typeName], color: 'var(--sh-class)' },
  { tag: [tags.propertyName], color: 'var(--sh-identifier)' },
  { tag: [tags.operator, tags.punctuation, tags.bracket], color: 'var(--sh-sign)' },
])

export const theme = EditorView.theme({
  '&': { height: '100%', fontSize: '14.5px', background: 'var(--code-bg)', color: 'var(--ink)' },
  '.cm-scroller': { fontFamily: "'JetBrains Mono', ui-monospace, monospace", lineHeight: '1.6' },
  '.cm-content': { padding: '14px 0', caretColor: 'var(--ink)' },
  '.cm-gutters': { background: 'transparent', border: 'none', color: 'var(--muted)', paddingLeft: '6px' },
  '.cm-activeLine': { background: 'color-mix(in srgb, var(--ink) 5%, transparent)' },
  '.cm-activeLineGutter': { background: 'transparent', color: 'var(--ink)' },
  '&.cm-focused': { outline: 'none' },
  '.cm-selectionBackground, &.cm-focused .cm-selectionBackground': {
    background: 'color-mix(in srgb, var(--focus) 25%, transparent) !important',
  },
  '.cm-cursor': { borderLeftColor: 'var(--ink)', borderLeftWidth: '2px' },
  '.cm-matchingBracket': { background: 'color-mix(in srgb, var(--done) 22%, transparent)', outline: 'none' },
})

