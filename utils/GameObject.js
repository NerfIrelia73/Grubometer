export default class GameObject
{
    constructor (context, x, y, vx, vy, mass, charName, userName, message){
        this.context = context;
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.mass = mass;
        this.charName = charName
        this.userName = userName
        this.message = message

        this.isColliding = false;
        this.slowed = false;
        this.slowBound = Math.floor(Math.random() * 200) + 50;
        this.stopped = false;
        this.won = false;
        this.status = "falling";
        this.score = "-1";
    }
}