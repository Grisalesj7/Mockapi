// 1. Configuración Global
const URL_API = 'https://69d789fd9c5ebb0918c7e474.mockapi.io/productos';

// 2. MÉTODO GET (Leer productos al cargar o refrescar)
async function obtenerProductos() {
    try {
        const response = await fetch(URL_API);
        const data = await response.json();
        const lista = document.getElementById("listaProductos");
        
        lista.innerHTML = ""; // Limpiamos la lista antes de llenarla

        data.forEach(p => {
            const li = document.createElement("li");
            
            // Aplicamos estilos directamente o mediante una clase CSS
            li.style.borderLeft = "5px solid #2ecc71";
            li.style.margin = "15px 0";
            li.style.padding = "15px";
            li.style.listStyle = "none";
            li.style.background = "#fff";
            li.style.borderRadius = "8px";
            li.style.boxShadow = "0 2px 5px rgba(0,0,0,0.1)";
            li.style.display = "flex";
            li.style.justifyContent = "space-between";
            li.style.alignItems = "center";

            li.innerHTML = `
                <div>
                    <strong>[${p.referencia}]</strong> <span style="font-size: 1.1em; color: #333;">${p.nombre}</span> <br>
                    <small>Precio: $${p.precio} | Stock: ${p.stock} | <em>${p.estado}</em></small>
                </div>
                <div>
                    <button onclick="editarProducto('${p.id}', '${p.nombre}')" style="background:#3498db; color:white; border:none; padding:8px 12px; border-radius:4px; cursor:pointer;">Editar</button>
                    <button onclick="eliminarProducto('${p.id}')" style="background:#e74c3c; color:white; border:none; padding:8px 12px; border-radius:4px; cursor:pointer; margin-left:5px;">Eliminar</button>
                </div>
            `;
            lista.appendChild(li);
        });
    } catch (error) {
        console.error("Error al obtener productos:", error);
    }
}

// 3. MÉTODO POST (Crear nuevo producto)
async function crearProducto() {
    const nuevo = {
        referencia: document.getElementById("ref").value,
        nombre: document.getElementById("nom").value,
        precio: document.getElementById("pre").value,
        stock: document.getElementById("sto").value,
        estado: document.getElementById("est").value
    };

    // Validación básica para evitar envíos vacíos
    if (!nuevo.referencia || !nuevo.nombre || !nuevo.precio) {
        alert("Por favor, completa al menos Referencia, Nombre y Precio.");
        return;
    }

    try {
        const response = await fetch(URL_API, {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify(nuevo)
        });

        if (response.ok) {
            alert("¡Producto guardado exitosamente!");
            limpiarFormulario();
            obtenerProductos(); // Refrescamos la lista automáticamente
        }
    } catch (error) {
        console.error("Error al crear producto:", error);
    }
}

// 4. MÉTODO PUT (Actualizar nombre de producto existente)
async function editarProducto(id, nombreActual) {
    const nuevoNombre = prompt("Editar nombre del producto:", nombreActual);
    
    if (nuevoNombre && nuevoNombre !== nombreActual) {
        try {
            const response = await fetch(`${URL_API}/${id}`, {
                method: 'PUT',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ nombre: nuevoNombre })
            });

            if (response.ok) {
                alert("Producto actualizado");
                obtenerProductos();
            }
        } catch (error) {
            console.error("Error al editar:", error);
        }
    }
}

// 5. MÉTODO DELETE (Eliminar producto)
async function eliminarProducto(id) {
    if (confirm("¿Estás seguro de que deseas eliminar este producto?")) {
        try {
            const response = await fetch(`${URL_API}/${id}`, { method: 'DELETE' });
            if (response.ok) {
                obtenerProductos();
            } else {
                alert("No se pudo eliminar el producto de la API.");
            }
        } catch (error) {
            console.error("Error al eliminar:", error);
        }
    }
}

// 6. Utilidades
function limpiarFormulario() {
    document.getElementById("ref").value = "";
    document.getElementById("nom").value = "";
    document.getElementById("pre").value = "";
    document.getElementById("sto").value = "";
    document.getElementById("est").value = "Disponible"; // Resetea el select
}

// Crear un proyecto que permita consumir una Api de productos
// Atributos: Referencia, Nombre, Precio Stock y estado
// Crear los 4 metodos HTTP basicos: GET, POST, PUT, DELETE 

