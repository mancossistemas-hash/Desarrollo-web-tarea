const BASE_URL = "http://localhost:8080/vehiculos";

document.getElementById('addForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const data = {
        placa: formData.get('placa'),
        modelo: formData.get('modelo'),
        color: formData.get('color'),
        puertas: parseInt(formData.get('puertas'))
    };
    fetch(`${BASE_URL}/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(response => response.json())
      .then(data => alert('Vehículo agregado!'))
      .catch(error => console.error('Error:', error));
});

document.getElementById('updateForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const formData = new FormData(this);
    const data = {
        placa: formData.get('updatePlaca'),
        modelo: formData.get('updateModelo'),
        color: formData.get('updateColor'),
        puertas: parseInt(formData.get('updatePuertas'))
    };
    const id = formData.get('updateId');
    fetch(`${BASE_URL}/update/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    }).then(response => response.json())
      .then(data => alert('Vehículo actualizado!'))
      .catch(error => console.error('Error:', error));
});

document.getElementById('getForm').addEventListener('submit', function (e) {
    e.preventDefault();
    const id = document.getElementById('getId').value;
    fetch(`${BASE_URL}/${id}`)
        .then(response => response.json())
        .then(data => {
            const details = document.getElementById('vehiculoDetails');
            const detailsText = document.getElementById('details');
            detailsText.innerHTML = `ID: ${data.id}<br>Placa: ${data.placa}<br>Modelo: ${data.modelo}<br>Color: ${data.color}<br>Puertas: ${data.puertas}`;
            details.style.display = 'block';
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Vehículo no encontrado.');
        });
});

// Obtener todos los vehículos
window.onload = function() {
    fetch(`${BASE_URL}/all`)
        .then(response => response.json())
        .then(data => {
            const vehiculosList = document.getElementById('vehiculosList');
            vehiculosList.innerHTML = ""; // Limpiar texto de carga
            data.forEach(vehiculo => {
                const vehicleDiv = document.createElement('div');
                vehicleDiv.classList.add('vehicleItem');
                vehicleDiv.innerHTML = `
                    <p><strong>Placa:</strong> ${vehiculo.placa}</p>
                    <p><strong>Modelo:</strong> ${vehiculo.modelo}</p>
                    <p><strong>Color:</strong> ${vehiculo.color}</p>
                    <p><strong>Puertas:</strong> ${vehiculo.puertas}</p>
                `;
                vehiculosList.appendChild(vehicleDiv);
            });
        })
        .catch(error => {
            console.error('Error:', error);
            document.getElementById('vehiculosList').innerHTML = "<p>Error al cargar los vehículos.</p>";
        });
};
