const fs = require('fs');
const path = require('path');

const routesDir = path.join(__dirname, 'routes');
const files = fs.readdirSync(routesDir);

files.forEach(file => {
    const filePath = path.join(routesDir, file);
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Remove the imports
    content = content.replace(/const authenticate = require\(["'].*auth["']\);\n?/g, '');
    content = content.replace(/const authorize = require\(["'].*roleMiddleware["']\);\n?/g, '');
    
    // Remove the middleware from route definitions
    content = content.replace(/,\s*authenticate/g, '');
    content = content.replace(/,\s*authorize\([^)]+\)/g, '');
    
    fs.writeFileSync(filePath, content);
});
console.log('Removed authenticate/authorize from all routes');
