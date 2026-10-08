package pruebas.proyectos.banco;

import java.util.ArrayList;


public class Banco {
    private ArrayList<Cajero> cajeros;
    private ArrayList<Cliente> clientes;
    
    public Banco() {
        this.cajeros = new ArrayList<>();
        this.clientes = new ArrayList<>();
        
    }

    public void agregarCajero(Cajero cajero){
        cajeros.add(cajero);
    }

    public void agregarCliente(Cliente cliente){
        clientes.add(cliente);
    }

    public ArrayList<Cajero> getCajeros() {
        return cajeros;
    }


    public void setCajeros(ArrayList<Cajero> cajeros) {
        this.cajeros = cajeros;
    }


    public ArrayList<Cliente> getClientes() {
        return clientes;
    }


    public void setClientes(ArrayList<Cliente> clientes) {
        this.clientes = clientes;
    }




      
    
}
