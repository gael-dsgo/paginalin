async function getDog() {
    try {
        const response = await fetch("https://dog.ceo/api/breeds/image/random");
        const data = await response.json();

        document.getElementById("dog-img").src = data.message;
    } catch (error) {
        console.log("Error obteniendo el perrito:", error);
        alert("No se pudo cargar la imagen");
    }
}

// botón
document.getElementById("btn-dog").addEventListener("click", getDog);

// cargar perro al inicio
getDog();
