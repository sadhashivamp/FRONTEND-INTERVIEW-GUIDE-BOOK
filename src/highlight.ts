import { highlight as highlightJs } from 'sugar-high'

// Small tokenizer for Python and SQL. sugar-high is built for JS/TS,
// so it would colour `#` comments and SQL keywords wrongly.

const PY_KEYWORDS = new Set(
  (
    'False None True and as assert async await break class continue def del elif else except finally for from ' +
    'global if import in is lambda nonlocal not or pass raise return try while with yield match case'
  ).split(' '),
)
const PY_BUILTINS = new Set(
  (
    'print len range list dict set tuple str int float bool type isinstance enumerate zip map filter sorted ' +
    'sum min max abs any all open input super self cls round reversed iter next id hash repr object'
  ).split(' '),
)
const SQL_KEYWORDS = new Set(
  (
    'select from where and or not in is null as on join inner left right full outer cross group by order having ' +
    'limit offset distinct insert into values update set delete create table drop alter add column primary key ' +
    'foreign references unique default check index view with recursive case when then else end union all ' +
    'intersect except exists between like asc desc over partition rows range preceding following current row ' +
    'unbounded begin commit rollback transaction truncate if replace integer int text varchar real numeric date ' +
    'boolean serial decimal auto_increment constraint cascade returning fetch first next only'
  ).split(' '),
)
const SQL_FUNCTIONS = new Set(
  (
    'count sum avg min max coalesce nullif round upper lower length substr substring trim concat cast ' +
    'row_number rank dense_rank lag lead ntile first_value last_value now date strftime julianday abs ifnull ' +
    'group_concat extract date_trunc'
  ).split(' '),
)

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
// a token can span lines (triple-quoted strings), so wrap each line part on its own
const span = (kind: string, text: string) =>
  text
    .split('\n')
    .map((part) => (part ? `<span class="sh__token--${kind}" style="color:var(--sh-${kind})">${esc(part)}</span>` : ''))
    .join('\n')

function tokenize(code: string, lang: 'python' | 'sql'): string {
  const isPy = lang === 'python'
  const re = isPy
    ? /("""[\s\S]*?"""|'''[\s\S]*?'''|[fFrRbB]?"(?:\\.|[^"\\\n])*"|[fFrRbB]?'(?:\\.|[^'\\\n])*')|(#[^\n]*)|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b)|(@[A-Za-z_][\w.]*)|([A-Za-z_]\w*)|(\s+)|([^\sA-Za-z_\d])/g
    : /('(?:''|[^'])*')|(--[^\n]*)|(\b\d+(?:\.\d+)?\b)|((?!))|([A-Za-z_]\w*)|(\s+)|([^\sA-Za-z_\d])/g
  let out = ''
  let m: RegExpExecArray | null
  while ((m = re.exec(code))) {
    const [tok, str, comment, num, deco, word, space] = m
    if (str) out += span('string', tok)
    else if (comment) out += span('comment', tok)
    else if (num) out += span('class', tok)
    else if (deco) out += span('entity', tok)
    else if (word) {
      const lower = word.toLowerCase()
      const nextChar = code[re.lastIndex] ?? ''
      if (isPy ? PY_KEYWORDS.has(word) : SQL_KEYWORDS.has(lower)) out += span('keyword', tok)
      else if (isPy ? PY_BUILTINS.has(word) : SQL_FUNCTIONS.has(lower)) out += span('property', tok)
      else if (nextChar === '(') out += span('property', tok)
      else out += span('identifier', tok)
    } else if (space) out += esc(tok)
    else out += span('sign', tok)
  }
  return out
    .split('\n')
    .map((line) => `<span class="sh__line">${line}</span>`)
    .join('\n')
}

export function highlightCode(code: string, lang: string): string {
  if (lang === 'python' || lang === 'py') return tokenize(code, 'python')
  if (lang === 'sql') return tokenize(code, 'sql')
  return highlightJs(code)
}
