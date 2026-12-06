
function volume_sphere(r) {
    let radius = document.getElementById("radius").value;

    let volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

    document.getElementById("volume").value = volume.toFixed(2);

    return false;
}

window.onload = function() {
    document.getElementById('MyForm').onsubmit = volume_sphere;
};
