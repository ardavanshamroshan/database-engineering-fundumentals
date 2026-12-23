// Wrap plain text before it becomes HTML. A command, version or path should
// keep its punctuation even if it is the first word of a Persian sentence.
const latin = /(?:\/[a-z]|[a-z])[a-z0-9_]*(?:(?:[.:/#@+_-]| +[/+&] +| +)[a-z0-9_]+|\([a-z0-9_]+\)| *[<>!=]=? *v?\d+(?:\.\d+)*)*/gi
export function mixedText(text, escape) {
  let result='', offset=0
  for (const match of text.matchAll(latin)) {
    result += escape(text.slice(offset,match.index))+'<bdi dir="ltr">'+escape(match[0])+'</bdi>'
    offset=match.index+match[0].length
  }
  return result+escape(text.slice(offset))
}

// Let Markdown generate anchors, links, code and search metadata as usual.
// Mark the rendered text only, never the source or a token's URL.
export function persianMarkdown(md) {
  const renderText=md.renderer.rules.text
  md.core.ruler.push('persian-directions', ({env,tokens})=>{
    if (!env.relativePath?.startsWith('fa/')) return
    let table
    for (const [i,token] of tokens.entries()) {
      if (token.type==='table_open') table={element:token,english:false,persian:false}
      if (token.type==='table_close' && table) {
        if (table.english && !table.persian) {
          table.element.attrSet('lang','en')
          table.element.attrSet('dir','ltr')
        }
        table=null
      }
      if (token.type!=='inline' || !token.children) continue
      const block=tokens[i-1]
      const text=token.children.filter(t=>t.type==='text'||t.type==='code_inline').map(t=>t.content).join('')
      if (table) {
        table.english ||= /[a-z]/i.test(text)
        table.persian ||= /\p{Script=Arabic}/u.test(text)
      }
      if (!/[a-z]/i.test(text)) continue
      if (!/\p{Script=Arabic}/u.test(text) && ['paragraph_open','td_open','th_open'].includes(block?.type)) {
        block.attrSet('dir','ltr')
        block.attrSet('lang','en')
      } else {
        let isolated=0
        for (const child of token.children) {
          if (child.type==='html_inline') {
            if (/^<(?:bdi|code|kbd|samp)\b/i.test(child.content)) isolated++
            if (/^<\/(?:bdi|code|kbd|samp)>/i.test(child.content)) isolated=Math.max(0,isolated-1)
          }
          if (!isolated && child.type==='text') child.meta={...child.meta,mixed:true}
        }
      }
    }
  })
  md.renderer.rules.text=(tokens,i,...args)=>tokens[i].meta?.mixed
    ? mixedText(tokens[i].content,md.utils.escapeHtml)
    : renderText(tokens,i,...args)
}
