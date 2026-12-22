import { toMerged } from 'es-toolkit'
import defaultTheme from './default'
import { headerGifHtml, moreContentHtml, recruitmentHtml } from './shared-footer'

const graceTheme = toMerged(defaultTheme, {
  // Fixed header/footer from the WeChat daily-article template, auto-added
  // around the article. Font sizes stay in em (editor pipeline treats
  // font-size numbers as em multipliers); image widths need width
  // attributes for WeChat paste. The account card stays a manual insertion.
  headerHtml: [
headerGifHtml,
].join(``),
  footerHtml: [
// 更多精彩内容 block measured from the daily template; replace the three
// placeholder titles with this article's recommended links.
`<section style="margin: 36px 0 37px; padding: 2px 0 6px 21px; border-left: 1px solid #5c7f5d;"><p style="margin: 0; font-size: 1.25em; font-weight: bold; color: #3e3e3e; line-height: 1.4;">更多精彩内容<span style="float: right; color: #f09000; font-size: 0.6em; line-height: 1;">▼<br />▼</span></p><p style="margin: 0; font-size: 1.25em; font-weight: bold; color: #3e3e3e; line-height: 1.4;">点击下方链接继续阅读</p><p style="margin: 31px 0 0; line-height: 1.75; color: #576b95;">往期文章标题一（替换为推荐链接）</p><p style="margin: 20px 0 0; line-height: 1.75; color: #576b95;">往期文章标题二（替换为推荐链接）</p><p style="margin: 20px 0 0; line-height: 1.75; color: #576b95;">往期文章标题三（替换为推荐链接）</p></section>`,
recruitmentHtml
].join(``),
  base: {
  },
  block: {
    'container': {},
    'h1': {
      'padding': `0.5em 1em`,
      'border-bottom': `2px solid var(--md-primary-color)`,
      'font-size': `1.4em`,
      'text-shadow': `2px 2px 4px rgba(0,0,0,0.1)`,
    },

    'h2': {
      'padding': `0.3em 1em`,
      'border-radius': `8px`,
      'font-size': `1.3em`,
      'box-shadow': `0 4px 6px rgba(0,0,0,0.1)`,
    },

    'h3': {
      'padding-left': `12px`,
      'font-size': `1.2em`,
      'border-left': `4px solid var(--md-primary-color)`,
      'border-bottom': `1px dashed var(--md-primary-color)`,
    },

    'h4': {
      'font-size': `1.1em`,
    },

    'h5': {
      'font-size': `1em`,
    },

    'h6': {
      'font-size': `1em`,
    },

    'p': {
    },

    'blockquote': {
      'font-style': `italic`,
      'padding': `1em 1em 1em 2em`,
      'border-left': `4px solid var(--md-primary-color)`,
      'border-radius': `6px`,
      'color': `rgba(0,0,0,0.6)`,
      'box-shadow': `0 4px 6px rgba(0,0,0,0.05)`,
      'margin-bottom': `1em`,
    },

    'blockquote_p': {
      'display': `block`,
      // 'font-size': `0.9em`,
      'letter-spacing': `0.1em`,
      // 'color': `hsl(var(--foreground))`,
      'color': `#A0A0A0`,
    },

    'markdown-alert': {
      'font-style': `italic`,
    },

    'code_pre': {
      'box-shadow': `inset 0 0 10px rgba(0,0,0,0.05)`,
    },

    'code': {
      'font-family': `'Fira Code', Menlo, Operator Mono, Consolas, Monaco, monospace`,
    },

    'image': {
      'border-radius': `8px`,
      'box-shadow': `0 4px 8px rgba(0,0,0,0.1)`,
    },

    'ol': {
      'padding-left': `1.5em`,
    },

    'ul': {
      'list-style': `none`,
      'padding-left': `1.5em`,
    },

    'footnotes': {

    },

    'figure': {

    },

    'hr': {
      height: `1px`,
      border: `none`,
      margin: `2em 0`,
      background: `linear-gradient(to right, rgba(0,0,0,0), rgba(0,0,0,0.1), rgba(0,0,0,0))`,
    },
  },
  inline: {
    listitem: {
      margin: `0.5em 8px`,
    },

    codespan: {
    },

    em: {
    },

    link: {
    },

    wx_link: {
    },

    strong: {
    },

    table: {
      'border-collapse': `separate`,
      'border-spacing': `0`,
      'border-radius': `8px`,
      'margin': `1em 8px`,
      'color': `hsl(var(--foreground))`,
      'box-shadow': `0 4px 6px rgba(0,0,0,0.1)`,
      'overflow': `hidden`,
    },

    thead: {
      color: `#fff`,
    },

    td: {
      padding: `0.5em 1em`,
    },

    footnote: {
      color: `rgba(0,0,0,0.5)`,
    },

    figcaption: {

    },
  },
})

export default graceTheme
