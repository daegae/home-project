/* etude1.js */

const CANVAS_W = 430;
const CANVAS_H = 64;
const GLYPHTILE_SZ = 12;

const AH = [
    [1, 11, 6, 1], 
    [6, 1, 11, 11],
    [3, 7, 9, 7]
];
const BEH = [
    [1, 1, 9, 1], 
    [1, 1, 1, 11],
    [1, 11, 10, 11],
    [10, 11, 10, 5],
    [10, 5, 1, 5]
];
const VEH = [
    [1, 1, 10, 1], 
    [1, 1, 1, 11],
    [1, 11, 10, 11],
    [10, 11, 10, 7],
    [10, 7, 9, 6],
    [9, 6, 1, 6],
    [9, 6, 10, 5],
    [10, 5, 10, 1],
];
const GEH = [
    [1, 1, 9, 1], 
    [1, 1, 1, 11]
];
const DEH = [
    [3, 1, 8, 1], 
    [3, 1, 1, 9],
    [1, 9, 1, 11],
    [1, 9, 10, 9],
    [10, 9, 10, 11],
    [10, 9, 8, 1]
];
const YEH = [
    [1, 3, 9, 3], 
    [1, 3, 1, 11],
    [1, 11, 9, 11],
    [1, 7, 9, 7]
];
const YO = [
    [1, 3, 9, 3], 
    [1, 3, 1, 11],
    [1, 11, 9, 11],
    [1, 7, 9, 7],
    [2, 1, 4, 1],
    [6, 1, 8, 1]
];
const ZHEH = [
    [1, 1, 5, 6],
    [5, 6, 1, 10],
    [11, 1, 7, 6],
    [7, 6, 11, 10],
    [5, 6, 7, 6],
    [6, 1, 6, 10],
];
const ZEH = [
    [1, 1, 10, 1], 
    [1, 1, 1, 3],
    [1, 11, 1, 9],
    [1, 11, 10, 11],
    [10, 11, 10, 7],
    [10, 7, 9, 6],
    [9, 6, 3, 6],
    [9, 6, 10, 5],
    [10, 5, 10, 1],
];
const EE = [
    [1, 3, 1, 10],
    [1, 10, 10, 3],
    [10, 3, 10, 10]
];
const EE_K = [
    [1, 3, 1, 10],
    [1, 10, 10, 3],
    [10, 3, 10, 10],
    [4, 2, 6, 3],
    [6, 3, 8, 2]
];
const KAH = [
    [1, 1, 1, 11],
    [1, 6, 5, 6],
    [5, 6, 9, 1],
    [5, 6, 9, 11]
];
const EHL = [
    [3, 1, 9, 1],
    [9, 1, 9, 11],
    [3, 1, 2, 11],
    [2, 11, 1, 11]
];
const EHM = [
    [1, 1, 1, 11],
    [1, 1, 6, 11],
    [6, 11, 11, 1],
    [11, 1, 11, 11]
];
const EHN = [
    [1, 1, 1, 11],
    [11, 1, 11, 11],
    [1, 6, 11, 6]
];
const OH = [
    [2, 3, 3, 2],
    [3, 2, 9, 2],
    [9, 2, 10, 3],
    [10, 3, 10, 9],
    [10, 9, 9, 10],
    [9, 10, 3, 10],
    [3, 10, 2, 9],
    [2, 9, 2, 3]
];
const PEH = [
    [1, 1, 1, 11],
    [11, 1, 11, 11],
    [1, 1, 11, 1]
];
const EHR = [
    [1, 1, 10, 1], 
    [1, 1, 1, 11],
    [9, 6, 1, 6],
    [9, 6, 10, 5],
    [10, 5, 10, 1],
];
const EHS = [
    [2, 3, 3, 2],
    [3, 2, 9, 2],
    [9, 2, 10, 3],
    [10, 9, 9, 10],
    [9, 10, 3, 10],
    [3, 10, 2, 9],
    [2, 9, 2, 3]
];
const TEH = [
    [2, 3, 10, 3],
    [6, 3, 6, 11]
];
const OO = [
    [2, 2, 6, 7],
    [6, 7, 10, 2],
    [6, 7, 5, 10],
    [5, 10, 4, 10]
];
const EHF = [
    [2, 3, 3, 2],
    [3, 2, 9, 2],
    [9, 2, 10, 3],
    [10, 3, 10, 9],
    [10, 9, 9, 10],
    [9, 10, 3, 10],
    [3, 10, 2, 9],
    [2, 9, 2, 3],
    [6, 1, 6, 11],
];
const KHAH = [
    [2, 2, 10, 10],
    [2, 10, 10, 2]
];
const TSEH = [
    [2, 1, 2, 10],
    [2, 10, 9, 10],
    [8, 10, 8, 1],
    [9, 10, 9, 11]
];
const CHEH = [
    [2, 1, 2, 6],
    [2, 6, 8, 6],
    [8, 10, 8, 1]
];
const SHAH = [
    [2, 1, 2, 10],
    [2, 10, 10, 10],
    [10, 10, 10, 1],
    [6, 10, 6, 1]
];
const SCHYAH = [
    [2, 1, 2, 10],
    [2, 10, 11, 10],
    [10, 10, 10, 1],
    [6, 10, 6, 1],
    [11, 10, 11, 11]
];
const HARD = [
    [1, 1, 3, 1],
    [3, 1, 3, 10],
    [3, 10, 7, 10],
    [7, 10, 8, 9],
    [8, 9, 8, 7],
    [8, 7, 7, 6],
    [7, 6, 3, 6]
];
const I = [
    [2, 1, 2, 10],
    [2, 10, 6, 10],
    [6, 10, 7, 9],
    [7, 9, 7, 7],
    [7, 7, 6, 6],
    [6, 6, 2, 6],
    [9, 1, 9, 10]
];
const SOFT = [
    [3, 1, 3, 10],
    [3, 10, 7, 10],
    [7, 10, 8, 9],
    [8, 9, 8, 7],
    [8, 7, 7, 6],
    [7, 6, 3, 6]
];
const EH = [
    [2, 3, 3, 2],
    [3, 2, 9, 2],
    [9, 2, 10, 3],
    [10, 3, 10, 9],
    [10, 9, 9, 10],
    [9, 10, 3, 10],
    [3, 10, 2, 9],
    [10, 6, 4, 6],
];
const YOO = [
    [4, 3, 5, 2],
    [5, 2, 9, 2],
    [9, 2, 10, 3],
    [10, 3, 10, 9],
    [10, 9, 9, 10],
    [9, 10, 5, 10],
    [5, 10, 4, 9],
    [4, 9, 4, 3],
    [4, 6, 2, 6],
    [2, 2, 2, 10]
];
const YAH = [
    [9, 1, 9, 11],
    [9, 1, 5, 1],
    [5, 1, 4, 2],
    [4, 2, 4, 5],
    [4, 5, 5, 6],
    [5, 6, 9, 6],
    [5, 6, 3, 11]
];
const SPACE = [
    [0, 0, 0, 0]
];
const DOT = [
    [2, 9, 3, 9]
];
const GLYPHS = [ AH, BEH, VEH, GEH, DEH, YEH, YO, 
                 ZHEH, ZEH, EE, EE_K, KAH, EHL, EHM, 
                 EHN, OH, PEH, EHR, EHS, TEH, OO, 
                 EHF, KHAH, TSEH, CHEH, SHAH, SCHYAH, HARD, 
                 I, SOFT, EH, YOO, YAH 
]; 
const ALPHABET = [
    ['А', 'а'], ['Б', 'б'], ['В', 'в'], ['Г', 'г'], ['Д', 'д'], ['Е', 'е'], ['Ё', 'ё'], 
    ['Ж', 'ж'], ['З', 'з'], ['И', 'и'], ['Й', 'й'], ['К', 'к'], ['Л', 'л'], ['М', 'м'], 
    ['Н', 'н'], ['О', 'о'], ['П', 'п'], ['Р', 'р'], ['С', 'с'], ['Т', 'т'], ['У', 'у'], 
    ['Ф', 'ф'], ['Х', 'х'], ['Ц', 'ц'], ['Ч', 'ч'], ['Ш', 'ш'], ['Щ', 'щ'], ['Ъ', 'ъ'], 
    ['Ы', 'ы'], ['Ь', 'ь'], ['Э', 'э'], ['Ю', 'ю'], ['Я', 'я'] 
];

var canvas = null;
var ctx = null;
var generation = 0;
var prevDt = 0;

function Alphabet2Glyph(c) {
    var i = 0;

    for (i = 0; i < ALPHABET.length; i++) {
        const pair = ALPHABET[i];

        if (pair[0] == c || pair[1] == c) {
            return GLYPHS[i];
        }
    }
    /* it seems to be a special character or, a non-Russian alphabet. */
    switch (c) {
        case ' ': 
            return SPACE;
        case '.': 
            return DOT;
        default: 
            /* tofu */
            return SPACE;
    }
}

function drawGlyphTile(data, xpos, ypos, scale) {
    const lineStyles = [
        'rgb(255, 177, 185)', 
        'rgb(255, 223, 185)',
        'rgb(255, 255, 185)',
        'rgb(185, 255, 200)',
        'rgb(185, 223, 255)'
    ];

    /* first, initialize this glyph-tile. */
    ctx.fillStyle = 'rgb(64, 128, 21)';
    ctx.fillRect(xpos, ypos,   
                 GLYPHTILE_SZ * scale, GLYPHTILE_SZ * scale);
    /* then, draw a glyph on it. */
    ctx.lineWidth = 3;
    for (var i = 0; i < data.length; i++) {
        const line = data[i];
        const x1 = xpos + (line[0] * scale);
        const y1 = ypos + (line[1] * scale);
        const x2 = xpos + (line[2] * scale);
        const y2 = ypos + (line[3] * scale);

        ctx.strokeStyle = lineStyles[Math.floor(lineStyles.length * Math.random())];
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
    }
}

function redraw() {
    const letters = 'Сделайте милость.отпусти Юки Имаи.'
    const cls = function() {
        ctx.fillStyle = 'rgb(32, 64, 10)';
        ctx.fillRect(0, 0,   
                     CANVAS_W, CANVAS_H);
    };
    const now = new Date().getTime();

    if (now - prevDt > 320) {
        cls();
        /* draw letters */
        for (var i = 0; i < letters.length; i++) {
            const c = letters[i];
            const SZ = GLYPHTILE_SZ * 2.0;
            const x = SZ * ((i < 17)? i : i - 17);
            const y = (i < 17)? 0 : SZ;
            const xoffset = 8 + Math.floor(Math.cos(generation + i) * 2.0);
            const yoffset = 8 + Math.floor(Math.sin(generation + i) * 2.0);

            drawGlyphTile(Alphabet2Glyph(c), x + xoffset, y + yoffset, 2.0);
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

