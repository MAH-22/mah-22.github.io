/* 发邮件分步引导
   用法：页面里任何 a[href^="mailto:"] 点击都会自动走这里，
   也可以直接调用 openMailGuide({ subject, body }) */
(function () {
    var MAIL = 'suyulin1596@gmail.com';
    var step = 0;
    var cfg = {};
    var root = null;

    var STEPS = [
        {
            title: '点「准备完毕」',
            desc: '先把收件人、主题和正文都填好。',
            html:
                '<div class="mg-phone"><div class="mg-card">' +
                '<b>用邮箱投稿</b>' +
                '<p>手机上会打开你装过的邮件 App，正文已经帮你写好。</p>' +
                '<div class="mg-addr">' + MAIL + '</div>' +
                '<div class="mg-actions">' +
                '<span class="mg-btn ghost">再想想</span>' +
                '<span class="mg-btn solid mg-hot">准备完毕</span>' +
                '</div></div></div>'
        },
        {
            title: '选 QQ 邮箱',
            desc: '系统会问用什么打开，选第一个「通过邮件发送」。',
            html:
                '<div class="mg-phone"><div class="mg-sheet">' +
                '<div class="mg-sheet-title">打开方式</div>' +
                '<div class="mg-apps">' +
                '<div class="mg-app hot"><i class="mg-hot">✉</i><b>QQ 邮箱</b><span>通过邮件发送</span></div>' +
                '<div class="mg-app"><i>✉</i><b>QQ 邮箱</b><span>保存到记事本</span></div>' +
                '<div class="mg-app"><i>G</i><b>Gmail</b></div>' +
                '<div class="mg-app"><i>✉</i><b>邮件</b></div>' +
                '</div></div></div>'
        },
        {
            title: '检查并发送',
            desc: '内容已经填好，看完点右上角「发送」就投过来了。',
            html:
                '<div class="mg-phone"><div class="mg-compose">' +
                '<div class="mg-comp-head"><span>取消</span><b>写邮件</b><span class="mg-send mg-hot">发送</span></div>' +
                '<div class="mg-field"><label>收件人</label><span>' + MAIL + '</span></div>' +
                '<div class="mg-field"><label>主题</label><span class="mg-typing">ZDYZ Unofficial 投稿</span></div>' +
                '<div class="mg-body mg-typing">（写在这里）\n\n——\n投稿人（可匿名）：</div>' +
                '</div></div>'
        }
    ];

    function esc(s) {
        return String(s || '').replace(/[&<>"]/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
        });
    }

    function build() {
        var el = document.createElement('div');
        el.className = 'mg';
        el.innerHTML =
            '<div class="mg-mask" data-close></div>' +
            '<div class="mg-panel" role="dialog" aria-modal="true" aria-labelledby="mgTitle">' +
            '<div class="mg-handle"></div>' +
            '<div class="mg-head"><b id="mgTitle">用邮箱投稿</b>' +
            '<button class="mg-close" type="button" data-close aria-label="关闭">×</button></div>' +
            '<div class="mg-progress">' + STEPS.map(function () { return '<i></i>'; }).join('') + '</div>' +
            '<div class="mg-stage"></div>' +
            '<div class="mg-foot">' +
            '<button class="btn ghost" type="button" id="mgPrev">上一步</button>' +
            '<button class="btn primary" type="button" id="mgNext">下一步</button>' +
            '</div>' +
            '<p class="mg-hint">没装 QQ 邮箱？选 Gmail 或系统「邮件」也行，' +
            '<button type="button" id="mgCopy">复制地址</button></p>' +
            '</div>';
        document.body.appendChild(el);
        root = el;

        el.addEventListener('click', function (e) {
            if (e.target.hasAttribute('data-close')) close();
        });

        el.querySelector('#mgPrev').addEventListener('click', function () {
            if (step > 0) { step--; paint(); }
        });

        el.querySelector('#mgNext').addEventListener('click', function () {
            if (step < STEPS.length - 1) { step++; paint(); }
            else { send(); }
        });

        el.querySelector('#mgCopy').addEventListener('click', function () {
            var done = function () {
                var b = el.querySelector('#mgCopy');
                var t = b.textContent;
                b.textContent = '已复制';
                setTimeout(function () { b.textContent = t; }, 1400);
            };
            if (navigator.clipboard) navigator.clipboard.writeText(MAIL).then(done).catch(done);
            else done();
        });

        document.addEventListener('keydown', onKey);
        return el;
    }

    function onKey(e) {
        if (!root || root.hidden) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') { if (step < STEPS.length - 1) { step++; paint(); } }
        if (e.key === 'ArrowLeft') { if (step > 0) { step--; paint(); } }
    }

    function paint() {
        var s = STEPS[step];

        root.querySelectorAll('.mg-progress i').forEach(function (i, idx) {
            i.classList.toggle('on', idx <= step);
        });

        var stage = root.querySelector('.mg-stage');
        stage.innerHTML =
            '<p class="mg-caption">' + esc(s.title) + '<small>' + esc(s.desc) + '</small></p>' + s.html;

        root.querySelector('#mgPrev').disabled = step === 0;
        root.querySelector('#mgNext').textContent = step === STEPS.length - 1 ? '打开邮箱' : '下一步';
    }

    function send() {
        var subject = encodeURIComponent(cfg.subject || 'ZDYZ Unofficial 投稿');
        var body = encodeURIComponent(cfg.body || '（写在这里）\n\n——\n投稿人（可匿名）：');
        location.href = 'mailto:' + (cfg.to || MAIL) + '?subject=' + subject + '&body=' + body;
    }

    function open(opts) {
        cfg = opts || {};
        step = 0;
        if (!root) build();
        root.hidden = false;
        document.body.style.overflow = 'hidden';
        paint();
        requestAnimationFrame(function () { root.classList.add('show'); });
    }

    function close() {
        if (!root) return;
        root.classList.remove('show');
        document.body.style.overflow = '';
        setTimeout(function () { root.hidden = true; }, 260);
    }

    window.openMailGuide = open;

    /* 页面里所有 mailto 链接统一走引导 */
    document.addEventListener('click', function (e) {
        var a = e.target.closest ? e.target.closest('a[href^="mailto:"]') : null;
        if (!a) return;
        e.preventDefault();
        var href = a.getAttribute('href');
        var q = href.indexOf('?');
        var subject = '';
        var body = '';
        if (q > -1) {
            href.slice(q + 1).split('&').forEach(function (kv) {
                var p = kv.split('=');
                if (p[0] === 'subject') subject = decodeURIComponent(p[1] || '');
                if (p[0] === 'body') body = decodeURIComponent(p[1] || '');
            });
        }
        open({ subject: subject, body: body });
    });
})();
