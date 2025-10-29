<?php

namespace Controllers;

use Model\Cita;
use Model\CitaServicio;
use Model\Servicio;

class APIController
{

    public static function index()
    {
        $servicios = Servicio::all();
        echo json_encode($servicios);
    }

    public static function guardar()
    {
        //Almacena la cita y devuelve el ID
         $cita = new Cita($_POST);
         $resultado = $cita->guardar();

         $id = $resultado['id'];


        //Almacena las citas y los servicios servicios
        $idServicios = explode(",", $_POST['servicios']); //genera un nuevo arreglo basado en la separacion del antiguo arreglo 

        //Almacena los servicios de la cita        
        foreach ($idServicios as $idServicio) {
            $args = [
                'citaId' => $id,
                'serviciosId' => $idServicio
            ];
            $citaServicio = new CitaServicio($args);
            $citaServicio->guardar();
        }

        echo json_encode(['resultado' => $resultado]);
    }

    public static function eliminar (){
        if($_SERVER['REQUEST_METHOD'] === 'POST'){
            $id = $_POST['id'];
            $cita = Cita::find($id);
            $cita->eliminar();
            header('Location: '.$_SERVER['HTTP_REFERER']);
        }
    }
}
