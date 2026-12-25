/* untitled1.js */

const CANVAS_W = 320;
const CANVAS_H = 320;

var canvas = null;
var ctx = null;
var chrIdx = 0;
var generation = 0;
var prevDt = 0;

function drawPictFor(glyph) {
    var emoji = '';
    var word = '';

    switch (glyph) {
        case AH:
            emoji = '\ud83c\udf49';
            word = 'арбуз';
            break;
        case BEH:
            emoji = '\ud83d\udc3f\ufe0f';
            word = 'белка';
            break;
        case VEH:
            emoji = '\ud83c\udf47';
            word = 'виноград';
            break;
        case GEH:
            emoji = '\ud83c\udf44';
            word = 'гриб';
            break;
        case DEH:
            emoji = '\ud83c\udfe0';
            word = 'дом';
            break;
        case YEH:
            emoji = '\ud83e\udd9d';
            word = 'енот';
            break;
        case YO:
            emoji = '\ud83e\udd94';
            word = 'ёж';
            break;
        case ZHEH:
            emoji = '\ud83e\udd92';
            word = 'жираф';
            break;
        case ZEH:
            emoji = '\ud83d\udc07';
            word = 'заяц';
            break;
        case EE:
            emoji = '\ud83e\udd83';
            word = 'индюк';
            break;
        case EE_K:
            emoji = '\ud83e\uddf4';
            word = 'йод';
            break;
        case KAH:
            emoji = '\ud83c\udf35';
            word = 'кактус';
            break;
        case EHL:
            emoji = '\ud83d\udc38';
            word = 'лягушка';
            break;
        case EHM:
            emoji = '\u26bd';
            word = 'мяч';
            break;
        case EHN:
            emoji = '\ud83e\uddf5';
            word = 'нитки';
            break;
        case OH:
            emoji = '\ud83d\udc53';
            word = 'очки';
            break;
        case PEH:
            emoji = '\ud83d\udc27';
            word = 'пингвин';
            break;
        case EHR:
            emoji = '\ud83d\ude80';
            word = 'ракета';
            break;
        case EHS:
            emoji = '\ud83c\udf1e';
            word = 'солнце';
            break;
        case TEH:
            emoji = '\ud83c\udf82';
            word = 'торт';
            break;
        case OO:
            emoji = '\ud83d\udc0c';
            word = 'улитка';
            break;
        case EHF:
            emoji = '\ud83d\udd26';
            word = 'фонарь';
            break;
        case KHAH:
            emoji = '\ud83e\udd56';
            word = 'хлеб';
            break;
        case TSEH:
            emoji = '\ud83d\udc23';
            word = 'цыплёнок';
            break;
        case CHEH:
            emoji = '\u231a';
            word = 'часы';
            break;
        case SHAH:
            emoji = '\ud83d\udfe1';
            word = 'шар';
            break;
        case SCHYAH:
            emoji = '\ud83e\udea5';
            word = 'щетка';
            break;
        case HARD:
            emoji = '\ud83d\udeaa';
            word = 'подъезд';
            break;
        case I:
            emoji = '\ud83e\uddc0';
            word = 'сыр';
            break;
        case SOFT:
            emoji = '\ud83d\ude92';
            word = 'огонь';
            break;
        case EH:
            emoji = '\ud83e\ude8f';
            word = 'экскаватор';
            break;
        case YOO:
            emoji = '\ud83c\udf00';
            word = 'юла';
            break;
        case YAH:
            emoji = '\ud83c\udf4e';
            word = 'яблоко';
            break; 
        default:
            emoji = '?';
            word = 'word';
            break;
    }
    ctx.textBaseline = 'bottom';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgb(255, 0, 255)';
    ctx.font = '48px monospace';
    ctx.fillText(emoji, CANVAS_W / 2, CANVAS_H - 64);
    ctx.font = '32px serif';
    ctx.fillText(word, CANVAS_W / 2, CANVAS_H - 34);
}

function redraw() {
    const cls = function() {
        ctx.fillStyle = 'rgb(210, 210, 210)';
        ctx.fillRect(0, 0,   
                     CANVAS_W, CANVAS_H);
    };
    const now = new Date().getTime();

    if (now - prevDt > 320) {
        var glyph_sz = 0;
        var draw_pict = false;

        cls();
        if (generation < 8) {
            glyph_sz = 1.9 * (generation + 1);
        }
        if (generation >= 8 && generation < 12) {
            glyph_sz = 1.9 * (8 + 1);
            draw_pict = true;
        }
        drawGlyphTile(GLYPHS[chrIdx], CANVAS_W / 2, CANVAS_H / 2, glyph_sz);
        if (draw_pict) {
            drawPictFor(GLYPHS[chrIdx]);
        }
        if (generation >= 12) {
            generation = 0;
            chrIdx = Math.floor(GLYPHS.length * Math.random());
        } else {
            generation++;
        }
        prevDt = now;
    }
    window.requestAnimationFrame(redraw);
}

function init() {
    canvas = document.getElementById('canvas');
    canvas.width  = CANVAS_W;
    canvas.height = CANVAS_H;
    ctx = canvas.getContext('2d');
    chrIdx = Math.floor(GLYPHS.length * Math.random());
    redraw();
}

