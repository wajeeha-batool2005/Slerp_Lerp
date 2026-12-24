# SLERP LERP Sphere

An interactive 3D visualization demonstrating **Spherical Linear Interpolation (SLERP)** and **Linear Interpolation (LERP)** using a rotating 3D sphere. Built with React, Three.js, and Vite, this project provides a visual demonstration of quaternion-based rotation and smooth color interpolation.

## 🌐 Live Demo

**Live Application:** https://wajeehabatool-slerp-lerp.vercel.app/

## 📌 Project Overview

SLERP LERP Sphere is a web-based 3D visualization project designed to demonstrate two important interpolation techniques used in computer graphics, animation, and 3D transformations.

The application displays a wireframe sphere that continuously rotates around a selected axis (X, Y, or Z). It also provides an interactive color slider that demonstrates how LERP gradually blends two colors based on an interpolation parameter.

## ✨ Features

- **Interactive 3D Sphere:** Displays a real-time rotating wireframe sphere.
- **SLERP Rotation:** Uses quaternion spherical linear interpolation to produce smooth rotational transitions.
- **Axis Selection:** Rotate the sphere around the X, Y, or Z axis.
- **LERP Color Interpolation:** Gradually blends the sphere's color from red to blue.
- **Interactive Slider:** Adjust the interpolation parameter (t) between 0 and 1.
- **Real-Time Rendering:** Updates the 3D scene continuously using Three.js.
- **Responsive Rendering:** Adjusts the camera and renderer dimensions when the browser window is resized.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| React 19 | User interface and component management |
| Three.js | 3D graphics and sphere rendering |
| JavaScript (ES Modules) | Application logic |
| Vite | Development server and build tool |
| CSS3 | Styling and slider customization |
| WebGL | Hardware-accelerated 3D rendering |

## ⚙️ Installation and Setup

Follow these steps to run the project locally.

### Prerequisites

Make sure you have installed:

- [Node.js](https://nodejs.org/) (LTS version recommended).
- npm (included with Node.js).
- Git (optional, for cloning the repository).

### 1. Clone the Repository

```bash
git clone https://github.com/wajeeha-batool2005/Slerp_Lerp
```

### 2. Navigate to the Project Directory

```bash
cd Slerp_Lerp
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173/
```

## 🎮 How to Use

1. Open the application in your web browser.
2. Observe the continuously rotating 3D wireframe sphere.
3. Select the **X, Y, or Z** button to change the sphere's rotation axis.
4. Locate the LERP slider on the right side of the screen.
5. Move the slider between 0 and 1.
6. Observe the sphere's color transitioning smoothly from red to blue.
7. Check the displayed interpolation parameter (t) to understand the relationship between the slider value and the resulting color.
