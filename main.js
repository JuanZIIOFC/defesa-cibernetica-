// Referência ao Canvas no HTML
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Variáveis para saber qual tecla está sendo apertada
const keys = { ArrowLeft: false, ArrowRight: false, Space: false };

// [RF01] e [RF02] - Controle de movimentação e disparo pelo teclado
window.addEventListener('keydown', function(e) {
    if (e.code === 'ArrowLeft') keys.ArrowLeft = true;
    if (e.code === 'ArrowRight') keys.ArrowRight = true;
    if (e.code === 'Space') keys.Space = true;
});

window.addEventListener('keyup', function(e) {
    if (e.code === 'ArrowLeft') keys.ArrowLeft = false;
    if (e.code === 'ArrowRight') keys.ArrowRight = false;
    if (e.code === 'Space') keys.Space = false;
});

// Variáveis de estado do jogo
let anvi = new Anvi(canvas.width, canvas.height);
let projectiles = [];
let malwares = [];
let score = 0; // [RF05] Pontuação
let hp = 5;    // [RF06] Vidas/Integridade
let gameOver = false;
let frameCount = 0;
let bgOffset = 0; 

// [RF04] Detectar colisões
// Função simples para checar se um quadrado encostou no outro
function checkCollision(rect1, rect2) {
    return (
        rect1.x < rect2.x + rect2.width &&
        rect1.x + rect1.width > rect2.x &&
        rect1.y < rect2.y + rect2.height &&
        rect1.y + rect1.height > rect2.y
    );
}

// Desenha as linhas do fundo descendo
function drawBackground() {
    ctx.strokeStyle = '#004488'; // Azul simples, sem transparência complexa
    ctx.lineWidth = 1;
    
    bgOffset += 2;
    if (bgOffset > 40) bgOffset = 0;

    // Desenha linhas deitadas
    for (let i = -40; i < canvas.height; i += 40) {
        ctx.beginPath();
        ctx.moveTo(0, i + bgOffset);
        ctx.lineTo(canvas.width, i + bgOffset);
        ctx.stroke();
    }

    // Desenha linhas em pé
    for (let i = 0; i < canvas.width; i += 40) {
        ctx.beginPath();
        ctx.moveTo(i, 0);
        ctx.lineTo(i, canvas.height);
        ctx.stroke();
    }
}

// [RF08] Atualizar elementos do jogo em tempo real
function update() {
    if (gameOver) return;

    anvi.update(keys, canvas.width, projectiles);

    // Atualiza os tiros na tela
    projectiles.forEach(p => p.update());
    projectiles = projectiles.filter(p => p.markedForDeletion === false);

    // [RF03] Gerar inimigos automaticamente
    if (frameCount % 60 === 0) {
        malwares.push(new Malware(canvas.width));
    }

    malwares.forEach(m => {
        // Se o inimigo passar, perde 1 de HP
        m.update(canvas.height, () => { hp--; });

        // Verifica se o inimigo bateu no jogador
        if (checkCollision(m, anvi)) {
            m.markedForDeletion = true;
            hp--;
        }

        // Verifica se o tiro bateu no inimigo
        projectiles.forEach(p => {
            if (checkCollision(m, p)) {
                m.markedForDeletion = true;
                p.markedForDeletion = true;
                score += 10;
            }
        });
    });

    // Limpa os inimigos destruídos da lista
    malwares = malwares.filter(m => m.markedForDeletion === false);

    // [RF07] Game Over
    if (hp <= 0) {
        gameOver = true;
    }

    frameCount++;
}

// Função para desenhar tudo na tela
function draw() {
    // Limpa a tela inteira antes de desenhar o próximo frame
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    drawBackground(); 

    anvi.draw(ctx);
    projectiles.forEach(p => p.draw(ctx));
    malwares.forEach(m => m.draw(ctx));

    // Placar simples 
    ctx.fillStyle = '#00ccff';
    ctx.font = '20px Courier New';
    ctx.fillText('SCORE: ' + score, 20, 30);
    ctx.fillText('INTEGRIDADE: ' + hp, 20, 60);

    // Tela de fim de jogo
    if (gameOver) {
        // Fundo preto meio transparente
        ctx.fillStyle = 'rgba(0, 0, 0, 0.7)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Textos de Game Over
        ctx.fillStyle = '#ff0000';
        ctx.font = '40px Courier New';
        ctx.textAlign = 'center';
        ctx.fillText('SISTEMA CORROMPIDO', canvas.width / 2, canvas.height / 2 - 20);
        
        ctx.fillStyle = '#02074d';
        ctx.font = '20px Courier New';
        ctx.fillText('Pontuação Final: ' + score, canvas.width / 2, canvas.height / 2 + 30);
        ctx.fillText('Pressione F5 para reiniciar', canvas.width / 2, canvas.height / 2 + 60);
        
        // Volta para o alinhamento normal
        ctx.textAlign = 'left';
    }
}

// Loop principal usando requestAnimationFrame
function gameLoop() {
    update();
    draw();
    requestAnimationFrame(gameLoop);
}

// Começa o jogo
gameLoop();