package pruebas.proyectos.banco;


public class Main {
    public static void main(String[] args) {
        Cajero cajero1 = new Cajero(1);
        Cliente cliente1 = new Cliente("lucas");
        Banco miBanco = new Banco();
        miBanco.agregarCajero(cajero1);
        miBanco.agregarCliente(cliente1);

        
        for (Cajero cajero : miBanco.getCajeros()) {
            System.out.println(cajero);
        }


    }

}
