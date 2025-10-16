<?php
$host = "simonky.com";
$user = "simonky_usrNTD";
$pass = "D!(POM]QhG}e";
$dbname = "simonky_ntdUTS";

// Crear conexión
$conn = new mysqli($host, $user, $pass, $dbname);

// Verificar conexión
if ($conn->connect_error) {
    die("Error de conexión: " . $conn->connect_error);
}

// Consulta
$sql = "SELECT id, nombre, precio FROM productos";
$result = $conn->query($sql);

// HTML simple
echo "<table border='1'>";
echo "<tr><th>ID</th><th>Nombre</th><th>Precio</th></tr>";

if ($result->num_rows > 0) {
    while($row = $result->fetch_assoc()) {
        echo "<tr>";
        echo "<td>" . $row['id'] . "</td>";
        echo "<td>" . $row['nombre'] . "</td>";
        echo "<td>" . $row['precio'] . "</td>";
        echo "</tr>";
    }
} else {
    echo "<tr><td colspan='3'>No hay productos</td></tr>";
}

echo "</table>";

$conn->close();
?>
