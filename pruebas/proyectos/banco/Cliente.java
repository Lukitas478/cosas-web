package pruebas.proyectos.banco;

public class Cliente {
private String nombre = " ";
private int plata = 0;

 public Cliente(String nombre){
        this.nombre = nombre;
    }


 public double depositar(int monto){
        return monto;
    }

    public double retirar(int monto){
        return monto;
    }




    
// setters y getters
public void setNombre(String nombre) {
    this.nombre = nombre;
}


public String getNombre() {
    return nombre;
}

public int getPlata() {
    return plata;
}

public void setPlata(int plata) {
    this.plata = plata;
}

   

   
}
