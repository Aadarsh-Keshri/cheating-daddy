#!/usr/bin/env node

/**
 * Quick Migration Test Script
 * Run this to verify the React migration is working
 */

const fs = require('fs');
const path = require('path');

console.log('\n🧪 Testing React Migration...\n');

const tests = [];
let passed = 0;
let failed = 0;

// Test 1: Check if required files exist
function testFilesExist() {
    const requiredFiles = [
        'webpack.config.js',
        'src/renderer/index.jsx',
        'src/renderer/App.jsx',
        'src/renderer/index.html',
        'src/renderer/styles.css',
        'src/renderer/components/Header.jsx',
        'src/renderer/components/views/MainView.jsx',
        'src/renderer/components/views/CustomizeView.jsx',
        'src/renderer/components/views/HelpView.jsx',
        'src/renderer/components/views/HistoryView.jsx',
        'src/renderer/components/views/AssistantView.jsx',
        'src/renderer/components/views/OnboardingView.jsx',
        'src/renderer/components/views/AdvancedView.jsx',
    ];

    const missing = requiredFiles.filter(file => !fs.existsSync(path.join(__dirname, file)));
    
    if (missing.length === 0) {
        console.log('✅ All React component files exist');
        return true;
    } else {
        console.log('❌ Missing files:', missing.join(', '));
        return false;
    }
}

// Test 2: Check if dist folder exists
function testDistExists() {
    if (fs.existsSync(path.join(__dirname, 'dist'))) {
        console.log('✅ Dist folder exists');
        return true;
    } else {
        console.log('⚠️  Dist folder not found (run: npm run build:renderer:dev)');
        return false;
    }
}

// Test 3: Check if dist/index.html exists
function testDistHtml() {
    const htmlPath = path.join(__dirname, 'dist', 'index.html');
    if (fs.existsSync(htmlPath)) {
        const content = fs.readFileSync(htmlPath, 'utf8');
        if (content.includes('renderer.js')) {
            console.log('✅ Built HTML file is valid');
            return true;
        } else {
            console.log('❌ HTML file missing script reference');
            return false;
        }
    } else {
        console.log('⚠️  dist/index.html not found (run: npm run build:renderer:dev)');
        return false;
    }
}

// Test 4: Check if package.json has React dependencies
function testPackageJson() {
    const pkg = require('./package.json');
    const hasReact = pkg.dependencies && pkg.dependencies.react;
    const hasReactDom = pkg.dependencies && pkg.dependencies['react-dom'];
    const hasWebpack = pkg.devDependencies && pkg.devDependencies.webpack;
    const hasBabel = pkg.devDependencies && pkg.devDependencies['@babel/core'];
    
    if (hasReact && hasReactDom && hasWebpack && hasBabel) {
        console.log('✅ All required dependencies installed');
        return true;
    } else {
        console.log('❌ Missing dependencies (run: npm install)');
        return false;
    }
}

// Test 5: Check if build scripts exist
function testBuildScripts() {
    const pkg = require('./package.json');
    const hasRendererBuild = pkg.scripts && pkg.scripts['build:renderer'];
    const hasStart = pkg.scripts && pkg.scripts['start'];
    
    if (hasRendererBuild && hasStart) {
        console.log('✅ Build scripts configured');
        return true;
    } else {
        console.log('❌ Build scripts missing in package.json');
        return false;
    }
}

// Test 6: Check webpack config
function testWebpackConfig() {
    try {
        const webpackConfig = require('./webpack.config.js');
        if (webpackConfig.entry && webpackConfig.output && webpackConfig.module) {
            console.log('✅ Webpack config is valid');
            return true;
        } else {
            console.log('❌ Webpack config incomplete');
            return false;
        }
    } catch (error) {
        console.log('❌ Webpack config error:', error.message);
        return false;
    }
}

// Test 7: Check component file sizes
function testComponentSizes() {
    const componentFiles = [
        'src/renderer/App.jsx',
        'src/renderer/components/Header.jsx',
        'src/renderer/components/views/MainView.jsx',
        'src/renderer/components/views/CustomizeView.jsx',
    ];
    
    let allGood = true;
    componentFiles.forEach(file => {
        const filePath = path.join(__dirname, file);
        if (fs.existsSync(filePath)) {
            const stats = fs.statSync(filePath);
            if (stats.size === 0) {
                console.log(`❌ ${file} is empty`);
                allGood = false;
            }
        }
    });
    
    if (allGood) {
        console.log('✅ All components have content');
        return true;
    }
    return false;
}

// Test 8: Check CSS files
function testCssFiles() {
    const cssFiles = [
        'src/renderer/styles.css',
        'src/renderer/App.css',
        'src/renderer/components/Header.css',
    ];
    
    const missing = cssFiles.filter(file => !fs.existsSync(path.join(__dirname, file)));
    
    if (missing.length === 0) {
        console.log('✅ All CSS files exist');
        return true;
    } else {
        console.log('❌ Missing CSS files:', missing.join(', '));
        return false;
    }
}

// Test 9: Check documentation
function testDocumentation() {
    const docs = [
        'QUICKSTART.md',
        'ARCHITECTURE.md',
        'MIGRATION_SUMMARY.md',
        'REACT_MIGRATION.md',
        'TESTING_GUIDE.md',
    ];
    
    const missing = docs.filter(file => !fs.existsSync(path.join(__dirname, file)));
    
    if (missing.length === 0) {
        console.log('✅ All documentation files present');
        return true;
    } else {
        console.log('⚠️  Missing docs:', missing.join(', '));
        return true; // Not critical
    }
}

// Run all tests
const testSuite = [
    { name: 'Files Exist', fn: testFilesExist },
    { name: 'Dist Folder', fn: testDistExists },
    { name: 'Built HTML', fn: testDistHtml },
    { name: 'Package.json', fn: testPackageJson },
    { name: 'Build Scripts', fn: testBuildScripts },
    { name: 'Webpack Config', fn: testWebpackConfig },
    { name: 'Component Sizes', fn: testComponentSizes },
    { name: 'CSS Files', fn: testCssFiles },
    { name: 'Documentation', fn: testDocumentation },
];

testSuite.forEach(test => {
    try {
        if (test.fn()) {
            passed++;
        } else {
            failed++;
        }
    } catch (error) {
        console.log(`❌ ${test.name}: ${error.message}`);
        failed++;
    }
});

console.log('\n📊 Test Results:');
console.log(`   ✅ Passed: ${passed}`);
console.log(`   ❌ Failed: ${failed}`);
console.log(`   📈 Total:  ${testSuite.length}\n`);

if (failed === 0) {
    console.log('🎉 All tests passed! Migration looks good.\n');
    console.log('Next steps:');
    console.log('  1. npm start          - Test the app');
    console.log('  2. npm run make       - Build Windows installer\n');
    process.exit(0);
} else {
    console.log('⚠️  Some tests failed. Please review above.\n');
    console.log('Quick fixes:');
    console.log('  • npm install                    - Install dependencies');
    console.log('  • npm run build:renderer:dev     - Build React app\n');
    process.exit(1);
}
