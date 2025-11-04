// Parte 1: Definición de estructuras base
enum FuelType {
  Gasolina,
  Diesel,
  Electrico
}

// Información básica del vehículo
interface VehicleInfo {
  marca: string
  modelo: string
  anio: number
  tipoCombustible: FuelType
}

// Clase base para todos los vehículos
abstract class Vehicle {
  protected info: VehicleInfo
  protected kilometers: number = 0

  constructor(info: VehicleInfo) {
    this.info = info
  }

  // Métodos que deben implementar las clases hijas
  abstract start(): void
  abstract stop(): void

  // Aumenta los kilómetros recorridos
  drive(distance: number): void {
    this.kilometers += distance
    console.log(`${this.info.marca} ${this.info.modelo} recorrió ${distance} km. Total: ${this.kilometers} km.`)
  }

  // Devuelve la información del vehículo
  getInfo(): string {
    return `${this.info.marca} ${this.info.modelo} (${this.info.anio}) - ${FuelType[this.info.tipoCombustible]}`
  }
}

// Parte 2: Herencia y especialización
class Car extends Vehicle {
  start(): void {
    console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido encendido.`)
  }

  stop(): void {
    console.log(`El carro ${this.info.marca} ${this.info.modelo} ha sido apagado.`)
  }
}

class Truck extends Vehicle {
  start(): void {
    console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido encendido.`)
  }

  stop(): void {
    console.log(`El camión ${this.info.marca} ${this.info.modelo} ha sido apagado.`)
  }

  // Carga mercancía en el camión
  loadCargo(weight: number): void {
    console.log(`El camión ${this.info.marca} cargó ${weight} kg de mercancía.`)
  }
}

// Parte 3: Simulación asíncrona del viaje
async function simulateTrip(vehicle: Vehicle, distance: number, time: number): Promise<void> {
  console.log(`Iniciando recorrido de ${vehicle.getInfo()}.`)
  vehicle.start()
  await new Promise(resolve => setTimeout(resolve, time))
  vehicle.drive(distance)
  vehicle.stop()
  console.log(`El viaje con el ${vehicle.getInfo()} ha finalizado después de recorrer ${distance} km.`)
}

// Parte 5: Vehículo eléctrico (opcional)
interface ElectricFeatures {
  chargeBattery(): void
}

class ElectricCar extends Car implements ElectricFeatures {
  private batteryLevel: number = 50

  // Carga la batería del vehículo eléctrico
  chargeBattery(): void {
    this.batteryLevel = Math.min(100, this.batteryLevel + 30)
    console.log(`La batería del ${this.info.marca} ${this.info.modelo} se cargó al ${this.batteryLevel}%`)
  }

  start(): void {
    console.log(`El auto eléctrico ${this.info.marca} ${this.info.modelo} está encendido en modo silencioso.`)
  }

  stop(): void {
    console.log(`El auto eléctrico ${this.info.marca} ${this.info.modelo} se ha apagado.`)
  }
}

// Parte 4: Pruebas del sistema
async function main() {
  console.log("Sistema de Gestión de Vehículos Inteligentes")

  // Crear un carro y un camión
  const carro = new Car({ marca: "Toyota", modelo: "Corolla", anio: 2022, tipoCombustible: FuelType.Gasolina })
  const camion = new Truck({ marca: "Volvo", modelo: "FH16", anio: 2021, tipoCombustible: FuelType.Diesel })

  camion.loadCargo(5000)

  // Simulaciones secuenciales
  await simulateTrip(carro, 120, 2000)
  await simulateTrip(camion, 300, 4000)

  // Simulaciones paralelas
  console.log("Simulando viajes paralelos")
  await Promise.all([
    simulateTrip(carro, 50, 1000),
    simulateTrip(camion, 100, 2000)
  ])

  // Simulación con un vehículo eléctrico
  const tesla = new ElectricCar({
    marca: "Tesla",
    modelo: "Model 3",
    anio: 2024,
    tipoCombustible: FuelType.Electrico
  })

  tesla.chargeBattery()
  await simulateTrip(tesla, 200, 3000)
}

// Ejecutar el programa
main()