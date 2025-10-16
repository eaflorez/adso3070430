<?php

require_once __DIR__ . '/../../config/database.php';

class AprendizModel {
    private $db; // Aquí guardaremos la conexión a la base de datos

    // Cuando se crea un objeto de este Modelo, obtiene la conexión única a la BD
    public function __construct() {
        $this->db = Database::getConexion(); // Pide la conexión al "Teléfono de la Base de Datos"
    }

    // Método para buscar y traer un solo aprendiz por su "id"
    public function obtenerAprendizPorId($id) {
        // Preparamos la consulta para evitar que personas maliciosas inyecten código (¡MUY IMPORTANTE!)
        $stmt = $this->db->prepare("SELECT id, nombre, correo, edad FROM aprendices WHERE id = ?");
        // Le decimos que el '?' es un número entero ('i' de integer) y le pasamos el id
        $stmt->bind_param("i", $id);
        // Ejecutamos la consulta en la base de datos
        $stmt->execute();
        // Obtenemos los resultados de la consulta
        $resultado = $stmt->get_result();
        // Traemos la primera fila como un array con nombres de columnas (ej: ['nombre' => 'Ana'])
        $aprendiz = $resultado->fetch_assoc();
        // Cerramos la "puerta" de la consulta
        $stmt->close();
        return $aprendiz; // Devolvemos los datos del aprendiz (o nada si no lo encuentra)
    }

    // Método para buscar y traer a TODOS los aprendices
    public function obtenerTodosLosAprendices() {
        // Ejecutamos una consulta simple para traer todo de la tabla aprendices
        $resultado = $this->db->query("SELECT id, nombre, correo, edad FROM aprendices");
        // Creamos un array vacío para guardar todos los aprendices
        $aprendices = [];
        // Recorremos cada fila que nos devuelve la base de datos
        while ($fila = $resultado->fetch_assoc()) {
            $aprendices[] = $fila; // Añadimos cada fila al array de aprendices
        }
        // Liberamos la memoria usada por el resultado
        $resultado->free();
        return $aprendices; // Devolvemos el array con todos los aprendices (puede estar vacío)
    }
}
