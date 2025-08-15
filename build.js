const stylus = require('stylus');
const fs = require('fs');
const path = require('path');

// Create dist directories if they don't exist
const distCssDir = path.join(__dirname, 'dist', 'css');
const distJsDir = path.join(__dirname, 'dist', 'js');

if (!fs.existsSync(distCssDir)) {
  fs.mkdirSync(distCssDir, { recursive: true });
}

if (!fs.existsSync(distJsDir)) {
  fs.mkdirSync(distJsDir, { recursive: true });
}

// Compile Stylus to CSS
const stylusFilePath = path.join(__dirname, 'src', 'stylus', 'main', 'main.styl');
const cssOutputPath = path.join(distCssDir, 'styles.css');

fs.readFile(stylusFilePath, 'utf8', (err, data) => {
  if (err) {
    console.error('Error reading Stylus file:', err);
    return;
  }

  stylus(data)
    .set('filename', stylusFilePath)
    .render((err, css) => {
      if (err) {
        console.error('Error compiling Stylus:', err);
        return;
      }

      fs.writeFile(cssOutputPath, css, (err) => {
        if (err) {
          console.error('Error writing CSS file:', err);
          return;
        }

        console.log('Stylus compiled successfully to CSS');
      });
    });
});

// Copy JavaScript files to dist
const jsFiles = [
  { src: path.join(__dirname, 'src', 'js', 'gallery.js'), dest: path.join(distJsDir, 'gallery.js') },
  { src: path.join(__dirname, 'src', 'js', 'admin.js'), dest: path.join(distJsDir, 'admin.js') }
];

jsFiles.forEach(file => {
  fs.copyFile(file.src, file.dest, (err) => {
    if (err) {
      console.error(`Error copying ${file.src}:`, err);
      return;
    }
    console.log(`Copied ${file.src} to ${file.dest}`);
  });
});