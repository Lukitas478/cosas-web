package pruebas.proyectos;

import javax.swing.*;
import java.awt.*;
import java.awt.event.ActionEvent;
import java.awt.event.ActionListener;

public class calculadora extends JFrame implements ActionListener {
    private JTextField pantalla;
    private double num1, num2, resultado;
    private char operador;

    public calculadora() {
        setTitle("Calculadora");
        setSize(300, 400);
        setDefaultCloseOperation(EXIT_ON_CLOSE);
        setLayout(new BorderLayout());

        pantalla = new JTextField();
        pantalla.setEditable(false);
        pantalla.setHorizontalAlignment(SwingConstants.RIGHT);
        add(pantalla, BorderLayout.NORTH);

        JPanel panelBotones = new JPanel(new GridLayout(4, 4, 5, 5));
        String[] botones = {
            "7", "8", "9", "/",
            "4", "5", "6", "*",
            "1", "2", "3", "-",
            "0", "C", "=", "+"
        };

        for (String texto : botones) {
            JButton boton = new JButton(texto);
            boton.addActionListener(this);
            panelBotones.add(boton);
        }

        add(panelBotones, BorderLayout.CENTER);
        setVisible(true);
    }

    @Override
    public void actionPerformed(ActionEvent e) {
        String comando = e.getActionCommand();

        if (comando.matches("[0-9]")) {
            pantalla.setText(pantalla.getText() + comando);
        } else if (comando.matches("[+\\-*/]")) {
            num1 = Double.parseDouble(pantalla.getText());
            operador = comando.charAt(0);
            pantalla.setText("");
        } else if (comando.equals("=")) {
            num2 = Double.parseDouble(pantalla.getText());
            switch (operador) {
                case '+': resultado = num1 + num2; break;
                case '-': resultado = num1 - num2; break;
                case '*': resultado = num1 * num2; break;
                case '/': resultado = num2 != 0 ? num1 / num2 : 0; break;
            }
            pantalla.setText(String.valueOf(resultado));
        } else if (comando.equals("C")) {
            pantalla.setText("");
        }
    }

    public static void main(String[] args) {
        new calculadora();
    }
}
