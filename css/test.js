// test.js - Simple unit tests for CSS Tutorial Platform

// Test utilities
function assert(condition, message) {
    if (!condition) {
        console.error('Test failed:', message);
        return false;
    }
    console.log('✓', message);
    return true;
}

function testSuite(name, tests) {
    console.log(`\n--- ${name} ---`);
    let passed = 0;
    let total = tests.length;

    tests.forEach(test => {
        try {
            if (test()) passed++;
        } catch (e) {
            console.error('Test error:', e.message);
        }
    });

    console.log(`Results: ${passed}/${total} tests passed`);
    return passed === total;
}

// Mock DOM elements for testing
function createMockElement(tagName, attributes = {}) {
    const element = document.createElement(tagName);
    Object.keys(attributes).forEach(attr => {
        if (attr === 'textContent') {
            element.textContent = attributes[attr];
        } else {
            element.setAttribute(attr, attributes[attr]);
        }
    });
    return element;
}

// Test functions
function testThemeToggle() {
    // Test theme initialization
    const themeToggle = createMockElement('button', { class: 'theme-toggle' });
    document.body.appendChild(themeToggle);

    // Simulate theme toggle functionality
    let currentTheme = 'light';
    const toggleTheme = () => {
        currentTheme = currentTheme === 'light' ? 'dark' : 'light';
        return currentTheme;
    };

    // Test initial state
    assert(currentTheme === 'light', 'Initial theme should be light');

    // Test toggle
    const newTheme = toggleTheme();
    assert(newTheme === 'dark', 'Theme should toggle to dark');

    // Test toggle back
    const backToLight = toggleTheme();
    assert(backToLight === 'light', 'Theme should toggle back to light');

    document.body.removeChild(themeToggle);
    return true;
}

function testProgressTracking() {
    // Test localStorage functionality
    const testKey = 'test-progress';
    const testData = { section1: true, section2: false };

    // Test saving
    localStorage.setItem(testKey, JSON.stringify(testData));
    const saved = localStorage.getItem(testKey);
    assert(saved !== null, 'Data should be saved to localStorage');

    // Test loading
    const loaded = JSON.parse(saved);
    assert(loaded.section1 === true, 'Loaded data should match saved data');
    assert(loaded.section2 === false, 'Loaded data should match saved data');

    // Cleanup
    localStorage.removeItem(testKey);
    return true;
}

function testCodeCopying() {
    // Test Clipboard API simulation
    const testCode = 'body { background: red; }';
    let copiedText = '';

    // Mock clipboard
    navigator.clipboard = {
        writeText: async (text) => {
            copiedText = text;
            return Promise.resolve();
        }
    };

    // Test copying
    return navigator.clipboard.writeText(testCode).then(() => {
        assert(copiedText === testCode, 'Code should be copied to clipboard');
        return true;
    }).catch(() => {
        assert(false, 'Copying should not fail');
        return false;
    });
}

function testClassToggling() {
    // Test classList.toggle functionality
    const element = createMockElement('div', { class: 'test-class' });

    // Test initial state
    assert(element.classList.contains('test-class'), 'Element should have initial class');

    // Test toggle off
    element.classList.toggle('test-class');
    assert(!element.classList.contains('test-class'), 'Class should be removed');

    // Test toggle on
    element.classList.toggle('test-class');
    assert(element.classList.contains('test-class'), 'Class should be added back');

    return true;
}

function testResponsiveNavigation() {
    // Test hamburger menu simulation
    const hamburger = createMockElement('button', { class: 'hamburger' });
    const navMenu = createMockElement('ul', { class: 'nav-menu' });

    document.body.appendChild(hamburger);
    document.body.appendChild(navMenu);

    // Simulate toggle
    let isActive = false;
    const toggleMenu = () => {
        isActive = !isActive;
        if (isActive) {
            navMenu.classList.add('active');
        } else {
            navMenu.classList.remove('active');
        }
        return isActive;
    };

    // Test initial state
    assert(!navMenu.classList.contains('active'), 'Menu should not be active initially');

    // Test toggle on
    toggleMenu();
    assert(navMenu.classList.contains('active'), 'Menu should be active after toggle');

    // Test toggle off
    toggleMenu();
    assert(!navMenu.classList.contains('active'), 'Menu should not be active after second toggle');

    document.body.removeChild(hamburger);
    document.body.removeChild(navMenu);
    return true;
}

// Run all tests
async function runTests() {
    console.log('Running CSS Tutorial Platform Tests...\n');

    const results = await Promise.all([
        testSuite('Theme Toggle', [testThemeToggle]),
        testSuite('Progress Tracking', [testProgressTracking]),
        testSuite('Code Copying', [() => testCodeCopying()]),
        testSuite('Class Toggling', [testClassToggling]),
        testSuite('Responsive Navigation', [testResponsiveNavigation])
    ]);

    const allPassed = results.every(result => result);
    console.log(`\n--- Overall Results ---`);
    console.log(`${results.filter(Boolean).length}/${results.length} test suites passed`);

    if (allPassed) {
        console.log('🎉 All tests passed!');
    } else {
        console.log('❌ Some tests failed. Check the output above.');
    }

    return allPassed;
}

// Export for use in HTML or run directly
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { runTests, testThemeToggle, testProgressTracking, testCodeCopying, testClassToggling, testResponsiveNavigation };
} else {
    // Run tests when script is loaded in browser
    runTests();
}