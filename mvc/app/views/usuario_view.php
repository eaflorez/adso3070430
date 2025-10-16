<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Detalle del Aprendiz</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background-color: #f4f4f4;}
        .container { max-width: 600px; margin: 0 auto; background-color: #fff; padding: 20px; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        h1 { color: #333; text-align: center; }
        .aprendiz-info { border: 1px solid #007bff; padding: 15px; border-radius: 5px; background-color: #e7f3ff; margin-top: 20px;}
        .aprendiz-info p { margin: 8px 0; }
        .aprendiz-info strong { color: #0056b3; }
        .error { color: red; text-align: center; margin-top: 20px; }
        .back-link { display: block; text-align: center; margin-top: 30px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>Detalle del Aprendiz</h1>

        <?php if (isset($data['aprendiz']) && $data['aprendiz']): // Si el controlador nos pasó datos de UN aprendiz ?>
            <div class="aprendiz-info">
                <p><strong>ID:</strong> <?php echo htmlspecialchars($data['aprendiz']['id']); ?></p>
                <p><strong>Nombre:</strong> <?php echo htmlspecialchars($data['aprendiz']['nombre']); ?></p>
                <p><strong>Correo:</strong> <?php echo htmlspecialchars($data['aprendiz']['correo']); ?></p>
                <p><strong>Edad:</strong> <?php echo htmlspecialchars($data['aprendiz']['edad']); ?></p>
            </div>
        <?php else: // Si no se encontró el aprendiz o no hay datos ?>
            <p class="error">Aprendiz no encontrado.</p>
        <?php endif; ?>

        <div class="back-link">
            <a href="/3070430/mvc/public/index.php?action=listar">← Volver a la lista de aprendices</a>
        </div>
    </div>
</body>
</html>