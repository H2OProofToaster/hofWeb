class Velocity {

    #x = 0;
    #y = 0;

    #mag;
    #dir;

    set velocity(mag, dir) {

        this.#mag = mag;
        this.#dir = dir;
    }

    update() {

        this.#x += this.#mag * Math.cos(this.#dir);
        this.#y += this.#mag * Math.sin(this.#dir);
    }

    flipX() { this.#x = -this.#x; }
    flipY() { this.#y = -this.#y; }

    get x() { return this.#x; }
    get y() { return this.#y; }

    set x(x) { this.#x = x; }
    set y(y) { this.#y = y; }
}

class Name {

    #name;
    #github;
    #date;

    #width;
    #height

    #velocity = new Velocity()
    #leftMax;
    #rightMax;

    constructor(name, github, date) {

        this.#name = name;
        this.#github = github;
        this.#date = date;
        this.#leftMax = window.innerWidth;
        this.#bottomMax = window.innerHeight;

        //somehow calculate width and height
        //#makebox()
        this.#width = 2;
        this.#height = 2;
    
        //place on screen
        //#placebox()
    }

    #updatePos() {

        this.velocity.update()

        //x collision
        if (this.velocity.x() + this.#width >= this.#leftMax) {

            //reset to edge
            this.velocity.x(this.#leftMax - this.#width);

            //flip x velocity
            this.velocity.flipX()
        } else if (this.velocity.x() <= 0) {

            //reset to edge
            this.velocity.x(0);

            //flip x velocity
            this.velocity.flipX()
        }

        //y collision
        if (this.velocity.y() + this.#height >= this.#bottomMax) {

            //reset to edge
            this.velocity.y(this.#bottomMax - this.#height);

            //flip x velocity
            this.velocity.flipY()
        } else if (this.velocity.y() <= 0) {

            //reset to edge
            this.velocity.y(0);

            //flip x velocity
            this.velocity.flipY()
        }
    }

    update() {


    }
}