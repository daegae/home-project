/* etude3.js */

const CANVAS_W = 480;
const CANVAS_H = 130;

var canvas = null;
var ctx = null;
var decorationText = '';
var generation = 0;
var prevDt = 0;
var animId = null;

function doDecoration() {
    decorationText = document.getElementById('txt-decoration').value;
    ctx.fillStyle = 'rgb(230, 230, 230)';
    ctx.fillRect(0, 40, CANVAS_W, 46);
    generation = 0;
    prevDt = 0;
    animate();
}

function animate() {
    const now = new Date().getTime();

    if (now - prevDt > 320) {
        drawRussianTextWithSesameSeedsAt(10, 43, decorationText, generation);

        generation++;
        prevDt = now;
    }
    if (generation > 8) {
        /* is finishing the animation */
        window.cancelAnimationFrame(animId);
    } else {
        animId = window.requestAnimationFrame(animate);
    }
}

function init() {
    canvas = document.getElementById('canvas');
    canvas.width  = CANVAS_W;
    canvas.height = CANVAS_H;
    ctx = canvas.getContext('2d');
    /* draw the cake base without a decoration. */
    ctx.fillStyle = 'rgb(128, 128, 128)';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.font = '21px serif';
    ctx.textBaseline = 'top';
    ctx.textAlign = 'left';
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText('\ud83d\udc69 엄마, 난 성심당 시루케이크를 먹고 싶다', 
                 10, 10);
    ctx.fillStyle = 'rgb(0, 0, 0)';
    ctx.fillText('\ud83d\udc75 엄마표 케이크 잘 드세요~', 
                 10, 100);

    doDecoration();
}

