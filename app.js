const API_URL = "https://inventario-backend-ys30.onrender.com/productos";

let productoEditando = null;

async function obtenerProductos() {
    try {
        const res = await fetch(API_URL);
        const datos = await res.json();

        const tabla = document.getElementById("tabla");
        tabla.innerHTML = "";

        datos.forEach(prod => {
            tabla.innerHTML += `
            <tr>
                <td>${prod.nombre}</td>
                <td>$${prod.precio}</td>
                <td>${prod.existencia} pzas</td>
                <td>
                    <button class="btn-editar" onclick="editarProducto('${prod._id}', '${prod.nombre}', '${prod.precio}', '${prod.existencia}')">
                        Editar
                    </button>

                    <button class="btn-eliminar" onclick="eliminarProducto('${prod._id}')">
                        Eliminar
                    </button>
                </td>
            </tr>
            `;
        });

    } catch (err) {
        console.error("Error al traer datos:", err);
    }
}

document.getElementById("formProducto").addEventListener("submit", async (e) => {
    e.preventDefault();

    const producto = {
        nombre: document.getElementById("nombre").value,
        precio: Number(document.getElementById("precio").value),
        existencia: Number(document.getElementById("existencia").value)
    };

    try {
        if (productoEditando) {
            await fetch(`${API_URL}/${productoEditando}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(producto)
            });

            alert("Producto actualizado correctamente");
            productoEditando = null;
            document.getElementById("btnGuardar").textContent = "Guardar Producto";

        } else {
            await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(producto)
            });

            alert("¡Guardado con éxito en MongoDB Atlas!");
        }

        document.getElementById("formProducto").reset();
        obtenerProductos();

    } catch (err) {
        console.error("Error al enviar datos:", err);
    }
});

function editarProducto(id, nombre, precio, existencia) {
    document.getElementById("nombre").value = nombre;
    document.getElementById("precio").value = precio;
    document.getElementById("existencia").value = existencia;

    productoEditando = id;
    document.getElementById("btnGuardar").textContent = "Actualizar Producto";
}

async function eliminarProducto(id) {
    const confirmar = confirm("¿Seguro que quieres eliminar este producto?");

    if (confirmar) {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        alert("Producto eliminado");
        obtenerProductos();
    }
}

obtenerProductos();