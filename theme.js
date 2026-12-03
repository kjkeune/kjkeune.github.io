// Light/dark theme: follows the system setting until the toggle is used, then remembers the choice.
// Loaded in <head> so the theme is set before the first paint.
(function () {
    const root = document.documentElement;
    const stored = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    root.dataset.theme = stored || (prefersDark ? 'dark' : 'light');

    // icons.svg relative to this script, so the same code works on pages at any folder depth
    const ICONS = new URL('images/icons.svg?v=2', document.currentScript.src).href;
    const icon = name => `<svg width="17" height="17" fill="currentColor" aria-hidden="true"><use href="${ICONS}#${name}"/></svg>`;

    document.addEventListener('DOMContentLoaded', () => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'theme-toggle';
        const update = () => {
            const dark = root.dataset.theme === 'dark';
            button.innerHTML = icon(dark ? 'sun' : 'moon');
            button.title = dark ? 'Switch to light mode' : 'Switch to dark mode';
            button.setAttribute('aria-label', button.title);
        };
        button.addEventListener('click', () => {
            root.dataset.theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
            localStorage.setItem('theme', root.dataset.theme);
            update();
        });
        update();
        document.body.appendChild(button);
    });
})();
