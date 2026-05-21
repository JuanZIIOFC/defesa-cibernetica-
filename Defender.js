class Anvi {
    constructor(canvasWidth, canvasHeight) {
        // Tamanho do Anvi
        this.width = 60;
        this.height = 60;
        
        // Posição inicial (centro da tela, na parte de baixo)
        this.x = canvasWidth / 2 - this.width / 2;
        this.y = canvasHeight - this.height - 20;
        
        // Velocidade de movimento lateral
        this.speed = 7;
        
        // Tempo de recarga do tiro
        this.cooldown = 0;
        
        // Imagem do Personagem
        this.image = new Image();
        this.image.src = 'anvi.png'; 
    }

    update(keys, canvasWidth, projectilesArray) {
        // Movimentação lateral do Anvi
        if (keys.ArrowLeft && this.x > 0) {
            this.x -= this.speed;
        }
        if (keys.ArrowRight && this.x + this.width < canvasWidth) {
            this.x += this.speed;
        }

        // Sistema de Disparo (Barra de Espaço)
        if (keys.Space && this.cooldown <= 0) {
            // O tiro sai do meio do Anvi
            projectilesArray.push(new Projectile(this.x + this.width / 2 - 7.5, this.y));
            this.cooldown = 15; 
        }
        
        if (this.cooldown > 0) this.cooldown--;
    }

    draw(ctx) {
        // Desenha o Anvi na tela
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
}