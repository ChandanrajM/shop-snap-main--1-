import fs from 'fs';
import path from 'path';

function convertToJSX(html) {
  // Extract body
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  if (!bodyMatch) return '';
  let content = bodyMatch[1];
  
  // Remove BottomNavBar and FAB from home because it's in BottomNav component
  content = content.replace(/<!-- BottomNavBar -->[\s\S]*?(?=<!-- Primary FAB -->|<\/body>)/i, '');
  content = content.replace(/<!-- Primary FAB -->[\s\S]*?(?=<\/body>)/i, '');
  
  // class to className
  content = content.replace(/class=/g, 'className=');
  // for to htmlFor
  content = content.replace(/for=/g, 'htmlFor=');
  
  // Close img tags
  content = content.replace(/<img([^>]+?)(?<!\/)>/g, '<img$1 />');
  // Close input tags
  content = content.replace(/<input([^>]+?)(?<!\/)>/g, '<input$1 />');
  // Close br tags
  content = content.replace(/<br>/g, '<br />');
  // Convert style="font-variation-settings: 'FILL' 1;" to style={{ fontVariationSettings: "'FILL' 1" }}
  content = content.replace(/style="([^"]+)"/g, (match, styles) => {
    const formatted = styles.split(';').filter(Boolean).map(s => {
      const parts = s.split(':');
      if(parts.length !== 2) return '';
      const key = parts[0].trim().replace(/-([a-z])/g, g => g[1].toUpperCase());
      const val = parts[1].trim();
      return `${key}: '${val}'`;
    }).join(', ');
    return `style={{ ${formatted} }}`;
  });
  
  return content;
}

const files = ['Home', 'Checkout', 'Shop', 'QRScanner', 'Merchant'];

files.forEach(name => {
  const file = path.join(process.cwd(), `scratch/${name}.html`);
  if (fs.existsSync(file)) {
    const html = fs.readFileSync(file, 'utf8');
    const jsx = convertToJSX(html);
    fs.writeFileSync(path.join(process.cwd(), `scratch/${name}.jsx`), jsx);
    console.log(`Converted ${name}`);
  }
});
