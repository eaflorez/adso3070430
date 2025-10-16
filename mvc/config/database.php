<?php

class Database {
    private static $conexion = null;

    private $host = 'localhost';
    private $usuario = 'root';   
    private $password = '';    
    private $nombre_bd = 'fichaadso';
    
     private function __construct() {

        self::$conexion = new mysqli($this->host, $this->usuario, $this->password, $this->nombre_bd);

        if (self::$conexion->connect_error) {
            die('Error de Conexión a la Base de Datos: ' . self::$conexion->connect_error);
        }
        echo "¡Conexión exitosa a la BD '{$this->nombre_bd}'! (Solo una vez)<br>";
    }

    public static function getConexion() {
        if (self::$conexion === null) {
            new Database(); 
        }
       
        return self::$conexion;
    }


    public static function cerrarConexion() {
        if (self::$conexion !== null) {
            self::$conexion->close();
            self::$conexion = null;
        }
    }



}