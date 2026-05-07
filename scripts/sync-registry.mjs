import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const __dirname = path.resolve();
const NATIVIX_DIR = path.resolve(__dirname, '../nativix');
const WEB_REGISTRY_DIR = path.resolve(__dirname, 'public/registry');

async function sync() {
  console.log('🚀 Syncing Kibra Registry...');
  
  try {
    // 1. Build registry in nativix
    console.log('🏗️ Building registry in nativix...');
    // We run npm run build to ensure dist is up to date before running build-registry
    execSync('npm run build', { cwd: NATIVIX_DIR, stdio: 'inherit' });
    execSync('npm run build-registry', { cwd: NATIVIX_DIR, stdio: 'inherit' });
    
    // 2. Ensure web registry dir exists
    if (!fs.existsSync(WEB_REGISTRY_DIR)) {
      fs.mkdirSync(WEB_REGISTRY_DIR, { recursive: true });
    }
    
    // 3. Clear existing registry files
    console.log('🧹 Clearing old registry files...');
    const existingFiles = fs.readdirSync(WEB_REGISTRY_DIR);
    for (const file of existingFiles) {
      if (file !== '.gitkeep') {
        fs.rmSync(path.join(WEB_REGISTRY_DIR, file), { recursive: true, force: true });
      }
    }
    
    // 4. Copy built files
    console.log('📦 Copying files to web/public/registry...');
    const sourceDir = path.join(NATIVIX_DIR, 'dist-registry');
    if (!fs.existsSync(sourceDir)) {
      throw new Error(`Source directory not found: ${sourceDir}`);
    }
    
    const filesToCopy = fs.readdirSync(sourceDir);
    for (const file of filesToCopy) {
      fs.copyFileSync(
        path.join(sourceDir, file),
        path.join(WEB_REGISTRY_DIR, file)
      );
      console.log(`   ✔ ${file}`);
    }
    
    console.log('\n✨ Registry synced successfully!');
  } catch (err) {
    console.error('\n❌ Sync failed:', err.message);
    process.exit(1);
  }
}

sync();
