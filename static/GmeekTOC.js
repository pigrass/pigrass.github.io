/* GmeekTOC —— 本地修改版（基于官方 plugins/GmeekTOC.js）
 * 改动：
 *  1. 定位由 left:50% + transform 改为 right:max(2vw, calc((100vw - 1400px)/2))
 *  2. 目录可折叠（点标题开合，localStorage 记忆状态）
 *  3. 小屏 / 中等屏不再插入正文流，改为右下角浮动按钮，点开为浮层面板
 *  4. 无标题文章不再因 .toc-end 为 null 而在滚动时报错
 */
function createTOC() {
    var tocElement = document.createElement('div');
    tocElement.className = 'toc';
    var contentContainer = document.getElementById('content');
    if (!contentContainer) return;

    const headings = contentContainer.querySelectorAll('h1, h2, h3, h4, h5, h6');
    if (headings.length === 0) return;  // 没有标题元素则不创建 TOC

    tocElement.insertAdjacentHTML('afterbegin', '<div class="toc-title">文章目录 <span class="toc-arrow">▾</span></div>');

    headings.forEach(heading => {
        if (!heading.id) {
            heading.id = heading.textContent.trim().replace(/\s+/g, '-').toLowerCase();
        }
        const link = document.createElement('a');
        link.href = '#' + heading.id;
        link.textContent = heading.textContent;
        link.className = 'toc-link';
        link.style.paddingLeft = `${(parseInt(heading.tagName.charAt(1)) - 1) * 10}px`;
        tocElement.appendChild(link);
    });

    tocElement.insertAdjacentHTML('beforeend', '<a class="toc-end" onclick="window.scrollTo({top:0,behavior: \'smooth\'});">Top</a>');
    contentContainer.prepend(tocElement);

    // 折叠状态：宽屏默认展开，浮动按钮模式（<1800px）默认收起
    var saved = null;
    try { saved = localStorage.getItem('gmeek-toc-collapsed'); } catch (e) {}
    setCollapsed(tocElement, saved === null ? isFloatMode() : saved === '1');

    tocElement.querySelector('.toc-title').addEventListener('click', function () {
        setCollapsed(tocElement, !tocElement.classList.contains('collapsed'));
    });
    tocElement.querySelectorAll('.toc-link').forEach(function (a) {
        a.addEventListener('click', function () {
            if (isFloatMode()) setCollapsed(tocElement, true);  // 浮层点完自动收起
        });
    });
}

function isFloatMode() {
    return window.matchMedia('(max-width: 1799px)').matches;
}

function setCollapsed(el, collapsed) {
    el.classList.toggle('collapsed', collapsed);
    var arrow = el.querySelector('.toc-arrow');
    if (arrow) arrow.textContent = collapsed ? '▸' : '▾';
    try { localStorage.setItem('gmeek-toc-collapsed', collapsed ? '1' : '0'); } catch (e) {}
}

document.addEventListener("DOMContentLoaded", function() {
    createTOC();
    var css = `
    .toc {
        position:fixed;
        top:130px;
        right:max(2vw, calc((100vw - 1400px)/2));
        left:auto;
        transform:none;
        width:200px;
        border: 1px solid #e1e4e8;
        border-radius: 6px;
        padding: 10px;
        overflow-y: auto;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        max-height: 70vh;
        background: var(--color-canvas-default, #fff);
        z-index: 100;
    }
    .toc-title{
        font-weight: bold;
        text-align: center;
        border-bottom: 1px solid #ddd;
        padding-bottom: 8px;
        cursor: pointer;
        user-select: none;
    }
    .toc-arrow{ font-size:12px; opacity:.7; }
    .toc-end{
        font-weight: bold;
        text-align: center;
        cursor: pointer;
        visibility: hidden;
    }
    .toc a {
        display: block;
        color: var(--color-diff-blob-addition-num-text);
        text-decoration: none;
        padding: 5px 0;
        font-size: 14px;
        line-height: 1.5;
        border-bottom: 1px solid #e1e4e8;
    }
    .toc a:last-child { border-bottom: none; }
    .toc a:hover { background-color:var(--color-select-menu-tap-focus-bg); }

    /* 折叠：桌面端只留标题条 */
    .toc.collapsed{ width:110px; max-height:none; overflow:visible; padding:8px; }
    .toc.collapsed .toc-title{ border-bottom:none; padding-bottom:0; }
    .toc.collapsed .toc-link, .toc.collapsed .toc-end{ display:none; }

    /* 中等屏 / 小屏：右下角浮动按钮，展开后为浮层面板 */
    @media (max-width: 1799px) {
        .toc{
            top:auto; bottom:24px; right:24px;
            width:auto; max-height:none; overflow:visible;
            border-radius:24px; padding:0;
        }
        .toc.collapsed{
            width:44px; height:44px; padding:0; border-radius:50%;
            display:flex; align-items:center; justify-content:center;
        }
        .toc.collapsed .toc-title{ font-size:0; padding:0; border:none; }
        .toc.collapsed .toc-arrow{ display:inline; font-size:18px; opacity:1; }
        .toc:not(.collapsed){
            width:min(260px, 80vw); max-height:60vh; overflow-y:auto;
            border-radius:8px; padding:10px; bottom:76px;
        }
    }
    /* 超小屏：按钮与浮层再收紧，正文保持满宽 */
    @media (max-width: 480px) {
        .toc{ right:16px; bottom:16px; }
        .toc:not(.collapsed){ width:min(240px, 84vw); bottom:68px; max-height:55vh; }
        .toc-end{ display:none !important; }
    }`;

    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    window.onscroll = function() {
        const backToTopButton = document.querySelector('.toc-end');
        if (!backToTopButton) return;
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            backToTopButton.style = "visibility: visible;";
        } else {
            backToTopButton.style = "visibility: hidden;";
        }
    };

    console.log("\n %c GmeekTOC Plugins (local, collapsible) https://github.com/Meekdai/Gmeek \n","padding:5px 0;background:#C333D0;color:#fff");
});
