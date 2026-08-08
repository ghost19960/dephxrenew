const fs = require('fs');
const path = require('path');

function processFile(filePath) {
    if (filePath === 'src/app/page.tsx') return;
    
    let content = fs.readFileSync(filePath, 'utf8');
    
    // Replace text-foreground with text-muted-foreground in specific patterns
    content = content.replace(/<p className="([^"]*)text-foreground([^"]*)"/g, '<p className="$1text-muted-foreground$2"');
    content = content.replace(/text-xs font-mono text-foreground/g, 'text-xs font-mono text-muted-foreground');
    content = content.replace(/text-sm text-foreground/g, 'text-sm text-muted-foreground');
    content = content.replace(/text-foreground font-light/g, 'text-muted-foreground font-light');
    content = content.replace(/text-foreground\/80/g, 'text-muted-foreground');
    
    fs.writeFileSync(filePath, content);
}

const pages = [
    'src/app/about/page.tsx',
    'src/app/collaboration/page.tsx',
    'src/app/contact/page.tsx',
    'src/app/intellectual-property/page.tsx',
    'src/app/publications/page.tsx',
    'src/app/research/page.tsx',
    'src/app/privacy/page.tsx'
];

pages.forEach(p => {
    if (fs.existsSync(p)) processFile(p);
});
