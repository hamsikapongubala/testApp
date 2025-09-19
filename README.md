# Calculator App

A modern, responsive calculator application built with HTML, CSS, and JavaScript. Features a clean, intuitive interface with support for basic arithmetic operations.

## Features

- **Basic Arithmetic Operations**: Addition (+), Subtraction (-), Multiplication (×), Division (÷)
- **Interactive UI**: Clean, modern design with hover effects and smooth animations
- **Keyboard Support**: Use your keyboard for faster input
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Accessibility**: ARIA labels for screen readers and proper focus management
- **Error Handling**: Graceful handling of invalid operations and division by zero

## Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- No additional dependencies required

### Installation

1. Clone the repository:
   ```bash
   git clone <your-github-repo-url>
   cd calculator
   ```

2. Open `index.html` in your web browser:
   - Double-click the file, or
   - Use Live Server extension in VS Code, or
   - Serve with any local web server

## Usage

### Mouse/Touch Input
- Click number buttons (0-9) to input numbers
- Click operator buttons (+, -, ×, ÷) for arithmetic operations
- Click "=" to calculate the result
- Click "C" to clear the entire display
- Click "⌫" to delete the last entered character

### Keyboard Input
- **Numbers**: 0-9
- **Operators**: +, -, *, /
- **Calculate**: Enter or =
- **Clear**: Escape
- **Delete**: Backspace or Delete
- **Decimal**: . (period)

## Project Structure

```
calculator/
├── index.html          # Main HTML structure
├── style.css           # CSS styles and responsive design
├── script.js           # JavaScript functionality
├── README.md           # Project documentation
└── .github/
    └── copilot-instructions.md    # Copilot workspace instructions
```

## Technical Details

### HTML
- Semantic structure with proper ARIA labels
- Grid layout for calculator buttons
- Accessible form controls

### CSS
- Modern glassmorphism design with backdrop filter
- CSS Grid for responsive button layout
- Smooth animations and hover effects
- Mobile-first responsive design

### JavaScript
- Event-driven architecture
- Keyboard event handling
- Input validation and error handling
- Floating-point precision management

## Browser Compatibility

- Chrome 88+
- Firefox 84+
- Safari 14+
- Edge 88+

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- Design inspired by modern calculator interfaces
- Built with vanilla HTML, CSS, and JavaScript for maximum compatibility
- Accessibility guidelines following WCAG 2.1 standards