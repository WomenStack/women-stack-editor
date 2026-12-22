import { toMerged } from 'es-toolkit'
import defaultTheme from './default'

const graceTheme = toMerged(defaultTheme, {
  // Fixed header/footer from the WeChat daily-article template, auto-added
  // around the article. Font sizes stay in em (editor pipeline treats
  // font-size numbers as em multipliers); image widths need width
  // attributes for WeChat paste. The account card stays a manual insertion.
  headerHtml: [
`<p style="text-align: center; margin: 0 auto 24px;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-header.gif" alt="WomenStack" width="578" style="display: block; width: 100%; max-width: 100%; height: auto; margin: 0 auto;" /></p>`,
].join(``),
  footerHtml: [
// 更多精彩内容 block measured from the daily template; replace the three
// placeholder titles with this article's recommended links.
`<section style="margin: 36px 0 37px; padding: 2px 0 6px 21px; border-left: 1px solid #5c7f5d;"><p style="margin: 0; font-size: 1.25em; font-weight: bold; color: #3e3e3e; line-height: 1.4;">更多精彩内容<span style="float: right; color: #f09000; font-size: 0.6em; line-height: 1;">▼<br />▼</span></p><p style="margin: 0; font-size: 1.25em; font-weight: bold; color: #3e3e3e; line-height: 1.4;">点击下方链接继续阅读</p><p style="margin: 31px 0 0; line-height: 1.75; color: #576b95;">往期文章标题一（替换为推荐链接）</p><p style="margin: 20px 0 0; line-height: 1.75; color: #576b95;">往期文章标题二（替换为推荐链接）</p><p style="margin: 20px 0 0; line-height: 1.75; color: #576b95;">往期文章标题三（替换为推荐链接）</p></section>`,
`<section style="margin: 0; padding: 24px 0; background: #f3f3f3; text-align: center; color: #3e3e3e;">`
+ `<p style="margin: 0; font-weight: bold; line-height: 2;"><span style="color: #f6d365; font-size: 0.5em; vertical-align: middle;">●</span> 如果你 <span style="color: #f6d365; font-size: 0.5em; vertical-align: middle;">●</span></p>`
+ `<p style="margin: 18px 0 0; line-height: 2;">想成为更好的工程师<br />想探索更多技术领域<br />想认识志同道合的伙伴<br />想获得职业发展的真诚建议<br />想解决实际工作中的技术难题<br />想用自己的文章<br />点亮更多女性的技术之路<br />共同扩大女性在技术领域的声音<br />……</p>`
+ `<p style="margin: 18px 0 0; font-size: 1.125em; font-weight: bold; line-height: 1.9;">👇欢迎扫码加入我们的社群👇</p>`
+ `<p style="text-align: center; margin: 15px auto 0;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-logo-black.png" alt="WomenStack" width="58" style="display: block; width: 58px; max-width: 100%; height: auto; margin: 0 auto; background: transparent;" /></p>`
+ `<p style="text-align: center; margin: 10px auto 0;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-spacer.png" alt="" width="47" style="display: inline-block; width: 47px; height: auto; vertical-align: middle; margin: 0;" /><img src="https://women-stack-editor.vercel.app/assets/images/weekly-qr.jpg" alt="社群二维码" width="210" style="display: inline-block; width: 210px; max-width: 100%; height: auto; vertical-align: middle; margin: 0;" /><img src="https://women-stack-editor.vercel.app/assets/images/weekly-line-badge-v2.png" alt="" width="47" style="display: inline-block; width: 47px; height: auto; vertical-align: middle; margin: 0;" /></p>`
+ `<p style="margin: 21px 0 0; font-size: 1.125em; font-weight: bold; line-height: 2;">或者后台私信“进群”</p>`
+ `<p style="margin: 0; font-size: 1.125em; font-weight: bold; line-height: 2;">期待你的加入！</p>`
+ `<p style="margin: 16px 0 0; font-size: 1.125em; font-weight: bold; line-height: 1; letter-spacing: 2px;">↓↓↓</p>`
+ `</section>`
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
