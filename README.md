# Stylus Architecture Project

A comprehensive CSS architecture using the Stylus preprocessor with a modular file structure. This project includes a complete website page along with an administrative panel interface for styling control.

## Project Structure

```
stylus-architecture/
├── dist/
│   ├── css/
│   │   └── styles.css
│   └── js/
│       ├── gallery.js
│       └── admin.js
├── public/
│   ├── index.html
│   └── admin.html
├── src/
│   ├── js/
│   │   ├── gallery.js
│   │   └── admin.js
│   └── stylus/
│       └── main/
│           ├── _variables.styl
│           ├── _mixins.styl
│           ├── _base.styl
│           ├── _gallery.styl
│           ├── _lightbox.styl
│           ├── _admin-panel.styl
│           └── main.styl
├── build.js
└── package.json
```

## Features

1. **Modular Stylus Architecture**: Each component has its own dedicated Stylus file for better organization and maintainability.
2. **CSS Variables**: Dynamic styling through CSS variables that can be controlled via the admin panel.
3. **Admin Panel**: Interface for managing and controlling the styling of the gallery project.
4. **Responsive Design**: Gallery and lightbox components are fully responsive for different screen sizes.
5. **Configuration System**: Save and reset styling preferences through localStorage.

## Installation

1. Clone the repository
2. Navigate to the project directory
3. Install dependencies:
   ```
   npm install
   ```

## Usage

### Development

To compile Stylus to CSS and copy JavaScript files to the dist directory:
```
npm run build
```

To compile Stylus to CSS only:
```
npm run build:css
```

To watch Stylus files for changes and automatically compile:
```
npm run watch
```

### Admin Panel Controls

The admin panel allows you to customize the following aspects of the gallery:

1. **Colors**:
   - Primary color
   - Secondary color
   - Accent color
   - Text color
   - Background color
   - Lightbox background color

2. **Gallery Settings**:
   - Thumbnail size
   - Gallery spacing

3. **Lightbox Settings**:
   - Show/hide navigation arrows

All settings are saved to localStorage and persist between page reloads.

## File Descriptions

### Stylus Files

- `_variables.styl`: Contains CSS variables and Stylus variables for consistent styling
- `_mixins.styl`: Reusable Stylus mixins for common styling patterns
- `_base.styl`: Base styles for the entire project
- `_gallery.styl`: Styles specific to the gallery component
- `_lightbox.styl`: Styles specific to the lightbox modal
- `_admin-panel.styl`: Styles for the administrative panel interface
- `main.styl`: Main file that imports all other Stylus files

### JavaScript Files

- `gallery.js`: Implements the image gallery functionality with lightbox display
- `admin.js`: Handles the admin panel configuration system and dynamic styling

### HTML Files

- `index.html`: Main gallery page
- `admin.html`: Standalone admin panel page

## How It Works

1. The Stylus files are compiled into a single CSS file using the build script
2. CSS variables are used throughout the styles to enable dynamic styling
3. The admin panel interface allows users to modify these CSS variables
4. Settings are saved to localStorage and applied when the page loads
5. The gallery functionality is implemented with vanilla JavaScript