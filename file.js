
class Area{
    constructor(length,breadth,radius){
        this.length = length
        this.breadth = breadth
        this.radius = radius
    }

    rectangle(){
        return `${this.length * this.breadth}`
    }

    square(){
        return `${this.length * this.length}`
    }

    circle(){
        return `${this.radius**2*(Math.PI)}`
    }

}

class Perimeter extends Area{
    constructor(length,breadth,radius){
        super(length,breadth,radius)
    }

    rectangle(){
        return `${2*(this.length+this.breadth)}`
    }

    square(){
        return `${4 * this.length}`
    }

    circle(){
        return `${2 * Math.PI * this.radius}`
    }


}

const a = new Area(23,34,40)
console.log('Area')
console.log('Rectangle area:'+a.rectangle())
console.log('Square Area:'+a.square())
console.log('Circle area:'+a.circle())


const b = new Perimeter(23,34,40)
console.log('\nPerimeter')
console.log('Rectangle perimeter:'+b.rectangle())
console.log('Square perimeter:'+b.square())
console.log('Circle perimeter:'+b.circle())
