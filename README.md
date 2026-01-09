# custom-dropdown-menu
custom dropdown menu that lets users select an item from a list. The dropdown should have a default state showing a placeholder text, an open state revealing all options, and a selected state where the chosen item is displayed. When an item is selected, the dropdown closes, and the selected item is highlighted.
Absolutely, Summer — here’s a clean, professional, beginner‑friendly README.md tailored to the exact project requirements. It’s structured the way dev communities expect, and it leaves room for you to expand if you decide to add accessibility, animations, or branding later.

🌼 Custom Dropdown Component
A simple, interactive custom dropdown built with HTML, CSS, and JavaScript. This project demonstrates DOM manipulation, event handling, and creating responsive UI components without relying on native <select> elements.

✨ Features
- Default placeholder state
- Click to open/close dropdown
- Smooth option selection
- Selected item highlighted
- Closes when clicking outside the component
- Clean, minimal, beginner‑friendly code structure

📁 Project Structure
/project-folder
  ├── index.html
  ├── styles.css
  └── script.js



🧱 HTML Overview
The dropdown is composed of:
- A visible “selected” area
- A hidden list of options
- Click and keyboard interactions handled via JavaScript
<div class="dropdown">
  <div class="dropdown-selected" tabindex="0">Select an option</div>
  <ul class="dropdown-list">
    <li data-value="option1">Option 1</li>
    <li data-value="option2">Option 2</li>
    <li data-value="option3">Option 3</li>
  </ul>
</div>



🎨 CSS Overview
The styles define:
- Default, open, and selected states
- Hover and active interactions
- Positioning and layout

⚡ JavaScript Overview
JavaScript handles:
- Toggling the dropdown open/closed
- Updating the selected value
- Highlighting the chosen option
- Closing the dropdown when clicking outside

🚀 How to Use
- Clone or download the project files
- Open index.html in your browser
- Click the dropdown to open it
- Select an option
- The selected item will appear in the main dropdown area

🧩 Future Enhancements (Optional)
If you want to expand this project, here are some great next steps:
- Add keyboard navigation (Enter, Space, Arrow keys)
- Add ARIA roles for accessibility
- Add open/close animations
- Convert it into a reusable JavaScript class or React component
- Style it to match your SASSy.code brand

📚 Skills Practiced
- DOM manipulation
- Event listeners
- State management
- CSS positioning
- Component‑based thinking

- <!--
MIT License

Copyright (c) 2026 Summer Davis

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights  
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell  
copies of the Software, and to permit persons to whom the Software is  
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in  
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR  
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,  
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE  
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER  
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING  
FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER  
DEALINGS IN THE SOFTWARE.
-->
