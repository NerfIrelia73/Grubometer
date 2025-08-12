import Player from './Player.js';

export default class GameWorld {

    constructor(canvasId) {
        this.canvas = null;
        this.context = null;
        this.oldTimeStamp = 0;
        this.startTime = null;
        this.running = false;
        this.gameObjects = [];
        this.resetCounter = 0;

        this.init(canvasId);
    }

    init(canvasId) {
        if (document.getElementById(canvasId) != null) {
            this.startTime = null;
            this.oldTimeStamp = 0;
            this.running = true;
            this.canvas = document.getElementById(canvasId);
            this.context = this.canvas.getContext('2d');
            this.canvas.width = window.innerWidth;
            this.canvas.height = window.innerHeight;
            this.gameMap = ""
            this.boundX1 = this.canvas.width / 2 - 200
            this.boundX2 = this.canvas.width / 2 + 200
            this.boundY = this.canvas.height + 500

            this.createWorld();
            window.requestAnimationFrame((timeStamp) => {this.gameLoop(timeStamp)});
        }
    }

    createWorld() {
        this.gameObjects = [ //x, y, vx, vy, mass
            /*new Player(this.context, 250, -50, 0, 300, 1, "grimm", "eduboy25"),
            new Player(this.context, 450, -50, 0, 300, 1, "quirrel", "alegendarybagel"),
            new Player(this.context, 200, -50, 0, 300, 1, "seer", "NerfIrelia73"),
            new Player(this.context, 1900, -50, 0, 300, 1, "sly", "Gwonkee"),
            new Player(this.context, 600, -50, 0, 300, 1, "divine", "Nat3rtater"),
            new Player(this.context, 700, -50, 0, 300, 1, "cloth", "superspock9000"),
            new Player(this.context, 1000, -50, 0, 300, 1, "elderbug", "eisengard"),
            new Player(this.context, 1200, -50, 0, 300, 1, "hornet", "Jesse Sandcastle"),
            new Player(this.context, 1400, -50, 0, 300, 1, "iselda", "shanawastaken_"),
            new Player(this.context, 1800, -50, 0, 300, 1, "little fool", "Yes"),
            new Player(this.context, 1500, -50, 0, 300, 1, "myla", "Pisces"),
            new Player(this.context, 1650, -50, 0, 300, 1, "the knight", "Sedic")*/
            //new Player(this.context, 300, 300, 50, -50, 1)
        ];
        this.winners = [];
    }

    gameLoop(timeStamp) {
        //console.log(timeStamp)
        if (!this.running) return; // safety check

        if (this.startTime === null) {
            this.startTime = timeStamp;
            this.oldTimeStamp = timeStamp;
        }

        var secondsPassed = (timeStamp - this.oldTimeStamp) / 1000;
        this.oldTimeStamp = timeStamp;

        // Loop over all game objects to update
        for (var i = 0; i < this.gameObjects.length; i++) {
            this.gameObjects[i].update(secondsPassed);
        }

        this.detectSlowDown();
        this.detectCollisions();
        this.clearCanvas();

        // Loop over all game objects to draw
        //var video = document.getElementById('bgVideo');
        //var flag = document.getElementById('flag')
        //this.context.drawImage(video, 0, 0, this.canvas.width, this.canvas.height)
        var flag = new Image();
        flag.src = `/Flag.png`;
        this.context.globalAlpha = "0.6"
        this.context.drawImage(flag, this.canvas.width / 2 - flag.width / 4, this.boundY - flag.height / 2 + 10, flag.width / 2, flag.height / 2)
        this.context.globalAlpha = "1.0"
        this.context.beginPath();
        this.context.moveTo(this.boundX1, this.boundY + 10);
        this.context.lineTo(this.boundX2, this.boundY + 10);
        this.context.lineWidth = 4;
        this.context.strokeStyle = 'green';
        this.context.stroke();
        //this.context.fillStyle = "red";
        //this.context.fillRect(395, 945, 705, 10);
        for (var i = 0; i < this.gameObjects.length; i++) {
            this.gameObjects[i].draw();
        }
        this.checkTarget()
        if (this.winners.length > 0) {
            this.calcWinner()
        }

        // The loop function has reached it's end
        // Keep requesting new frames
        //console.log(timeStamp)
        window.requestAnimationFrame((timeStamp) => this.gameLoop(timeStamp));
    }

    addPlayer(user, name, message) {
        if (this.context != null) {
            this.gameObjects.push(new Player(this.context, Math.floor(Math.random() * (this.canvas.width - 200)) + 100, -250, 0, 200, 1, name, user, message));
            //this.gameObjects.push(new Player(this.context, (this.boundX1 + this.boundX2) / 2, 0, 0, 0, 0, name, user))
        }
    }

    checkTarget() {
        for (var i = 0; i < this.gameObjects.length; i++) {
            var obj1 = this.gameObjects[i];
            if (obj1.stopped && obj1.x + obj1.width / 2 > this.boundX1 && obj1.x + obj1.width / 2 < this.boundX2 && !this.winners.includes(obj1)) {
                this.winners.push(obj1)
                obj1.status = "onTarget"
            } else if (obj1.stopped && (obj1.x + obj1.width / 2 < this.boundX1 || obj1.x + obj1.width / 2 > this.boundX2)) {
                obj1.status = "offTarget"
            }
        }
    }

    calcWinner() {
        var winner = 0
        var middleTarget = (this.boundX1 + this.boundX2) / 2
        for (var i = 1; i < this.winners.length; i++) {
            if (Math.abs(this.winners[winner].x + this.winners[winner].width / 2 - middleTarget) > Math.abs(this.winners[i].x + this.winners[i].width / 2 - middleTarget)) {
                this.winners[winner].won = false
                winner = i
            } else {
                this.winners[i].won = false
            }
        }
        this.winners[winner].won = true
        this.winners[winner].score = ((1 - Math.abs(this.winners[winner].x + this.winners[winner].width / 2 - middleTarget) / ((this.boundX2 - this.boundX1) / 2)) * 100).toFixed(2)
        this.winners[winner].draw()
    }


    detectSlowDown() {
        for (var i = 0; i < this.gameObjects.length; i++) {
            var obj1 = this.gameObjects[i];
            if (obj1.y >= obj1.slowBound && !obj1.slowed) {
                obj1.vy = 30
                obj1.vx = Math.floor(Math.random() * 600) - 300
                obj1.slowed = true
            }
            if (obj1.userName == "NerfIrelia73" && obj1.message == "strimmercheat" && obj1.y + 200 >= this.boundY) {
                obj1.x = (this.boundX1 + this.boundX2) / 2 - obj1.width / 2
            }
        }
    }


    detectCollisions() {
        var obj1;
        var obj2;

        for (var i = 0; i < this.gameObjects.length; i++) {
            this.gameObjects[i].isColliding = false;
        }

        for (var i = 0; i < this.gameObjects.length; i++) {
            obj1 = this.gameObjects[i];
            for (var j = i + 1; j < this.gameObjects.length; j++) {
                obj2 = this.gameObjects[j];

                if (this.rectIntersect(obj1.x, obj1.y, obj1.width, obj1.height, obj2.x, obj2.y, obj2.width, obj2.height) && !obj1.stopped && !obj2.stopped) {
                    obj1.isColliding = true;
                    obj2.isColliding = true;

                    var vCollision = {x: obj2.x - obj1.x, y: obj2.y - obj1.y};
                    var distance = Math.sqrt((obj2.x-obj1.x)*(obj2.x-obj1.x) + (obj2.y-obj1.y)*(obj2.y-obj1.y));
                    var vCollisionNorm = {x: vCollision.x / distance, y: vCollision.y / distance};
                    var vRelativeVelocity = {x: obj1.vx - obj2.vx, y: obj1.vy - obj2.vy};
                    var speed = vRelativeVelocity.x * vCollisionNorm.x + vRelativeVelocity.y * vCollisionNorm.y;

                    if (speed < 0) {
                        break;
                    }

                    var impulse = 2 * speed / (obj1.mass + obj2.mass);
                    obj1.vx -= (impulse * obj2.mass * vCollisionNorm.x);
                    obj1.vy -= (impulse * obj2.mass * vCollisionNorm.y);
                    obj2.vx += (impulse * obj1.mass * vCollisionNorm.x);
                    obj2.vy += (impulse * obj1.mass * vCollisionNorm.y);
                }
            }
        }

        for (var i = 0; i < this.gameObjects.length; i++) {
            var obj1 = this.gameObjects[i];
            if (obj1.x + 60 >= this.canvas.width - 10 || obj1.x <= 0) {
                obj1.vx = obj1.vx * -1
            } else if (obj1.y + 60 >= this.boundY) {
                obj1.vx = 0
                obj1.vy = 0
                obj1.stopped = true;
            }
        }
    }

    rectIntersect(x1, y1, w1, h1, x2, y2, w2, h2) {

        // Check x and y for overlap
        if (x2 > w1 + x1 || x1 > w2 + x2 || y2 > h1 + y1 || y1 > h2 + y2){
            return false;
        }

        return true;
    }

    clearCanvas() {
        // Clear the canvas
        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }
}
