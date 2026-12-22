import type { Theme } from '@/types'

const defaultTheme: Theme = {
  // Rendered as a real <img> above h1/h2 (see renderer.ts) instead of a CSS
  // background-image: WeChat flattens background images to a white background
  // when copying into the official-account editor, which breaks dark mode.
  // The src must stay an absolute https URL so it survives the copy.
  headingLogo: {
    src: `https://women-stack-editor.vercel.app/assets/images/womenstack-logo.png`,
    alt: `WomenStack`,
    levels: [1, 2],
    // Matches the logo size in the WeChat weekly template (58x46).
    width: `58px`,
  },
  // Fixed header/footer from the WeChat weekly template, auto-added around
  // the article so editors no longer need to apply the template in WeChat.
  // Font sizes stay in em: the editor pipeline treats font-size numbers as
  // em multipliers. Image widths need width attributes for WeChat paste.
  // The WeChat account card cannot be carried by copied HTML and stays a
  // manual insertion in the backend, after this footer.
  headerHtml: [
`<p style="text-align: center; margin: 0 auto;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-header.gif" alt="WomenStack" width="578" style="display: block; width: 100%; max-width: 100%; height: auto; margin: 0 auto;" /></p>`,
// 本期看点 box from the template; replace the placeholder summary with
// this issue's highlights after copying into WeChat.
`<section style="margin: 28px 0 25px; padding: 10px 8px; border: 1px dashed #fbb90f; border-radius: 6px; background: #f7f7f7; color: #a0a0a0; line-height: 1.75; text-align: justify; letter-spacing: 1px;"><p style="margin: 0;">本期看点：</p><p style="margin: 0;">（在这里替换为本期看点内容）</p></section>`,
].join(``),
footerHtml: [
`<p style="text-align: center; margin: 20px auto 0;"><img src="https://women-stack-editor.vercel.app/assets/images/womenstack-logo.png" alt="WomenStack" width="58" style="display: block; width: 58px; max-width: 100%; height: auto; margin: 0 auto; background: transparent;" /></p>`,
`<p style="text-align: center; margin: 4px auto 1em; font-size: 1.25em; font-weight: bold; color: #000000;">写在最后</p>`,
`<p style="margin: 0.5em 0; line-height: 1.75; color: #3e3e3e;">《巫思周刊》——由 WomenStack 百栈百盛技术社群为你精心准备的全栈技术成长读物。本周刊每周为你精选优质内容，涵盖五个特色栏目：</p>`,
`<section style="margin: 0; padding: 36px 0 42px; background-image: url(https://women-stack-editor.vercel.app/assets/images/weekly-columns-bg-v4.png); background-size: 100% 100%; background-repeat: no-repeat;"><table style="margin: 0 auto; border-collapse: collapse; font-weight: bold; color: #3e3e3e; line-height: 2.375;"><tr><td style="padding: 0;">【热点资讯】</td><td style="padding: 0 0 0 18px;">聚焦行业热点和最新动态</td></tr><tr><td style="padding: 0;">【深度好文】</td><td style="padding: 0 0 0 18px;">精选优质文章和深度知识</td></tr><tr><td style="padding: 0;">【开源宝藏】</td><td style="padding: 0 0 0 18px;">推荐优质项目与实战案例</td></tr><tr><td style="padding: 0;">【提效工具】</td><td style="padding: 0 0 0 18px;">分享实用工具和提效资源</td></tr><tr><td style="padding: 0;">【灵感补给】</td><td style="padding: 0 0 0 18px;">传递书影音讯和创意灵感</td></tr></table></section>`,
`<p style="margin: 0.5em 0; line-height: 1.75; color: #3e3e3e;">期待与你一起，在严谨的技术探讨中保持开放视野，在代码之外发现更多可能性。</p>`,
`<p style="margin: 0.5em 0; line-height: 1.75; color: #3e3e3e;">我们下周见！</p>`,
// 往期精彩推荐: pill + link box measured from the template; replace the
// three placeholder titles with this issue's recommended article links.
`<p style="text-align: center; margin: 60px auto 23px;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-recommend-pill-v3.png" alt="往期精彩推荐" width="172" style="display: block; width: 172px; max-width: 100%; height: auto; margin: 0 auto; background: transparent;" /></p>`,
`<section style="margin: 0 0 24px; padding: 16px 14px; border: 2px solid #ffca00; border-radius: 12px; background: #ffffff;"><p style="margin: 16px 0; line-height: 2; color: #576b95;">往期文章标题一（替换为推荐链接）</p><p style="margin: 16px 0; line-height: 2; color: #576b95;">往期文章标题二（替换为推荐链接）</p><p style="margin: 16px 0; line-height: 2; color: #576b95;">往期文章标题三（替换为推荐链接）</p></section>`,
`<section style="margin: 0; padding: 24px 0; background: #f3f3f3; text-align: center; color: #3e3e3e;">`
+ `<p style="margin: 0; font-weight: bold; line-height: 2;"><span style="color: #f6d365; font-size: 0.5em; vertical-align: middle;">●</span> 如果你 <span style="color: #f6d365; font-size: 0.5em; vertical-align: middle;">●</span></p>`
+ `<p style="margin: 18px 0 0; line-height: 2;">想成为更好的工程师<br />想探索更多技术领域<br />想认识志同道合的伙伴<br />想获得职业发展的真诚建议<br />想解决实际工作中的技术难题<br />想用自己的文章<br />点亮更多女性的技术之路<br />共同扩大女性在技术领域的声音<br />……</p>`
+ `<p style="margin: 18px 0 0; font-size: 1.125em; font-weight: bold; line-height: 1.9;">👇欢迎扫码加入我们的社群👇</p>`
+ `<p style="text-align: center; margin: 15px auto 0;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-logo-black.png" alt="WomenStack" width="58" style="display: block; width: 58px; max-width: 100%; height: auto; margin: 0 auto; background: transparent;" /></p>`
+ `<table style="margin: 10px auto 0; border-collapse: collapse;"><tr><td style="width: 47px; padding: 0;"></td><td style="vertical-align: middle; padding: 0; background: #ffffff;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-qr.jpg" alt="社群二维码" width="210" style="display: block; width: 210px; max-width: 100%; height: auto; margin: 0;" /></td><td style="vertical-align: middle; padding: 0;"><table style="border-collapse: collapse;"><tr><td style="vertical-align: middle; padding: 0; border-left: 1px solid #3e3e3e; height: 52px;"></td><td style="vertical-align: middle; padding: 0;"><section style="background: #1e1e1e; color: #ffffff; text-align: center; width: 46px; padding: 5px 0; font-size: 0.5em; line-height: 1.5; letter-spacing: 1px;">WOMEN<br />STACK</section></td></tr></table></td></tr></table>`
+ `<p style="margin: 21px 0 0; font-size: 1.125em; font-weight: bold; line-height: 2;">或者后台私信“进群”</p>`
+ `<p style="margin: 0; font-size: 1.125em; font-weight: bold; line-height: 2;">期待你的加入！</p>`
+ `<p style="margin: 0; font-size: 0.75em; line-height: 2.2;">↓↓↓</p>`
+ `</section>`,
].join(``),
  base: {
    '--md-primary-color': `#000000`,
    'text-align': `left`,
    'line-height': `1.75`,
  },
  block: {
    container: {},
    // 一级标题
    h1: {
      'margin': `4px auto 1em`,
      'color': `hsl(var(--foreground))`,
      'font-size': `1.25em`,
      'font-weight': `bold`,
      'text-align': `center`,
    },

    h2: {
      'display': `table`,
      'padding': `0 1em`,
      // 'border-bottom': `2px solid var(--md-primary-color)`,
      'margin': `4px auto 1em`,
      'color': `hsl(var(--foreground))`,
      'font-size': `1.25em`,
      'font-weight': `bold`,
      'text-align': `center`,
    },

    // 二级标题
    h3: {
      // 'display': `table`,
      // 'padding': `0 0.2em`,
      // 'margin': `4em auto 2em`,
      // 'color': `#fff`,
      // 'background': `var(--md-primary-color)`,
      // 'font-size': `1.2em`,
      // 'font-weight': `bold`,
      // 'text-align': `center`,
      'padding-left': `8px`,
      'border-left': `6px solid var(--md-primary-color)`,
      // 'border-bottom': `1px dashed var(--md-primary-color)`,
      'margin': `2em 8px 0.75em 0`,
      'color': `hsl(var(--foreground))`,
      'font-size': `1.1em`,
      'font-weight': `bold`,
      'line-height': `1.5`,
      'letter-spacing': `0.1em`,
    },

    h4: {
      'padding-left': `8px`,
      'border-left': `3px solid var(--md-primary-color)`,
      'margin': `2em 8px 0.75em 0`,
      'color': `hsl(var(--foreground))`,
      'font-size': `1.1em`,
      'font-weight': `bold`,
      'line-height': `1.2`,
      '&::before': {
        content: `"#"`,
        position: `absolute`,
        left: `-20px`,
        color: `var(--md-primary-color)`,
        opacity: `0.5`,
      },
    },

    h5: {
      '&::before': {
        content: `"#"`,
        position: `absolute`,
        left: `-20px`,
        color: `var(--md-primary-color)`,
        opacity: `0.5`,
      },
    },

    // 五级标题
    h6: {
      'margin': `1.5em 8px 0.5em`,
      'color': `var(--md-primary-color)`,
      'font-size': `1em`,
      'font-weight': `bold`,
    },

    // 六级标题
    // h7: {
    //   'margin': `1.5em 8px 0.5em`,
    //   'font-size': `1em`,
    //   'color': `var(--md-primary-color)`,
    // },

    // 段落
    p: {
      'margin': `1.5em 8px`,
      'letter-spacing': `0.1em`,
      'color': `hsl(var(--foreground))`,
      'text-align': `justify`,
    },

    // 引用
    blockquote: {
      'font-style': `normal`,
      'padding': `0.4em`,
      'border': `1px dashed var(--md-primary-color)`,
      // 'border-left': `4px solid var(--md-primary-color)`,
      'border-radius': `6px`,
      'color': `rgba(0,0,0,0.5)`,
      'background': `var(--blockquote-background)`,
      'margin-bottom': `1em`,
      'font-size': `0.9em`,
    },

    // 引用内容
    blockquote_p: {
      'display': `block`,
      // 'font-size': `0.9em`,
      'letter-spacing': `0.1em`,
      // 'color': `hsl(var(--foreground))`,
      'color': `#A0A0A0`,
    },

    blockquote_note: {
    },

    blockquote_tip: {
    },

    blockquote_important: {
    },

    blockquote_warning: {
    },

    blockquote_caution: {
    },

    // GFM 警告块标题
    blockquote_title: {
      'display': `flex`,
      'align-items': `center`,
      'gap': `0.5em`,
      'margin-bottom': `0.5em`,
    },

    blockquote_title_note: {
      color: `#478be6`,
    },

    blockquote_title_tip: {
      color: `#57ab5a`,
    },

    blockquote_title_important: {
      color: `#986ee2`,
    },

    blockquote_title_warning: {
      color: `#c69026`,
    },

    blockquote_title_caution: {
      color: `#e5534b`,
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

    // 代码块
    code_pre: {
      'font-size': `90%`,
      'overflow-x': `auto`,
      'border-radius': `8px`,
      'padding': `1em`,
      'line-height': `1.5`,
      'margin': `10px 8px`,
    },

    // 行内代码
    code: {
      'margin': 0,
      'white-space': `nowrap`,
      'font-size': `90%`,
      'font-family': `Menlo, Operator Mono, Consolas, Monaco, monospace`,
    },

    // 图片
    image: {
      'display': `block`,
      'max-width': `100%`,
      'margin': `0.1em auto 0.5em`,
      'border-radius': `4px`,
    },

    // 有序列表
    ol: {
      'margin': `1.5em 8px`,
      'padding-left': `1.5em`,
      'margin-left': `0`,
      'color': `hsl(var(--foreground))`,
      'letter-spacing': `0.1em`,
      'text-align': `justify`,
    },

    // 无序列表
    ul: {
      'list-style': `circle`,
      'margin': `1.5em 8px`,
      'padding-left': `1.5em`,
      'margin-left': `0`,
      'color': `hsl(var(--foreground))`,
      'letter-spacing': `0.1em`,
      'text-align': `justify`,
    },

    footnotes: {
      'margin': `0.5em 8px`,
      'font-size': `80%`,
      'color': `hsl(var(--foreground))`,
    },

    figure: {
      margin: `1.5em 8px`,
      color: `hsl(var(--foreground))`,
    },

    hr: {
      'border-style': `solid`,
      'border-width': `2px 0 0`,
      'border-color': `rgba(0,0,0,0.1)`,
      '-webkit-transform-origin': `0 0`,
      '-webkit-transform': `scale(1, 0.5)`,
      'transform-origin': `0 0`,
      'transform': `scale(1, 0.5)`,
      'height': `0.4em`,
      'margin': `1.5em 0`,
    },

    block_katex: {},
  },
  inline: {
    listitem: {
      'text-indent': `-0.9em`,
      'display': `block`,
      'margin': `0.45em 0`,
      'color': `hsl(var(--foreground))`,
      'font-size': `inherit`,
      'font-family': `inherit`,
      'font-weight': `inherit`,
      'line-height': `inherit`,
      'letter-spacing': `inherit`,
      'text-align': `justify`,
    },

    codespan: {
      'font-size': `90%`,
      'color': `#FBB90F`,
      'background': `rgba(27,31,35,.05)`,
      'padding': `3px 5px`,
      'border-radius': `4px`,
      // 'word-break': `break-all`,
    },

    em: {
      'font-style': `italic`,
      'font-size': `inherit`,
    },

    link: {
      // color: `#576b95`,
      color: `#A0A0A0`,
      // 'font-size': `0.9em`,
    },

    wx_link: {
      'color': `#576b95`,
      // 'font-size': `0.9em`,
      'text-decoration': `none`,
    },

    // 字体加粗样式
    strong: {
      'color': `var(--md-primary-color)`,
      'font-weight': `bold`,
      'font-size': `inherit`,
    },

    table: {
      'border-collapse': `collapse`,
      'text-align': `center`,
      'margin': `1em 8px`,
      'color': `hsl(var(--foreground))`,
    },

    thead: {
      'background': `rgba(0, 0, 0, 0.05)`,
      'font-weight': `bold`,
      'color': `hsl(var(--foreground))`,
    },

    td: {
      'border': `1px solid #dfdfdf`,
      'padding': `0.25em 0.5em`,
      'color': `#3f3f3f`,
      'word-break': `keep-all`,
    },

    footnote: {
      'font-size': `12px`,
      'color': `hsl(var(--foreground))`,
    },

    figcaption: {
      'text-align': `center`,
      'color': `#888`,
      'font-size': `0.8em`,
    },

    inline_katex: {},
  },
}

export default defaultTheme
