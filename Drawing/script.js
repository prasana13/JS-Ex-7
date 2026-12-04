
var canvas = document.getElementById("canvas");
var ctx = canvas.getContext("2d");

var drawing = false;
var startX = 0;
var startY = 0;

var oldImage;

canvas.onmousedown = function(event) {

    drawing = true;

    startX = event.offsetX;
    startY = event.offsetY;

    oldImage = ctx.getImageData(
        0, 0, canvas.width, canvas.height
    );

};

canvas.onmousemove = function(event) {

    if (drawing == true) {

        ctx.putImageData(oldImage, 0, 0);

        var endX = event.offsetX;
        var endY = event.offsetY;

        var shape = document.getElementById("shape").value;
        var color = document.getElementById("color").value;
        var width = document.getElementById("width").value;

        ctx.strokeStyle = color;
        ctx.lineWidth = width;

        ctx.beginPath();

        if (shape == "line") {

            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();

        }

        else if (shape == "rectangle") {

            ctx.strokeRect(
                startX,
                startY,
                endX - startX,
                endY - startY
            );

        }

        else if (shape == "circle") {

            var radius = Math.sqrt(
                (endX - startX) * (endX - startX) +
                (endY - startY) * (endY - startY)
            );

            ctx.arc(startX, startY, radius, 0, 2 * Math.PI);
            ctx.stroke();

        }

        else if (shape == "eraser") {

            ctx.strokeStyle = "white";
            ctx.lineWidth = 15;

            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();

        }

    }

};

canvas.onmouseup = function() {
    drawing = false;
};

canvas.onmouseleave = function() {
    drawing = false;
};

function clearCanvas() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

}
