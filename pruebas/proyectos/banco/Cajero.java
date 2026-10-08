package pruebas.proyectos.banco;

public class Cajero {
    private int nro_cajero = 0;
    private double fondos = 0;

    public Cajero(int nro_cajero){
        this.nro_cajero = nro_cajero;
        this.fondos = 1000;
    }

    
    public String toString(){
        return "cajero numero " + nro_cajero + "monto total " + fondos;

    }



}
