# 🏍️ Moto-Taxi Fare Calculator

A lightweight, responsive web application and CLI script that calculates estimated motorcycle taxi fares based on trip distance and surge pricing. Built to translate spreadsheet-based pricing models into clean, accessible web software.

🔗 **[Try the Live App Here](https://sov-zero.github.io/moto-taxi-fare-calculator/)**

---

## 📸 App Preview

![Moto-Taxi Fare Calculator Screenshot](./preview.png)

---

## ✨ Features
* **Instant Fare Calculation:** Computes total trip cost in Philippine Pesos (`₱`) based on distance in kilometers.
* **Dynamic Surge Pricing:** Toggleable **Rush Hour Surge (+20%)** multiplier for peak traffic hours.
* **Input Validation:** Prevents invalid or empty distance entries with clear error feedback.
* **Dual Execution:** Run interactively in any web browser (`index.html`) or directly via Node.js in the terminal (`calculator.js`).

---

## 🧮 Pricing Logic
The fare engine follows standard base-plus-distance tiering:
* **Base Fare (First 2 km):** `₱50.00`
* **Additional Distance:** `+₱10.00` per kilometer beyond 2 km
* **Rush Hour Surge:** `1.2x` multiplier applied to the subtotal when active

---

## 🛠️ Tech Stack
* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Runtime / CLI:** Node.js
* **Hosting & Version Control:** Git, GitHub, GitHub Pages

---

## 🚀 How to Run Locally

1. **Clone the repository:**
   ```bash
   git clone https://github.com
   ```
2. **Navigate to the project folder:**
   ```bash
   cd moto-taxi-fare-calculator
   ```
3. **Run in your browser:**
   Double-click `index.html` to open it in Chrome or any web browser.
4. **Or run the terminal script via Node.js:**
   ```bash
   node calculator.js
   ```

---

## 🗺️ Roadmap
- [x] Core fare calculation formula (`calculator.js`)
- [x] Interactive browser UI (`index.html`) & GitHub Pages deployment
- [ ] Live Trip History log table with running fare totals
- [ ] Pickup & Drop-off landmark inputs with automated distance estimation
- [ ] Mobile app prototype using React Native & Expo
