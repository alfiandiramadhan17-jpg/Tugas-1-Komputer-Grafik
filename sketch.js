
let posisiX = 400;
let posisiY = 250;
let sudut = 0;
let ukuran = 1;
let cermin = false;
let miring = false;

function setup() {
    createCanvas(800, 500);
}

function draw() {
    background(220);

    // Garis bantu
    stroke(200);
    strokeWeight(1);

    for (let x = 0; x <= width; x += 40) {
        line(x, 0, x, height);
    }

    for (let y = 0; y <= height; y += 40) {
        line(0, y, width, y);
    }

    // Pergerakan pesawat
    if (keyIsDown(87)) posisiY -= 3; // W
    if (keyIsDown(83)) posisiY += 3; // S
    if (keyIsDown(65)) posisiX -= 3; // A
    if (keyIsDown(68)) posisiX += 3; // D

    // Rotasi menggunakan R
    if (keyIsDown(82)) sudut += 0.03;

    // Membatasi posisi
    posisiX = constrain(posisiX, 0, width);
    posisiY = constrain(posisiY, 0, height);

    // Menggambar pesawat
    push();

    translate(posisiX, posisiY);
    rotate(sudut);
    scale(cermin ? -ukuran : ukuran, ukuran);

    if (miring) {
        shearX(0.35);
    }

    // Sayap utama
    fill(30, 100, 220);
    stroke(20);
    strokeWeight(2);

    triangle(-35, -10, 10, -100, 35, -10);
    triangle(-35, 10, 10, 100, 35, 10);

    // Badan pesawat
    fill(230, 230, 240);
    rect(-90, -13, 160, 26, 8);

    // Ujung depan pesawat
    fill(220, 50, 50);
    triangle(70, -13, 105, 0, 70, 13);

    // Ekor pesawat
    fill(30, 100, 220);
    triangle(-90, -12, -115, -35, -65, -12);
    triangle(-90, 12, -115, 35, -65, 12);

    // Jendela pesawat
    fill(40, 180, 220);
    stroke(20);
    for (let i = -45; i <= 35; i += 25) {
        ellipse(i, 0, 12, 12);
    }

    pop();

    // Informasi kontrol
    noStroke();
    fill(20);
    textSize(14);
    text("TUGAS 1 - TRANSFORMASI GEOMETRI", 20, 25);
    text("W A S D : Gerak | R : Rotasi", 20, 50);
    text("+ / - : Skala | X : Cermin | H : Shear", 20, 75);
}

function keyPressed() {
    // Memperbesar
    if (key === '+' || key === '=') {
        ukuran += 0.1;
    }

    // Memperkecil
    if (key === '-' || key === '_') {
        ukuran -= 0.1;
    }

    ukuran = constrain(ukuran, 0.3, 2.5);

    // Mencerminkan pesawat
    if (key === 'x' || key === 'X') {
        cermin = !cermin;
    }

    // Efek kemiringan
    if (key === 'h' || key === 'H') {
        miring = !miring;
    }
}
