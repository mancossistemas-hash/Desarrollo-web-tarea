package com.TareaJson.tarea.Vehiculo;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.bind.annotation.GetMapping;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/vehiculos")
public class VehiculoController {

    @Autowired
    private VehiculoService vehiculoService;

    @PostMapping("/add")
    public Vehiculo addVehiculo(@RequestBody Vehiculo vehiculo) {
        return vehiculoService.addVehiculo(vehiculo);
    }

    @PutMapping("/update/{id}")
    public Vehiculo updateVehiculo(@PathVariable Long id, @RequestBody Vehiculo vehiculo) {
        return vehiculoService.updateVehiculo(id, vehiculo);
    }

    // Método GET para obtener un vehículo por su ID
    @GetMapping("/{id}")
    public Vehiculo getVehiculo(@PathVariable Long id) {
        return vehiculoService.getVehiculoById(id);
    }

    @GetMapping("/all")
    public List<Vehiculo> getAllVehiculo() {
        return vehiculoService.getAllVehiculo();
    }
    
}
