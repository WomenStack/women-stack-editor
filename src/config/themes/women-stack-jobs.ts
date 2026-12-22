import { toMerged } from 'es-toolkit'
import defaultTheme from './default'
import { moreContentHtml, recruitmentHtml } from './shared-footer'

const womenStackJobs = toMerged(defaultTheme, {
  // Fixed header/footer from the WeChat 百栈职通车 template, auto-added
  // around the article. Shared pieces live in shared-footer.ts.
  headerHtml: [
`<p style="text-align: center; margin: 0 auto;"><img src="https://women-stack-editor.vercel.app/assets/images/jobs-header.png" alt="百栈职通车" width="578" style="display: block; width: 100%; max-width: 100%; height: auto; margin: 0 auto;" /></p>`,
`<p style="margin: 20px 0; line-height: 1.75; color: #3e3e3e;">在信息纷繁的时代，找工作不该是孤单的旅程。WomenStack · 百栈百盛求职专栏，陪你一起走过校招的起点，也陪你跨越社招的转折。我们用心筛选每周的优质机会，只愿你在奔赴未来的路上，少些迷茫，多些笃定。</p>`,
].join(``),
  footerHtml: [
`<p style="text-align: center; margin: 36px 0 0; line-height: 2; color: #888888; font-size: 0.875em;">作者：（填写）<br />编辑：（填写）<br />排版：（填写）</p>`,
`<p style="text-align: center; margin: 28px auto;"><span style="display: inline-block; padding: 0.5em 0.8em; border: 4px double #52b788; border-top: 6px solid #52b788; border-radius: 6px; color: #52b788; font-size: 1.3em; font-weight: bold;">分享的光｜汇聚成路标</span></p>`,
`<p style="margin: 0.5em 0; line-height: 1.75; color: #3e3e3e;">求职路上，有时机会转瞬即逝，有时陷阱暗藏其中。WomenStack · 百栈百盛想做的，是陪你一起看清、筛选、出发。</p>`,
`<p style="margin: 0.5em 0; line-height: 1.75; color: #3e3e3e;">如果你也有宝贵的面试经历，或收获了好机会，想把经验分享给更多同伴；又或者你手上有内推机会，愿意和大家一起前行，欢迎留言、私信，或加入社群与我们分享。让这个专栏不止是信息汇集，更能成为大家彼此托底、相互照亮的参考坐标。（内推请后台留言，留下公司名+内推码哦）</p>`,
moreContentHtml,
recruitmentHtml,
].join(``),
  base: {
  },
  block: {
    container: {},
    h1: {
      'font-size': `1.3em`,
      'color': `var(--md-primary-color)`,
      'border': `4px double var(--md-primary-color)`,
      'border-top': `6px solid var(--md-primary-color)`,
      'border-radius': `6px`,
      'padding': `0.5em 0.8em`,
    },

    h2: {
      'margin-top': `1em`,
      'margin-bottom': `1.5em`,
      'padding': `0.2em 1.8em 0.2em 0.8em`,
      'font-size': `1.1em`,
      'border-radius': `6px`,
      'border-top-right-radius': `100px`,
      'line-height': `1.5em`,
      'display': `block`,
      'color': `var(--md-primary-color)`,
      'text-align': `left`,
      'border-left': `2px solid color-mix(in srgb, var(--md-primary-color) 10%, transparent)`,
      'border-bottom': `8px solid color-mix(in srgb, var(--md-primary-color) 100%, transparent)`,
      'border-top': `8px solid color-mix(in srgb, var(--md-primary-color) 10%, transparent)`,
      'background': `color-mix(in srgb, var(--md-primary-color) 8%, transparent)`,
      'box-shadow': `0 8px 6px rgba(0,0,0,0.1)`,
    },

    h3: {
      'padding': `0.5em 1.5em 0.5em 0.5em`,
      'display': `inline-block`,
      'font-size': `1em`,
      'border-radius': `6px`,
      'border-top-right-radius': `100px`,
      'box-shadow': `0 6px 6px rgba(0,0,0,0.1)`,
      'background': `var(--md-primary-color)`,
      'border-top': `8px solid color-mix(in srgb, #fff 50%, transparent)`,
      'color': `white`,
      'margin-top': `1em`,
      'margin-bottom': `0em`,
    },

    h4: {
      'font-size': `1em`,
    },

    h5: {
      'border-radius': `6px`,
    },

    h6: {
      'border-radius': `6px`,
    },

    blockquote: {
      'font-style': `italic`,
      'padding': `1em 1em 1em 2em`,
      'color': `rgba(0,0,0,0.6)`,
      'border-bottom': `0.2px solid rgba(0, 0, 0, 0.04)`,
      'border-top': `0.2px solid rgba(0, 0, 0, 0.04)`,
      'border-right': `0.2px solid rgba(0, 0, 0, 0.04)`,
      'text-align': `left`,
    },

    blockquote_p: {
      'text-align': `left`,
    },

    blockquote_note: {
      'font-style': `italic`,
    },

    blockquote_tip: {
      'font-style': `italic`,
    },

    blockquote_important: {
      'font-style': `italic`,
    },

    blockquote_warning: {
      'font-style': `italic`,
    },

    blockquote_caution: {
      'font-style': `italic`,
    },

    blockquote_title: {
    },

    blockquote_title_note: {

    },

    blockquote_title_tip: {
    },

    blockquote_title_important: {
    },

    blockquote_title_warning: {
    },

    blockquote_title_caution: {
    },

    blockquote_p_note: {
    },

    blockquote_p_tip: {
    },

    blockquote_p_important: {
    },

    blockquote_p_warning: {
    },

    blockquote_p_caution: {
    },

    code_pre: {
      border: `1px solid rgba(0, 0, 0, 0.04)`,
    },

    code: {
      'font-family': `'Fira Code', Menlo, Operator Mono, Consolas, Monaco, monospace`,
    },

    image: {
      'border-radius': `8px`,
      'border': `1px solid rgba(0, 0, 0, 0.04)`,
    },

    ol: {
      'padding-left': `1.5em`,
    },

    ul: {
      'list-style': `none`,
      'padding-left': `1.5em`,
    },

    hr: {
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
  },
})
export default womenStackJobs
