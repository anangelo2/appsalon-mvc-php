<h1 class="nombre-pagina">Recuperar Password</h1>
<p class="descipcion-pagina">Coloca tu nuevo password a continuación</p>
<?php include_once __DIR__ . "/../templates/alertas.php"; 
if($error){
    return;
}
?>
<form method="POST" class="formulario">
    <div class="campo">
        <label for="password">Password</label>
        <input type="password" class="" id="password" placeholder="Tú Contraseña" name="password">
    </div>
    <input type="submit" class="boton" value="Guardar Nuevo Contraseña">
</form>

<div class="acciones">
    <a href="/">¿Ya tienes cuenta? Iniciar sesión</a>
    <a href="/crear-cuenta">¿Aún no tienes cuenta? Obtener una</a>
</div>