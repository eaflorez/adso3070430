// script.js - Core JavaScript for CSS Tutorial Platform

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initCodeCopying();
    initStyleToggling();
    initHamburgerMenu();
    initThemeToggle();
    initProgressTracking();
    initRealTimeEditor();
});

// Code Copying Functionality
function initCodeCopying() {
    const copyButtons = document.querySelectorAll('.copy-btn');

    copyButtons.forEach(button => {
        button.addEventListener('click', async function() {
            const code = this.getAttribute('data-code');

            try {
                await navigator.clipboard.writeText(code);
                // Visual feedback
                const originalText = this.textContent;
                this.textContent = 'Copied!';
                this.style.backgroundColor = '#28a745';

                setTimeout(() => {
                    this.textContent = originalText;
                    this.style.backgroundColor = '';
                }, 2000);
            } catch (err) {
                console.error('Failed to copy: ', err);
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = code;
                document.body.appendChild(textArea);
                textArea.select();
                document.execCommand('copy');
                document.body.removeChild(textArea);

                const originalText = this.textContent;
                this.textContent = 'Copied!';
                setTimeout(() => {
                    this.textContent = originalText;
                }, 2000);
            }
        });
    });
}

// Style Toggling Functionality
function initStyleToggling() {
    const toggleButtons = document.querySelectorAll('.toggle-btn');

    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            const className = this.getAttribute('data-class');

            const elements = document.querySelectorAll(target);
            elements.forEach(element => {
                element.classList.toggle(className);
            });

            // Update button text
            const isActive = elements[0] && elements[0].classList.contains(className);
            this.textContent = isActive ? 'Remove Style' : 'Apply Style';
        });
    });
}

// Hamburger Menu Toggle
function initHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('active');

            // Animate hamburger
            const spans = this.querySelectorAll('span');
            spans.forEach((span, index) => {
                if (navMenu.classList.contains('active')) {
                    if (index === 0) span.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) span.style.opacity = '0';
                    if (index === 2) span.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    span.style.transform = 'none';
                    span.style.opacity = '1';
                }
            });
        });
    }
}

// Theme Toggle Functionality
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');

    if (themeToggle) {
        // Load saved theme
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);
        themeToggle.textContent = savedTheme === 'dark' ? 'Light Mode' : 'Dark Mode';

        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

            document.documentElement.setAttribute('data-theme', newTheme);
            localStorage.setItem('theme', newTheme);
            this.textContent = newTheme === 'dark' ? 'Light Mode' : 'Dark Mode';
        });
    }
}

// Progress Tracking with localStorage
function initProgressTracking() {
    const sections = document.querySelectorAll('.tutorial-section');
    const progressKey = 'css-tutorial-progress';

    // Load saved progress
    let progress = JSON.parse(localStorage.getItem(progressKey)) || {};

    sections.forEach((section, index) => {
        const sectionId = section.id;
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.id = `progress-${sectionId}`;
        checkbox.checked = progress[sectionId] || false;

        const label = document.createElement('label');
        label.htmlFor = `progress-${sectionId}`;
        label.textContent = ' Mark as Complete';
        label.style.marginLeft = '1rem';
        label.style.fontSize = '0.9rem';

        section.querySelector('h2').appendChild(checkbox);
        section.querySelector('h2').appendChild(label);

        checkbox.addEventListener('change', function() {
            progress[sectionId] = this.checked;
            localStorage.setItem(progressKey, JSON.stringify(progress));
        });
    });
}

// Basic Real-Time Editor (Simple Implementation)
function initRealTimeEditor() {
    console.log('Initializing real-time editor...');
    // This is a simplified version. For a full editor, consider using CodeMirror or similar
    const codeExamples = document.querySelectorAll('.code-example');
    console.log('Found', codeExamples.length, 'code examples');

    codeExamples.forEach((codeExample, index) => {
        console.log('Processing code example', index);
        const preElement = codeExample.querySelector('pre');
        const codeBlock = preElement ? preElement.querySelector('code') : null;

        if (!preElement || !codeBlock) {
            console.warn('Pre or code element not found in code example', index);
            return;
        }

        const editButton = document.createElement('button');
        editButton.textContent = 'Edit Code';
        editButton.className = 'btn btn-secondary';
        editButton.style.marginTop = '0.5rem';

        let originalCode = codeBlock.textContent.trim();
        let isEditing = false;
        let currentTextarea = null;

        // Find the corresponding preview
        const preview = codeExample.nextElementSibling;
        if (!preview || !preview.classList.contains('preview')) {
            console.warn('No preview found for code example', index);
            return;
        }

        console.log('Code example', index, 'initialized with preview');

        editButton.addEventListener('click', function() {
            console.log('Edit button clicked for example', index, 'isEditing:', isEditing);
            if (!isEditing) {
                const textarea = document.createElement('textarea');
                textarea.value = originalCode;
                textarea.style.width = '100%';
                textarea.style.minHeight = '100px';
                textarea.style.fontFamily = 'monospace';

                try {
                    preElement.replaceChild(textarea, codeBlock);
                    currentTextarea = textarea;
                    this.textContent = 'Apply Changes';
                    isEditing = true;
                    textarea.focus();
                    console.log('Switched to edit mode for example', index);
                } catch (e) {
                    console.error('Error replacing code with textarea:', e);
                }
            } else {
                if (currentTextarea) {
                    const newCode = currentTextarea.value.trim();
                    const newCodeBlock = document.createElement('code');
                    newCodeBlock.textContent = newCode;

                    try {
                        preElement.replaceChild(newCodeBlock, currentTextarea);
                        console.log('Applied changes for example', index, 'new code length:', newCode.length);

                        // Update references for subsequent edits
                        originalCode = newCode;

                        // Apply the CSS to the preview
                        // Remove previous dynamic styles for this preview
                        const existingStyle = preview.querySelector('style.dynamic-css');
                        if (existingStyle) {
                            existingStyle.remove();
                        }

                        // Add new style to preview
                        const style = document.createElement('style');
                        style.className = 'dynamic-css';
                        style.textContent = newCode;
                        preview.appendChild(style);
                        console.log('Applied CSS to preview for example', index);
                    } catch (e) {
                        console.error('Error applying changes:', e);
                    }
                }
                this.textContent = 'Edit Code';
                isEditing = false;
                currentTextarea = null;
            }
        });

        codeExample.appendChild(editButton);
        console.log('Edit button added to code example', index);
    });
}

// Utility function for smooth scrolling to sections
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add smooth scrolling to navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        scrollToSection(targetId);
    });
});