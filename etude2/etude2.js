/* etude2.js */

const CANVAS_W = 380;
const CANVAS_H = 380;

const RUSSIAN_VERSES = [
    'С Рождеством.', 
    'Ибо младенец родился нам...', 
    'Сын дан нам.', 
    'владычество на раменах Его.', 
    'и нарекут имя Ему...', 
    'Чудный.', 
    'Советник.', 
    'Бог крепкий.', 
    'Отец вечности.', 
    'Князь мира.'
];
const KOREAN_VERSES = [
    '크리스마스가 온다.', 
    '한 아기가 태어났으니', 
    '우리에게 주신 아들이다', 
    '그가 우리의 통치자가 되실 것이니', 
    '그 이름은...', 
    '위대(Wonderful)', 
    '스승(Counselor)', 
    '전능하신 하나님(The mighty God)', 
    '영원히 계시는 아버지(The everlasting Father)', 
    '평화의 왕(The Prince of Peace)이라 하리라'
]

var canvas = null;
var ctx = null;
var generation = 0;
var prevDt = 0;

function redraw() {
    const now = new Date().getTime();

    if (now - prevDt > 320) {
        const r1 = 100 + Math.floor(30 * Math.cos(0.3 * generation));
        const r2 = 280 + Math.floor(80 * Math.sin(0.8 * generation));
        const grad = ctx.createRadialGradient(
            CANVAS_W / 2, CANVAS_H / 2, r1, 
            CANVAS_W / 2, CANVAS_H / 2, r2);
        grad.addColorStop(0, 'rgb(128, 128, 64)');
        grad.addColorStop(0.2, 'rgb(64, 128, 64)');
        grad.addColorStop(1, 'rgb(32, 32, 32)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0,   
                     CANVAS_W, CANVAS_H);
        /* some setup for Korean text rendering. */
        ctx.font = '12px monospace';
        ctx.textBaseline = 'top';
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgb(255, 255, 255)';
        for (var i = 0; i < RUSSIAN_VERSES.length; i++) {
            const rus = RUSSIAN_VERSES[i];
            const kor = KOREAN_VERSES[i];
            /* centered */
            const rx = Math.floor((CANVAS_W - (rus.length * GLYPH_SZ)) / 2);
            const ry = 64 + i * (GLYPH_SZ + 13);

            drawRussianTextAt(rx, ry, rus);
            ctx.fillText(kor, 
                         CANVAS_W / 2, ry + 14);
        }

        generation++;
        prevDt = now;
    }
    window.requestAnimationFrame(redraw);
}

function init() {
    canvas = document.getElementById('canvas');
    canvas.width  = CANVAS_W;
    canvas.height = CANVAS_H;
    ctx = canvas.getContext('2d');
    redraw();
}

