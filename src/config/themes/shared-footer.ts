// Shared fixed header/footer pieces for the WomenStack themes (weekly,
// daily/grace, jobs). Edit here once; every theme importing these picks the
// change up. Font sizes stay in em: the editor pipeline treats font-size
// numbers as em multipliers. Image widths need width attributes so WeChat
// paste keeps sizes. The WeChat account card cannot be carried by copied
// HTML and stays a manual insertion in the backend, after the footer.

// Orange animated banner used by the weekly and daily templates.
export const headerGifHtml = `<p style="text-align: center; margin: 0 -8px 24px;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-header.gif" alt="WomenStack" width="578" style="display: block; width: 100%; max-width: 100%; height: auto; margin: 0 auto;" /></p>`

// 更多精彩内容 block (daily + jobs); replace the three placeholder titles
// with this article's recommended links after copying into WeChat.
export const moreContentHtml = `<section style="margin: 36px 0 37px; padding: 2px 0 6px 21px; border-left: 1px solid #5c7f5d;"><p style="margin: 0; font-size: 1.25em; font-weight: bold; color: #3e3e3e; line-height: 1.4;">更多精彩内容<img src="https://women-stack-editor.vercel.app/assets/images/more-chevron.png" alt="" width="21" style="float: right; width: 21px; max-width: 100%; height: auto; margin: 2px 16px 0 0; background: transparent;" /></p><p style="margin: 0; font-size: 1.25em; font-weight: bold; color: #3e3e3e; line-height: 1.4;">点击下方链接继续阅读</p><p style="margin: 31px 0 0; line-height: 1.75; color: #576b95;">往期文章标题一（替换为推荐链接）</p><p style="margin: 20px 0 0; line-height: 1.75; color: #576b95;">往期文章标题二（替换为推荐链接）</p><p style="margin: 20px 0 0; line-height: 1.75; color: #576b95;">往期文章标题三（替换为推荐链接）</p></section>`

// Grey recruitment block + QR row + private-message lines, identical in all
// three templates. The QR stays its own image so editors can swap in the
// current group QR in the WeChat backend.
export const recruitmentHtml = `<section style="margin: 0; padding: 24px 0; background: #f3f3f3; text-align: center; color: #3e3e3e;">`
+ `<p style="margin: 0; font-weight: bold; line-height: 2;"><span style="color: #f6d365; font-size: 0.5em; vertical-align: middle;">●</span> 如果你 <span style="color: #f6d365; font-size: 0.5em; vertical-align: middle;">●</span></p>`
+ `<p style="margin: 18px 0 0; line-height: 2;">想成为更好的工程师<br />想探索更多技术领域<br />想认识志同道合的伙伴<br />想获得职业发展的真诚建议<br />想解决实际工作中的技术难题<br />想用自己的文章<br />点亮更多女性的技术之路<br />共同扩大女性在技术领域的声音<br />……</p>`
+ `<p style="margin: 18px 0 0; font-size: 1.125em; font-weight: bold; line-height: 1.9;">👇欢迎扫码加入我们的社群👇</p>`
+ `<p style="text-align: center; margin: 15px auto 0;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-logo-black.png" alt="WomenStack" width="58" style="display: block; width: 58px; max-width: 100%; height: auto; margin: 0 auto; background: transparent;" /></p>`
+ `<p style="text-align: center; margin: 10px auto 0;"><img src="https://women-stack-editor.vercel.app/assets/images/weekly-spacer.png" alt="" width="47" style="display: inline-block; width: 47px; height: auto; vertical-align: middle; margin: 0;" /><img src="https://women-stack-editor.vercel.app/assets/images/weekly-qr.jpg" alt="社群二维码" width="210" style="display: inline-block; width: 210px; max-width: 100%; height: auto; vertical-align: middle; margin: 0;" /><img src="https://women-stack-editor.vercel.app/assets/images/weekly-line-badge-v2.png" alt="" width="47" style="display: inline-block; width: 47px; height: auto; vertical-align: middle; margin: 0;" /></p>`
+ `<p style="margin: 21px 0 0; font-size: 1.125em; font-weight: bold; line-height: 2;">或者后台私信“进群”</p>`
+ `<p style="margin: 0; font-size: 1.125em; font-weight: bold; line-height: 2;">期待你的加入！</p>`
+ `<p style="margin: 16px 0 0; font-size: 1.125em; font-weight: bold; line-height: 1; letter-spacing: 2px;">↓↓↓</p>`
+ `</section>`

// Author/editor/layout credits, identical in all three templates; replace
// the placeholder names each issue. Measured from published articles:
// 15px (0.9375em), #888888, centred, full-width colon.
export const creditsHtml = `<section style="margin: 40px 0 36px; text-align: center; color: #888888; font-size: 0.9375em; line-height: 1.9;"><p style="margin: 0;">作者：名字</p><p style="margin: 0;">编辑：名字</p><p style="margin: 0;">排版：名字</p></section>`
