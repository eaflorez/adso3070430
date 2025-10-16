<?php

require_once __DIR__.'/../app/controllers/UsuarioController.php';

// Paso 1: Averiguar qué "acción" quiere el usuario
// Si la URL tiene algo como "?action=ver", guardamos 'ver'. Si no dice nada, por defecto es 'listar'.
$action = isset($_GET['action']) ? $_GET['action'] : 'listar';

// Paso 2: Averiguar si hay un "id" (solo si la acción necesita un id, como "ver")
// Convertimos el id a número entero para seguridad
$id = isset($_GET['id']) ? (int)$_GET['id'] : null;

// Paso 3: Creamos un objeto del "Director de Orquesta"
$controller = new AprendizController();

// Paso 4: Decidimos qué método del "Director de Orquesta" llamar, según la "acción" pedida
switch ($action) {
    case 'ver':
        // Si la acción es 'ver' y tenemos un ID válido
        if ($id !== null) {
            $controller->mostrarAprendiz($id); // Le decimos al Director que muestre un aprendiz con ese ID
        } else {
            // Si piden 'ver' pero sin ID, mostramos un error simple
            echo "Error: ID de aprendiz no especificado para la acción 'ver'.";
        }
        break;
    case 'listar':
    default: // Si la acción es 'listar' o si la acción no se reconoce, mostramos la lista
        $controller->listarAprendices(); // Le decimos al Director que muestre la lista de aprendices
        break;
}

// Opcional: Cerrar la conexión de la base de datos. PHP la cierra automáticamente al final.
// Database::cerrarConexion();

?>