import { Injectable, signal } from '@angular/core';
import { A11yIssue, A11yReport } from '../models/models';

@Injectable({
  providedIn: 'root'
})
export class AccessibilityService {
  auditHtml(htmlString: string): A11yReport {
    const issues: A11yIssue[] = [];
    let passed = 0;
    let totalChecks = 0;

    // Check 1: Image alt attributes
    totalChecks++;
    const imgTags = htmlString.match(/<img[^>]*>/gi) || [];
    let imgPassed = true;
    imgTags.forEach((img, idx) => {
      if (!img.includes('alt=') || /alt=["']\s*["']/i.test(img)) {
        imgPassed = false;
        issues.push({
          id: `img-alt-${idx}`,
          level: 'error',
          title: 'Image missing descriptive alt attribute',
          rule: 'WCAG 1.1.1 (Non-text Content)',
          description: `An <img> element does not have an informative alt attribute. Screen readers will read the full URL instead.`,
          fix: `Add a concise descriptive alt attribute, e.g. alt="Company logo" or alt="" if purely decorative.`,
          selector: img.length > 50 ? img.substring(0, 50) + '...' : img
        });
      }
    });
    if (imgPassed) passed++;

    // Check 2: Form input labels
    totalChecks++;
    const inputTags = htmlString.match(/<input[^>]*>/gi) || [];
    let inputPassed = true;
    inputTags.forEach((input, idx) => {
      const isHiddenOrSubmit = /type=["'](hidden|submit|button|reset)["']/i.test(input);
      if (!isHiddenOrSubmit) {
        const hasAriaLabel = /aria-label=["'][^"']+["']/i.test(input) || /aria-labelledby=["'][^"']+["']/i.test(input);
        const hasId = /id=["']([^"']+)["']/i.test(input);
        const hasMatchingLabel = hasId && htmlString.includes(`for="${RegExp.$1}"`);

        if (!hasAriaLabel && !hasMatchingLabel) {
          inputPassed = false;
          issues.push({
            id: `input-label-${idx}`,
            level: 'error',
            title: 'Input field missing accessible label',
            rule: 'WCAG 4.1.2 (Name, Role, Value)',
            description: `Form <input> must have an associated <label for="..."> or an aria-label attribute. Placeholder alone is insufficient.`,
            fix: `Add aria-label="Descriptive name" or pair with <label for="field-id">Label text</label>.`,
            selector: input.length > 50 ? input.substring(0, 50) + '...' : input
          });
        }
      }
    });
    if (inputPassed) passed++;

    // Check 3: Buttons with empty accessible text
    totalChecks++;
    const buttonMatches = htmlString.match(/<button[^>]*>([\s\S]*?)<\/button>/gi) || [];
    let buttonPassed = true;
    buttonMatches.forEach((btn, idx) => {
      const hasAriaLabel = /aria-label=["'][^"']+["']/i.test(btn);
      // Strip html tags inside button to see if there's text
      const innerText = btn.replace(/<[^>]*>/g, '').trim();
      if (!hasAriaLabel && innerText.length === 0) {
        buttonPassed = false;
        issues.push({
          id: `btn-empty-${idx}`,
          level: 'error',
          title: 'Button has no accessible text name',
          rule: 'WCAG 2.4.4 / 4.1.2',
          description: `This button contains only icons or empty tags without text or aria-label, leaving screen reader users unaware of its action.`,
          fix: `Add aria-label="Action description" (e.g. aria-label="Close modal") or an <span class="sr-only">Close</span> element.`,
          selector: btn.length > 60 ? btn.substring(0, 60) + '...' : btn
        });
      }
    });
    if (buttonPassed) passed++;

    // Check 4: Links with empty href or just '#'
    totalChecks++;
    const linkMatches = htmlString.match(/<a[^>]*>/gi) || [];
    let linkPassed = true;
    linkMatches.forEach((link, idx) => {
      if (/href=["'](#|javascript:void\(0\)|)["']/i.test(link)) {
        linkPassed = false;
        issues.push({
          id: `link-href-${idx}`,
          level: 'warning',
          title: 'Anchor link has empty or dummy href="#"',
          rule: 'WCAG 2.1.1 (Keyboard)',
          description: `Anchor <a> tags without real URLs behave like buttons. If triggering an in-page action, use <button> instead.`,
          fix: `Replace <a href="#"> with <button type="button"> or provide a valid routing link like routerLink="/path".`,
          selector: link.length > 50 ? link.substring(0, 50) + '...' : link
        });
      }
    });
    if (linkPassed) passed++;

    // Check 5: Positive tabindex anti-pattern
    totalChecks++;
    const positiveTabindex = htmlString.match(/tabindex=["'][1-9][0-9]*["']/i);
    if (positiveTabindex) {
      issues.push({
        id: 'tabindex-positive',
        level: 'warning',
        title: 'Positive tabindex disrupts natural focus order',
        rule: 'WCAG 2.4.3 (Focus Order)',
        description: `Using tabindex > 0 overrides the natural DOM tab order and creates disorienting navigation for keyboard users.`,
        fix: `Remove the positive tabindex and use natural DOM positioning or tabindex="0" / "-1".`
      });
    } else {
      passed++;
    }

    // Check 6: Color contrast warning heuristic
    totalChecks++;
    if (/text-slate-500.*bg-slate-900/i.test(htmlString) || /text-gray-400.*bg-white/i.test(htmlString)) {
      issues.push({
        id: 'contrast-hint',
        level: 'info',
        title: 'Check text color contrast ratio',
        rule: 'WCAG 1.4.3 (Contrast Minimum)',
        description: `Some text styling may have contrast below the 4.5:1 ratio requirement for normal body text.`,
        fix: `Use higher contrast classes like text-slate-200 or text-slate-100 on dark backgrounds.`
      });
    } else {
      passed++;
    }

    const calculatedScore = Math.max(20, Math.round((passed / Math.max(1, totalChecks)) * 100));

    return {
      score: issues.length === 0 ? 100 : calculatedScore,
      totalChecks,
      passedChecks: passed,
      issues
    };
  }
}
