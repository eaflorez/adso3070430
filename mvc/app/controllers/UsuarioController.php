<?php

require_once __DIR__.'/../models/UsuarioModel.php';

class AprendizController {
    // Este método se encarga de mostrar los detalles de UN solo aprendiz
    public function mostrarAprendiz($id) {
        $aprendizModel = new AprendizModel(); // Creamos un objeto del "Cerebro de los Datos"
        $aprendiz = $aprendizModel->obtenerAprendizPorId($id); // Le pedimos los datos de ESE aprendiz

        // Preparamos los datos para la "Pantalla de Detalle"
        $data = ['aprendiz' => $aprendiz];
        // Le decimos a PHP que cargue la "Pantalla de Detalle" y le pasamos los datos
        require_once __DIR__ . '/../views/usuario_view.php';
    }

    // Este método se encarga de mostrar una lista de TODOS los aprendices
    public function listarAprendices() {
        $aprendizModel = new AprendizModel(); // Creamos un objeto del "Cerebro de los Datos"
        $aprendices = $aprendizModel->obtenerTodosLosAprendices(); // Le pedimos la lista COMPLETA de aprendices

        // Preparamos los datos para la "Pantalla de Lista"
        $data = ['aprendices' => $aprendices];
        // Le decimos a PHP que cargue la "Pantalla de Lista" y le pasamos los datos
        require_once __DIR__ . '/../views/aprendices_list_view.php';
    }
}