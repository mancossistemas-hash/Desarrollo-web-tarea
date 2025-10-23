package com.TareaJson.tarea.Vehiculo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class VehiculoService {

    @Autowired
    private VehiculoRepository vehiculoRepository;

    public Vehiculo addVehiculo(Vehiculo vehiculo) {
        return vehiculoRepository.save(vehiculo);
    }

    public Vehiculo updateVehiculo(Long id, Vehiculo vehiculo) {
        Vehiculo existingVehiculo = vehiculoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehículo no encontrado con id: " + id));
        existingVehiculo.setPlaca(vehiculo.getPlaca());
        existingVehiculo.setModelo(vehiculo.getModelo());
        existingVehiculo.setColor(vehiculo.getColor());
        existingVehiculo.setPuertas(vehiculo.getPuertas());
        return vehiculoRepository.save(existingVehiculo);
    }

    // Método para obtener un vehículo por su ID
    public Vehiculo getVehiculoById(Long id) {
        return vehiculoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Vehículo no encontrado con id: " + id));
    }

    public List<Vehiculo> getAllVehiculo(){
        return vehiculoRepository.findAll();
    }
}
