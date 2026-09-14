# Alke Wallet

Alke Wallet es una aplicación web educativa de billetera digital desarrollada como evaluación del módulo **Fundamentos del desarrollo Front-End**.

Permite iniciar sesión, consultar el saldo, depositar fondos, enviar dinero a contactos y revisar el historial de movimientos. La información se mantiene localmente en el navegador mediante `localStorage`.

## Funcionalidades

- Inicio y cierre de sesión con credenciales de demostración.
- Visualización y actualización dinámica del saldo.
- Depósito de fondos con descripción opcional.
- Envío de dinero con validación de saldo disponible.
- Registro y selección de contactos.
- Historial de ingresos y egresos.
- Cálculo de totales por tipo de movimiento.
- Limpieza del historial con confirmación previa.
- Diseño responsive para escritorio y dispositivos móviles.

## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Bootstrap 5
- jQuery
- Web Storage API (`localStorage`)
- Git y GitHub

## Capturas

### Inicio de sesión

![Inicio de sesión de Alke Wallet](docs/screenshots/login.png)

### Menú principal

![Menú principal con saldo y últimos movimientos](docs/screenshots/menu.png)

### Depósito de fondos

![Formulario para depositar fondos](docs/screenshots/deposito.png)

### Historial de movimientos

![Historial de transacciones de la billetera](docs/screenshots/movimientos.png)

## Flujo principal

1. El usuario ingresa con las credenciales de prueba.
2. La aplicación inicializa un saldo y movimientos de demostración.
3. Los depósitos aumentan el saldo y generan un nuevo movimiento.
4. Los envíos validan los fondos, descuentan el monto y registran la transacción.
5. Los datos permanecen disponibles mientras se conserve el almacenamiento local del navegador.

## Credenciales de prueba

```text
Correo: demo@alkewallet.cl
Contraseña: 123456
```

## Ejecución local

No requiere instalación ni compilación.

1. Clona o descarga este repositorio.
2. Abre `index.html` en el navegador.
3. También puedes ejecutarlo mediante la extensión Live Server de Visual Studio Code.

## Estructura del proyecto

```text
ALKE-WALLET
├── assets
│   ├── css
│   │   └── styles.css
│   └── js
│       └── app.js
├── docs
│   └── screenshots
│       ├── deposito.png
│       ├── login.png
│       ├── menu.png
│       └── movimientos.png
├── deposit.html
├── index.html
├── login.html
├── menu.html
├── sendmoney.html
└── transactions.html
```

## Alcance

Este proyecto es una simulación frontend con fines educativos. No utiliza backend ni procesa dinero real. Las credenciales y los datos almacenados en `localStorage` son exclusivamente demostrativos y no deben utilizarse para información sensible.

## Autor

Sebastián Fuentes
