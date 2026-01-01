
const WIDTH = 800;
const HEIGHT = 600;

const UNIT = 10;

const SCREEN_DISTANCE = 10;

const FOV = 90;

const FPS =60;

const BACKGROUND = "#1b280f";
const OBJECT = "#28ce51";

graphics.width=WIDTH;
graphics.height=HEIGHT;

Number.prototype.unit = function(){
    return this*UNIT;
}

Number.prototype.canvasX = function(){
    return this+(WIDTH/2);
}
Number.prototype.canvasY = function(){
    return this+(HEIGHT/2);
}

const context = graphics.getContext("2d");

context.fillStyle = BACKGROUND;
context.fillRect(0, 0, WIDTH, HEIGHT);

function transformToCanvasCoordinate(coordinate2d){
    return {x:coordinate2d.x+(WIDTH/2),y:coordinate2d.y+(HEIGHT/2)};
}

function projection(coordinate3d){
    return({x:(SCREEN_DISTANCE*coordinate3d.x)/coordinate3d.z*Math.tan(FOV/2),y:(SCREEN_DISTANCE*coordinate3d.y)/coordinate3d.z*Math.tan(FOV/2)})
}

function renderVertice(coordinate2d){
    console.log(Math.floor(coordinate2d.x.unit().canvasX()),Math.floor(coordinate2d.y.unit().canvasY()),UNIT,UNIT);
    context.fillStyle = OBJECT;
    context.fillRect(Math.floor(coordinate2d.x.unit().canvasX()),Math.floor(coordinate2d.y.unit().canvasY()),UNIT,UNIT);
}

function renderGeometry(obj){
    obj.forEach(polygon => {
        polygon.forEach(vertice => {
            renderVertice(projection(vertice));
        })
    });
}


function translateObject_z(object, dz){
    for (const face of object) {
        for (const p of face) {
            // console.log("XX",p.z);
            p.z += dz;
            // console.log("YY",p.z);
        }
    }
    // clear();
    // console.log("BBBB",object);
}

const v = 5;

const time = {a:1};
function renderFrame(objects){
    clear();
    for(const obj of objects){
        renderGeometry(obj);
        translateObject_z(obj,v/FPS);
        console.log("CCCC",obj)
    }
    // clear();
    time.a++;
    if(time.a<=300)
        setTimeout(renderFrame, 1000/FPS, objects);
}

function clear(){
    context.fillStyle = BACKGROUND;
    context.fillRect(0,0,WIDTH,HEIGHT);
}

const cube1 = JSON.parse(JSON.stringify(cube));

const objects = [cube1];

const renderObjects = ()=>renderFrame(objects);

setTimeout(renderFrame, 1000/FPS, objects);

// renderGeometry(cube)



