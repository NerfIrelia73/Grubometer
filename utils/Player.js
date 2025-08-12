import GameObject from './GameObject.js'

export default class Player extends GameObject {
    constructor (context, x, y, vx, vy, mass, charName, userName, message) {
        super(context, x, y, vx, vy, mass, charName, userName, message);

        this.width = 70;
        this.height = 70;

        this.image = new Image();
        this.image.src = `/${message}.png`;
    }

    draw() {
        this.context.fillStyle = this.isColliding?'#ff8080':'#0099b0';
        this.context.font = "bold 30px Arial";
        //var img = document.getElementById(this.charName.toString())
        //console.log(this.image)
        if (!this.stopped) {
            this.context.drawImage(this.image, this.x - 7.5, this.y - 7.5, this.width + 15, this.height + 15);
        } else if (this.stopped && this.status == "offTarget") {
            this.context.globalAlpha = 0.1;
            this.context.fillStyle = 'rgb(' + 255 + ',' + 165 + ',' + 0 + ',' + 0.1 + ')';
            this.context.drawImage(this.image, this.x - 7.5, this.y - 7.5, this.width + 15, this.height + 15);
            this.context.globalAlpha = 1;
        } else if (this.stopped && this.status == "onTarget") {
            this.context.fillStyle = 'rgb(' + 0 + ',' + 255 + ',' + 0 + ',' + 0.11 + ')';
            if (this.won) {
                this.context.lineWidth = 3;
                this.context.strokeStyle = 'black';
                this.context.strokeText(this.score, this.x - 5, this.y - 35);
                this.context.font = "bold 30px Arial";
                this.context.fillStyle = "purple";
                this.context.fillText(this.score, this.x - 5, this.y - 35)
            } else {
                this.context.globalAlpha = 0.1;
            }
            this.context.drawImage(this.image, this.x - 7.5, this.y - 7.5, this.width + 15, this.height + 15);
            this.context.globalAlpha = 1;
        }
        //this.context.fillRect(this.x, this.y, this.width, this.height);
        var textXCoord = this.x + 18 - 4.8 * this.userName.length
        if (this.won) {
            this.context.lineWidth = 3;
            this.context.strokeStyle = 'black';
            this.context.strokeText(this.userName, textXCoord, this.y - 12);
            this.context.fillText(this.userName, textXCoord, this.y - 12)
        } else {
            this.context.fillText(this.userName, textXCoord, this.y - 12)
        }
    }

    update(secondsPassed) {
        if (!this.stopped) {
            this.vy += 70 * secondsPassed;
        }
        if (this.vy > 35 && this.y >= this.slowBound) {
            this.vy = 35
        }
        this.x += this.vx * secondsPassed;
        this.y += this.vy * secondsPassed;
        //console.log(this.stopped)
        //console.log(`Player ${this.userName} - x: ${this.x}, y: ${this.y}`);
    }
}