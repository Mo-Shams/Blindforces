chrome.storage.local.get({
    hideStandings: true, hideTags: true, hideTimeMemory: true,  
    hideTutorials: true, delayVerdicts: true, strictVerdicts: true, 
    blockOthersSubmissions: true, disableSubmissionUrl: true, 
    forceFileUpload: true, filterLanguages: true
}, (settings) => {

    // =====================================================================
    // 1. MODULAR CSS INJECTION
    // =====================================================================
    let dynamicCSS = `
        #toast-container, .toast, .toast-success, .toast-error, .toast-info, .toast-message,
        #jGrowl, .jGrowl, .jGrowl-notification, .jGrowl-closer { display: none !important; opacity: 0 !important; visibility: hidden !important; z-index: -9999 !important; }
    `;

    if (settings.hideStandings) {
        dynamicCSS += `
            .second-level-menu-list li a[href*="/standings"], .second-level-menu-list li a[href*="/status"], .second-level-menu-list li a[href*="/hacks"], .second-level-menu-list li a[href*="/room"], a[href*="/customtest"] { display: none !important; }
            a[href*="/standings"], .standings, .notice-solved, a[title*="Participants solved the problem"], span[title*="Participants solved the problem"],
            a[title*="solved"], span[title*="solved"], div[title*="solved"], a[title*="participants"], span[title*="participants"], a[href*="/registrants"], a[href*="/contestants"],
            .contestParticipantCountLinkMargin, .contestParticipantCountLink, img[src*="user-blue"], img[src*="user.png"] { display: none !important; }
        `;
    }

    if (settings.hideTags) { dynamicCSS += `.tag-box, span[title="Difficulty"], a[href*="/problemset/tags"], a.notice { display: none !important; }`; }
    
    if (settings.hideTimeMemory) { 
        dynamicCSS += `
            .problem-statement .header .time-limit, .problem-statement .header .memory-limit { display: none !important; }
            table.problems td div.notice { display: none !important; } 
        `; 
    }
    
    if (settings.hideTutorials) { dynamicCSS += `a[href*="/blog/"], a[href*="/tutorial"], a[href*="/editorial"], .roundbox .titled.caption { display: none !important; }`; }
    
    if (settings.forceFileUpload) { dynamicCSS += `#editor, #sourceCodeTextarea, .source-and-history-div, .toggle-editor-checkbox-div { display: none !important; }`; }
    
    if (settings.disableSubmissionUrl) { dynamicCSS += `a.view-source, a[href*="/submission/"] { pointer-events: none !important; text-decoration: none !important; color: #888 !important; cursor: default !important; }`; }
    
    if (settings.strictVerdicts) {
        dynamicCSS += `
            .time-consumed-cell, .memory-consumed-cell { font-size: 0 !important; color: transparent !important; }
            .time-consumed-cell::before, .memory-consumed-cell::before { content: "-" !important; font-size: 13px !important; color: #888 !important; visibility: visible !important; }
            .status-verdict-cell a { pointer-events: none !important; text-decoration: none !important; cursor: default !important; color: inherit !important; }
        `;
    }

    if (settings.delayVerdicts || settings.strictVerdicts) {
        dynamicCSS += `
            .status-verdict-cell:not(.icpc-processed) { opacity: 0 !important; }
            .status-verdict-cell.icpc-processed { opacity: 1 !important; transition: opacity 0.1s ease-in; }
        `;
    }
    
    if (settings.delayVerdicts) {
        dynamicCSS += `.status-verdict-cell span[data-is-delayed="true"] { color: #888888 !important; font-weight: normal !important; text-shadow: none !important; }`;
    }

    if (dynamicCSS !== "") {
        let style = document.createElement('style');
        style.type = 'text/css';
        style.appendChild(document.createTextNode(dynamicCSS));
        document.documentElement.appendChild(style);
    }

    // =====================================================================
    // 2. JAVASCRIPT LOGIC
    // =====================================================================
    document.addEventListener('DOMContentLoaded', () => {
        const currentUrl = window.location.href.toLowerCase();

        // --- PAGE LOCKOUTS ---
        if (settings.disableSubmissionUrl) {
            if (currentUrl.match(/\/submission\/\d+/)) { window.location.replace('https://codeforces.com/'); return; }
        }
        
        if (settings.blockOthersSubmissions) {
            if (currentUrl.match(/\/submissions\//)) {
                const requestedHandle = window.location.pathname.split('/')[2]?.toLowerCase();
                const headerLink = document.querySelector('.lang-chooser a[href^="/profile/"]');
                const loggedInHandle = headerLink ? headerLink.textContent.trim().toLowerCase() : null;
                if (!loggedInHandle || (requestedHandle && requestedHandle !== loggedInHandle)) window.location.replace('https://codeforces.com/');
            }
        }

        if (settings.hideStandings) {
            if (currentUrl.match(/codeforces\.com\/(contest|gym)\/\d+\/status/) || currentUrl.match(/codeforces\.com\/problemset\/status/)) {
                if (!currentUrl.includes('/my')) { window.location.replace(window.location.href.split('/status')[0] + '/my'); return; }
            }
        }

        // --- DOM SCRUBBING ---
        function scrubDOM() {
            if (settings.disableSubmissionUrl) {
                document.querySelectorAll('a.view-source, a[href*="/submission/"]').forEach(a => {
                    let span = document.createElement('span'); span.textContent = a.textContent; span.style.color = '#888'; span.style.fontWeight = 'bold'; a.replaceWith(span);
                });
            }
            if (settings.hideTutorials) {
                document.querySelectorAll('.roundbox').forEach(box => {
                    const text = box.textContent.toLowerCase();
                    if (text.includes('attachment') || text.includes('editorial') || text.includes('tutorial')) box.style.display = 'none';
                });
            }
            if (settings.hideTags) {
                document.querySelectorAll('.datatable div').forEach(div => {
                    if (div.style.float === 'right' && div.querySelector('a[title="Problem topics"]')) div.style.display = 'none';
                });
            }
            if (settings.hideStandings) {
                document.querySelectorAll('a, span').forEach(el => {
                    if (/x\d+/.test(el.textContent) && (el.querySelector('img') || el.closest('.datatable'))) el.style.display = 'none';
                });
            }
        }
        scrubDOM();

        // --- RESTRICTIONS ---
        if (settings.filterLanguages) {
            const languageSelect = document.querySelector('select[name="programTypeId"]');
            if (languageSelect) {
                Array.from(languageSelect.options).forEach(opt => {
                    let text = opt.text.toLowerCase();
                    let isValid = (text.includes('c++') || text.includes('g++') || text.includes('gcc') || text.includes('java') || (text.includes('python 3') && !text.includes('pypy')) || text.includes('kotlin'));
                    if (!isValid) { opt.style.display = 'none'; opt.disabled = true; }
                });
                if (languageSelect.options[languageSelect.selectedIndex].disabled) {
                    for (let i = 0; i < languageSelect.options.length; i++) { if (!languageSelect.options[i].disabled) { languageSelect.selectedIndex = i; break; } }
                }
            }
        }

        // --- THE DYNAMIC VERDICT ENGINE ---
        if (settings.delayVerdicts || settings.strictVerdicts) {
            if (settings.delayVerdicts) {
                document.addEventListener('click', (e) => {
                    let isSubmit = e.target && (e.target.matches('input[type="submit"]') || e.target.matches('button[type="submit"]') || e.target.closest('form.submit-form'));
                    if (isSubmit) localStorage.setItem('icpc_just_submitted', Date.now().toString());
                });
            }

            window.icpcObserver = null;
            window.statusTableArea = document.getElementById('pageContent') || document.body;

            function processVerdictCell(cell) {
                let row = cell.closest('tr'); if (!row) return;
                let subId = row.getAttribute('data-submission-id'); if (!subId) return;

                if (settings.strictVerdicts) {
                    let link = cell.querySelector('a');
                    if (link) { let deadSpan = document.createElement('span'); deadSpan.textContent = link.textContent; link.replaceWith(deadSpan); }
                }

                let currentId = parseInt(subId);
                let span = cell.querySelector('span') || cell;
                let currentText = span.textContent.trim();
                let textLower = currentText.toLowerCase();

                let delayKey = 'icpc_delay_target_' + currentId;
                let delayTarget = localStorage.getItem(delayKey);
                let isOurInjection = span.getAttribute('data-icpc-text') === currentText;

                if (settings.delayVerdicts && !isOurInjection && !delayTarget) {
                    let justSubmittedTime = parseInt(localStorage.getItem('icpc_just_submitted') || '0');
                    let isRecentSubmit = (Date.now() - justSubmittedTime) < 15000;
                    if (textLower.includes('running') || textLower.includes('queue') || isRecentSubmit) {
                        let randomDelayMs = Math.floor(Math.random() * (300000 - 60000 + 1)) + 60000;
                        delayTarget = (Date.now() + randomDelayMs).toString();
                        localStorage.setItem(delayKey, delayTarget);
                        if (isRecentSubmit) localStorage.removeItem('icpc_just_submitted'); 
                    }
                }

                if (!isOurInjection && currentText !== "") localStorage.setItem('icpc_true_verdict_' + currentId, currentText);

                let trueState = localStorage.getItem('icpc_true_verdict_' + currentId) || currentText || "";
                let textToShow = trueState;

                if (settings.strictVerdicts) {
                    let trueStateLower = trueState.toLowerCase();
                    if (trueStateLower.includes('wrong answer')) textToShow = 'Wrong Answer';
                    else if (trueStateLower.includes('time limit exceeded')) textToShow = 'Time Limit Exceeded';
                    else if (trueStateLower.includes('memory limit exceeded')) textToShow = 'Memory Limit Exceeded';
                    else if (trueStateLower.includes('runtime error')) textToShow = 'Runtime Error';
                    else if (trueStateLower.includes('compilation error')) textToShow = 'Compilation Error';
                    else if (trueStateLower.includes('accepted')) textToShow = 'Accepted';
                    else if (trueStateLower.includes('presentation error')) textToShow = 'Presentation Error';
                    else if (trueStateLower.includes('running') || trueStateLower.includes('queue')) textToShow = 'Testing...';
                }

                let isDelayed = false;
                if (settings.delayVerdicts) {
                    if (delayTarget && Date.now() < parseInt(delayTarget)) { 
                        textToShow = 'Running...'; 
                        isDelayed = true; 
                    } else if (delayTarget && Date.now() >= parseInt(delayTarget)) {
                        localStorage.removeItem(delayKey);
                    }
                }

                if (window.icpcObserver) window.icpcObserver.disconnect(); 
                
                if (span.textContent !== textToShow) { 
                    span.textContent = textToShow; 
                    span.setAttribute('data-icpc-text', textToShow); 
                }
                
                if (settings.delayVerdicts) {
                    if (isDelayed) span.setAttribute('data-is-delayed', 'true'); else span.removeAttribute('data-is-delayed');
                }

                if (window.icpcObserver) window.icpcObserver.observe(window.statusTableArea, { childList: true, subtree: true, characterData: true });
                
                cell.classList.add('icpc-processed');
            }

            document.querySelectorAll('.status-verdict-cell').forEach(processVerdictCell);

            window.icpcObserver = new MutationObserver(mutations => {
                let cellsToProcess = new Set();
                let needScrub = false;
                mutations.forEach(mutation => {
                    if (mutation.type === 'childList') {
                        needScrub = true;
                        if (mutation.target.nodeType === 1) { let p = mutation.target.closest('.status-verdict-cell'); if (p) cellsToProcess.add(p); }
                        mutation.addedNodes.forEach(node => {
                            if (node.nodeType === 1) {
                                let p = node.closest('.status-verdict-cell');
                                if (p) cellsToProcess.add(p); else if (node.classList && node.classList.contains('status-verdict-cell')) cellsToProcess.add(node);
                                else if (node.querySelectorAll) node.querySelectorAll('.status-verdict-cell').forEach(c => cellsToProcess.add(c));
                            }
                        });
                    } else if (mutation.type === 'characterData') { let p = mutation.target.parentElement?.closest('.status-verdict-cell'); if (p) cellsToProcess.add(p); }
                });
                cellsToProcess.forEach(cell => processVerdictCell(cell));
                if (needScrub) scrubDOM();
            });
            window.icpcObserver.observe(window.statusTableArea, { childList: true, subtree: true, characterData: true });

            if (settings.delayVerdicts) {
                setInterval(() => {
                    document.querySelectorAll('.status-verdict-cell').forEach(cell => {
                        let row = cell.closest('tr'); if (!row) return;
                        let delayTarget = localStorage.getItem('icpc_delay_target_' + row.getAttribute('data-submission-id'));
                        if (delayTarget && Date.now() >= parseInt(delayTarget)) processVerdictCell(cell); 
                    });
                }, 1000); 
            }
        } else {
            const simpleObserver = new MutationObserver(() => scrubDOM());
            if (document.getElementById('pageContent')) simpleObserver.observe(document.getElementById('pageContent'), { childList: true, subtree: true });
        }
    });
});