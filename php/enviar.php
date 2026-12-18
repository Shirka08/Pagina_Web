<?php

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

// Cargar PHPMailer
require __DIR__ . "/src/Exception.php";
require __DIR__ . "/src/PHPMailer.php";
require __DIR__ . "/src/SMTP.php";

// Cargar configuración
$config = require __DIR__ . "/config.php";

// Comprobar que el formulario se ha enviado
if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    die("Acceso no permitido.");
}

// Recoger los datos del formulario
$titulo = trim($_POST["titulo"] ?? "");
$tipo = $_POST["tipo"] ?? "";
$autor = trim($_POST["autor"] ?? "");
$generos = $_POST["genero"] ?? [];
$anio = trim($_POST["anio"] ?? "");
$sinopsis = trim($_POST["sinopsis"] ?? "");
$nombre = trim($_POST["nombre"] ?? "");
$motivo = trim($_POST["motivo"] ?? "");

// Comprobar los campos obligatorios
if (
    $titulo === "" ||
    $autor === "" ||
    !in_array($tipo, ["libro", "manga", "comic", "webtoon"], true) ||
    !is_array($generos) ||
    count($generos) === 0
) {
    die("Faltan datos obligatorios.");
}

// Preparar los géneros
$generosTexto = implode(", ", $generos);

// Crear el correo
$mail = new PHPMailer(true);

try {

    // Configuración SMTP
    $mail->isSMTP();
    $mail->SMTPDebug = 2;
    $mail->Debugoutput = 'html';
    $mail->Host = $config["servidor"];
    $mail->SMTPAuth = true;
    $mail->Username = $config["usuario"];
    $mail->Password = $config["password"];
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port = $config["puerto"];
    $mail->CharSet = "UTF-8";

    // Remitente y destinatario
    $mail->setFrom($config["usuario"], "Biblioteca Shade");
    $mail->addAddress($config["correo"]);

    // Contenido del correo
    $mail->isHTML(true);
    $mail->Subject = "Nueva recomendación: " . $titulo;

    $mail->Body = "
        <h2>Nueva recomendación</h2>
        <p><strong>Título:</strong> " . htmlspecialchars($titulo) . "</p>
        <p><strong>Tipo:</strong> " . htmlspecialchars($tipo) . "</p>
        <p><strong>Autor:</strong> " . htmlspecialchars($autor) . "</p>
        <p><strong>Géneros:</strong> " . htmlspecialchars($generosTexto) . "</p>
        <p><strong>Año:</strong> " . htmlspecialchars($anio) . "</p>
        <p><strong>Sinopsis:</strong> " . nl2br(htmlspecialchars($sinopsis)) . "</p>
        <p><strong>Usuario:</strong> " . htmlspecialchars($nombre) . "</p>
        <p><strong>Motivo:</strong> " . nl2br(htmlspecialchars($motivo)) . "</p>
    ";

    $mail->AltBody = "Nueva recomendación: $titulo. Autor: $autor. Tipo: $tipo.";

    // Enviar correo
    $mail->send();

    echo "¡Tu recomendación se ha enviado correctamente!";

} catch (Exception $error) {

    error_log($mail->ErrorInfo);
    echo "Error al enviar: " . htmlspecialchars($mail->ErrorInfo);

}
?>