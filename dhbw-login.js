// ==UserScript==
// @name         Moodle DHBW Auto Login
// @namespace    https://github.com/Crafter-Y
// @version      0.2
// @description  Automatic login to the DHBW Moodle, because the session is terminated way to often
// @author       Crafter-Y
// @homepage     https://github.com/Crafter-Y/dhbw-moodle-login-tm
// @match        https://moodle.dhbw.de/simplesaml/module.php/multiauth/discovery*
// @match        https://moodle.dhbw.de/simplesaml/module.php/core/loginuserpassorg*
// @run-at       document-end
// ==/UserScript==

(function () {
    'use strict';

    const USERNAME = 'username';
    const PASSWORD = 'password';
    const SCHOOL   = 'dh-karlsruhe.de';

    if (location.pathname.includes('multiauth/discovery')) {
        const tryClick = () => {
            const btn = document.getElementById('button-Student');
            if (!btn) return false;

            console.log('Go to student login"');
            btn.click();
            return true;
        };

        // try instant
        if (tryClick()) return;

        // try after js obsv
        const observer = new MutationObserver(() => {
            if (tryClick()) observer.disconnect();
        });

        observer.observe(document.body, {
            childList: true,
            subtree: true
        });

        return;
    }

    if (location.pathname.includes('loginuserpassorg')) {
        setTimeout(() => {
            const user = document.querySelector('input[name="username"]');
            const pass = document.querySelector('input[name="password"]');
            const org  = document.querySelector('select[name="organization"]');
            const form = user?.closest('form');

            if (!user || !pass || !org || !form) {
                console.warn('Login form not found');
                return;
            }

            user.value = USERNAME;
            pass.value = PASSWORD;
            org.value  = SCHOOL;

            user.dispatchEvent(new Event('input', { bubbles: true }));
            pass.dispatchEvent(new Event('input', { bubbles: true }));
            org.dispatchEvent(new Event('change', { bubbles: true }));

            console.log('Send login form');
            form.submit();
        }, Math.random() * 1000);
    }
})();