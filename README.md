# 🚚 TransNova Logistics

A modern, responsive logistics website built with **React.js and Vite**, featuring a sleek dark-themed interface, smooth animations, interactive service cards, and a functional front-end freight enquiry form.

TransNova Logistics is a fictional logistics company website designed to provide a modern digital experience for customers looking to explore freight and transportation services.

**Live link:** [https://transnova.vercel.app/](https://transnova.vercel.app/)

---

## ✨ Features

- **Modern UI/UX** – Sleek dark-themed design with gradient overlays and a visually engaging hero section.
- **Fully Responsive** – Optimized layouts for mobile, tablet, and desktop screens with no horizontal overflow.
- **Glassmorphism Navbar** – Fixed navigation bar with a blur effect on scroll.
- **Animated Mobile Navigation** – Smooth transitions and an interactive mobile menu.
- **Floating Enquiry Form** – A visually appealing freight enquiry form positioned to overlap the hero section.
- **Interactive Services Grid** – Four-column CSS grid showcasing logistics services with hover animations and image-scale effects.
- **Form Validation** – Client-side validation with dynamic error messages and visual feedback.
- **Success Confirmation** – Displays a confirmation overlay after a valid form submission.
- **Reusable Components** – Modular React component architecture for easier maintenance and scalability.

---

## 🛠️ Tech Stack

| Technology         | Purpose                                     |
| ------------------ | ------------------------------------------- |
| React.js           | Front-end UI development                    |
| Vite               | Development server and build tool           |
| CSS3               | Styling, animations, and responsive layouts |
| CSS Grid & Flexbox | Page layouts and component positioning      |
| Lucide React       | Icon library                                |
| JavaScript         | Application logic and form validation       |

---

## 📂 Project Structure

```text
transnova-logistics/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── EnquiryForm.jsx
│   │   ├── EnquiryForm.css
│   │   ├── Hero.jsx
│   │   ├── Hero.css
│   │   ├── Navbar.jsx
│   │   ├── Navbar.css
│   │   ├── Services.jsx
│   │   └── Services.css
│   │
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

---

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- Git

### Installation

**1. Clone the repository**

```bash
git clone https://github.com/mr-coder30/transnova.git
```

**2. Navigate to the project directory**

```bash
cd transnova-logistics
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the following URL in your browser:

```text
http://localhost:5173
```

---

## 📝 Form Validation

The freight enquiry form includes custom client-side validation to improve the user experience and prevent invalid submissions.

### Validation Features

- Prevents submission when required fields are empty.
- Validates email addresses using regular expressions.
- Displays dynamic error messages for invalid inputs.
- Highlights invalid fields with red borders.
- Displays a success confirmation overlay after valid submissions.

### Submission Handling

The form uses `e.preventDefault()` to prevent the default browser submission behavior.

**Note:** This project currently uses front-end-only form handling. Enquiry data is not transmitted to a server or stored in a database. Successful submissions are simulated through a confirmation overlay.

---

## 📱 Responsive Design

The interface is designed to adapt to different screen sizes.

- **Desktop:** Full navigation, multi-column service grid, and spacious layouts.
- **Tablet:** Adaptable layouts with optimized spacing and component sizing.
- **Mobile:** Animated navigation menu, stacked layouts, and touch-friendly interactions.

---

## ⚠️ Disclaimer

TransNova Logistics is a fictional company created for a web development project.

The website is intended for demonstration and educational purposes only. It does not represent an actual logistics service provider.

---

## 👨‍💻 Author

**Mr-Coder30**

- GitHub: [@mr-coder30](https://github.com/mr-coder30)

---

⭐ If you find this project interesting, consider giving the repository a star!
