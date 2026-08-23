# Neeraj Rajbhar — Portfolio

A responsive portfolio built with HTML, CSS and vanilla JavaScript.

## Features

- Responsive navigation
- Dark / Light theme toggle with saved preference
- Animated hero section and particle background
- Skill section with grouped proficiency bars
- Project cards with custom local illustrations
- Education timeline
- Two real certificates only:
  - Tutedude AI Tools Course — `TD-NEER-AIT-1153`
  - SciTech Innovation Hackathon 2025
- Contact form connected to EmailJS
- Resume download
- GitHub, LinkedIn and email links
- Scroll reveal animations

## Run

Open `index.html` directly or use VS Code Live Server.

## Contact form

The form uses FormSubmit and sends submissions to:

`neerajrajbhar56@gmail.com`

On the first real submission, FormSubmit may require email activation/confirmation. After activation, visitors can submit messages through the portfolio without opening an email client.

## Project images

The project illustrations are local SVG files inside:

`assets/projects/`

This keeps the portfolio fast and avoids broken external image links.


## EmailJS Contact Form Setup

The contact form is wired to EmailJS using the browser SDK. EmailJS requires three dashboard values: **Public Key**, **Service ID**, and **Template ID**.

1. Create an EmailJS account and connect your email service.
2. Create a contact template with these variables: `{{name}}`, `{{email}}`, `{{title}}`, `{{message}}`, and `{{time}}`.
3. Open `js/script.js`.
4. Replace `YOUR_PUBLIC_KEY`, `YOUR_SERVICE_ID`, and `YOUR_TEMPLATE_ID` with your real EmailJS values.
5. Run the portfolio with Live Server and submit the form.

The visitor's email is used as the **Reply-To** address in the EmailJS template so you can reply directly to them. Do not put an EmailJS private key in this browser project.
