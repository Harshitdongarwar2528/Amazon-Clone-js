# 🛍️ JavaScript Amazon Clone (Client-Side Logic Heavy)

[![Built with HTML, CSS, & Vanilla JS](https://img.shields.io/badge/Stack-HTML%2FCSS%2FVanilla%20JS-blue)](https://www.javascript.com/)
[![Testing Framework: Jasmine](https://img.shields.io/badge/Tests-Jasmine-8A33A0)](https://jasmine.github.io/)

This is an e-commerce simulation built with **HTML, CSS, and vanilla JavaScript**. It functions as a **logic-intensive** project where the entire **backend simulation**—including data management, state persistence, and complex business logic—is handled robustly within the client-side JavaScript. This modular approach focuses on replicating full application architecture without using a server.

---

## ✨ Key Features & Focus

| Feature | Description | JS Emphasis |
| :--- | :--- | :--- |
| **Backend Simulation** | The JavaScript layer acts as the application's sole logic engine, managing data models and state persistence. | **Heavy** |
| **Modular Data Layer** | Critical business logic, product data, and cart state are isolated in the dedicated `data/` directory. | **High** |
| **OOP/Functional** | Demonstrates multiple approaches for managing complexity using **Object-Oriented Programming (OOP)** and **functional programming** techniques for data models. | **High** |
| **Full Checkout Flow** | Implements a realistic multi-step process including dynamic order summary, calculation of fees, and delivery options. | **Moderate** |
| **Robust Testing** | Core logic is backed by **Jasmine** unit tests to ensure data integrity and business rule compliance. | **Critical** |

---

## 🏗️ Project Structure

The project is organized to clearly separate the data logic, UI rendering, styling, and testing components.

```
JavaScript Amazon Clone/
├── Amazon.html
├── Checkout.html
├── Orders.html
├── Tracking.html
├── backend/
│   └── Products.json
├── data/
│   ├── Cart.js
│   ├── CartClass.js
│   ├── CartOOP.js
│   ├── DeliveryOption.js
│   ├── Order.js
│   └── Product.js
├── images/
├── icons/
├── scripts/
│   ├── Amazon.js
│   ├── Checkout.js
│   ├── checkout/
│   │   ├── OrderSummary.js
│   │   └── PaymentSummary.js
│   └── utils/
│       └── Money.js
├── styles/
│   ├── pages/
│   │   ├── checkout/
│   │   │   ├── CheckoutHeader.css
│   │   │   └── Checkout.css
│   │   ├── Amazon.css
│   │   ├── Orders.css
│   │   └── Tracking.css
│   └── shared/
│       ├── AmazonHeader.css
│       └── General.css
└── tests/
    └── *.js test files

```
## 📸 Screenshots

### 🏠 Home Page
![Home Page](./screenshots/home-page.png)

### 🛒 Shopping Cart
![Shopping Cart](./screenshots/cart-page.png)

### 💰 Checkout Page
![Checkout Page](./screenshots/checkout-page.png)

### 📦 Orders Page
![Orders Page](./screenshots/orders-page.png)

### 📍 Order Tracking
![Order Tracking](./screenshots/tracking-page.png)
## 🧪 Testing

The integrity of the client-side business logic (the "JS backend") is validated using the **Jasmine** testing framework. Tests cover crucial functions like money calculations, cart state manipulation, and product data consistency, ensuring the core application rules are enforced.

## 🚀 Getting Started

To run this project locally:

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/Harshitdongarwar2528/Amazon-Clone-js.git](https://github.com/Harshitdongarwar2528/Amazon-Clone-js.git)
    ```
2.  **Navigate to the directory:**
    ```bash
    cd Amazon-Clone-js
    ```
3.  **Open the main page:**
    Open the **`Amazon.html`** file directly in your web browser. No local server is required.

---

## 🧑‍💻 Development Stack

* **Frontend:** HTML5, CSS3
* **Logic:** Vanilla JavaScript (ES6+)
* **Testing:** Jasmine
