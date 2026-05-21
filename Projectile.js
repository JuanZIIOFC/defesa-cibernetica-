class Projectile {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.width = 15;
        this.height = 30;
        this.speed = 10;
        this.markedForDeletion = false;
        
        this.image = new Image();
         this.image.src = 'Projectile.png';
    }

    update() {
        this.y -= this.speed;
        if (this.y < 0) this.markedForDeletion = true;
    }

    draw(ctx) {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
}