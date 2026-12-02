// Council Tax Reduction Guide - Main JS

document.addEventListener('DOMContentLoaded', function () {
  // Mobile menu toggle
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (menuToggle && nav) {
    menuToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
  }

  // Simple Eligibility Checker
  const checkerForm = document.getElementById('eligibility-form');
  const resultBox = document.getElementById('checker-result');

  if (checkerForm && resultBox) {
    checkerForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const ageGroup = document.getElementById('age-group').value;
      const income = document.getElementById('income-level').value;
      const savings = document.getElementById('savings').value;
      const benefits = document.getElementById('benefits').value;

      let message = '';
      let likelyEligible = false;

      // Basic logic based on common 2026/27 patterns
      if (savings === 'over16k' && ageGroup === 'working') {
        message = 'You are unlikely to qualify for Council Tax Reduction if you have more than £16,000 in savings/capital (most working-age schemes). Some councils have a lower limit (around £6,000–£10,000). Check your local council’s rules.';
        likelyEligible = false;
      } else if (savings === 'over16k' && ageGroup === 'pension') {
        message = 'Pension-age applicants with over £16,000 in capital are usually not eligible, unless you receive Pension Credit (Guarantee Credit). Contact your council to confirm.';
        likelyEligible = false;
      } else if (benefits === 'passported') {
        message = 'You are very likely to qualify for a high level of Council Tax Reduction (often 80–100% depending on your council). Many schemes give maximum support to people on Income Support, income-based JSA, income-related ESA, or certain Universal Credit situations.';
        likelyEligible = true;
      } else if (income === 'low' || income === 'none') {
        message = 'You are likely to qualify for Council Tax Reduction. Most councils offer significant support (50–100%) to low-income households. The exact amount depends on your local scheme, household composition, and any non-dependants.';
        likelyEligible = true;
      } else if (income === 'medium') {
        message = 'You may still qualify for a partial reduction. Many councils use income bands and offer 25–75% support even if you have some earnings. It is worth applying — the worst outcome is that you are told you do not qualify.';
        likelyEligible = true;
      } else {
        message = 'You may have a lower chance of qualifying, but rules vary significantly between councils. Some still offer small reductions or have discretionary hardship funds. We strongly recommend checking with your local council or using their online calculator if available.';
        likelyEligible = false;
      }

      resultBox.innerHTML = `
        <h3 style="margin-bottom:0.75rem;color:${likelyEligible ? '#276749' : '#c05621'}">
          ${likelyEligible ? '✓ You may be eligible' : 'Possible limited eligibility'}
        </h3>
        <p>${message}</p>
        <p style="margin-top:1rem;"><strong>Next step:</strong> Find your local council and apply online or by phone. Most applications can be made on your council’s website.</p>
        <a href="how-to-apply.html" class="btn" style="margin-top:1rem;display:inline-block;">How to Apply →</a>
      `;
      resultBox.classList.add('show');
      resultBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  // Postcode lookup simulation (homepage)
  const postcodeForm = document.getElementById('postcode-form');
  if (postcodeForm) {
    postcodeForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const postcode = document.getElementById('postcode-input').value.trim().toUpperCase();
      if (!postcode) return;

      // Simple redirect to eligibility page with note
      // In a real site you would call postcodes.io or MapIt API here
      window.location.href = 'eligibility.html?postcode=' + encodeURIComponent(postcode);
    });
  }
});