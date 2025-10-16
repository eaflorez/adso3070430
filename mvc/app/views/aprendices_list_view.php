<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lista de Aprendices</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background-color: #f4f4f4;}
        .container { max-width: 800px; margin: 0 auto; background-color: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        h1 { color: #333; text-align: center; }
        table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        th, td { border: 1px solid #ddd; padding: 10px; text-align: left; }
        th { background-color: #007bff; color: white; }
        tr:nth-child(even) { background-color: #f2f2f2; }
        .no-data { color: gray; text-align: center; margin-top: 20px;}
        .action-link { text-decoration: none; color: #007bff; font-weight: bold; }
        .action-link:hover { text-decoration: underline; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Lista de Aprendices ADSO</h1>

        <?php if (isset($data['aprendices']) && !empty($data['aprendices'])): // Si el controlador nos pasó una lista de aprendices ?>
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nombre</th>
                        <th>Correo</th>
                        <th>Edad</th>
                        <th>Acción</th>
                    </tr>
                </thead>
                <tbody>
                    <?php foreach ($data['aprendices'] as $aprendiz): // Recorremos cada aprendiz y creamos una fila ?>
                        <tr>
                            <td><?php echo htmlspecialchars($aprendiz['id']); ?></td>
                            <td><?php echo htmlspecialchars($aprendiz['nombre']); ?></td>
                            <td><?php echo htmlspecialchars($aprendiz['correo']); ?></td>
                            <td><?php echo htmlspecialchars($aprendiz['edad']); ?></td>
                            <td>
                                <a class="action-link" href="index.php?action=ver&id=<?php echo htmlspecialchars($aprendiz['id']); ?>">Ver Detalle</a>
                            </td>
                        </tr>
                    <?php endforeach; ?>
                </tbody>
            </table>
        <?php else: // Si no hay aprendices en la lista ?>
            <p class="no-data">No hay aprendices registrados en la base de datos.</p>
        <?php endif; ?>

        <div class="back-link" style="margin-top: 30px; text-align: center;">
            <a href="index.php?action=ver&id=4">Ver un Aprendiz por ID (Ej. 1)</a>
        </div>
    </div>
</body>
</html>