/**
 * Contact Modal — EmailJS integration
 * Handles modal open/close and form submission via EmailJS
 */
(function () {
  var EMAILJS_PUBLIC_KEY  = 'Vb2t29hnsxa41flqi';
  var EMAILJS_SERVICE_ID  = 'service_22skckm';
  var EMAILJS_TEMPLATE_ID = 'template_zjur0bb';

  // Initialize EmailJS
  emailjs.init(EMAILJS_PUBLIC_KEY);

  var modal        = document.getElementById('contact-modal');
  var form         = document.getElementById('contact-form');
  var serviceError = document.getElementById('service-error');

  if (!modal || !form) return;

  // ── Open modal ──────────────────────────────────────────
  document.querySelectorAll('[data-open-modal="contact-modal"]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });

  // ── Close modal ─────────────────────────────────────────
  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
  });

  // ── Form submission ──────────────────────────────────────
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Validate — at least one service must be selected
    var checkedServices = Array.from(
      form.querySelectorAll('input[name="service"]:checked')
    ).map(function (cb) { return cb.value; });

    if (checkedServices.length === 0) {
      serviceError.textContent = 'Please select at least one service.';
      return;
    }
    serviceError.textContent = '';

    var name    = document.getElementById('contact-name').value.trim();
    var email   = document.getElementById('contact-email').value.trim();
    var message = document.getElementById('contact-message').value.trim();

    var submitBtn = form.querySelector('.modal__submit');
    submitBtn.disabled    = true;
    submitBtn.textContent = 'Sending…';

    var templateParams = {
      from_name : name,
      reply_to  : email,
      services  : checkedServices.join(', '),
      message   : message
    };

    emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams)
      .then(function () {
        // Success state
        submitBtn.textContent    = 'Sent! ✓';
        submitBtn.style.background = 'linear-gradient(135deg,#16a34a,#22c55e)';
        form.reset();

        setTimeout(function () {
          closeModal();
          // Reset button after modal closes
          setTimeout(function () {
            submitBtn.disabled         = false;
            submitBtn.textContent      = 'Send email';
            submitBtn.style.background = '';
          }, 400);
        }, 2200);
      })
      .catch(function (err) {
        console.error('EmailJS error:', err);
        submitBtn.disabled         = false;
        submitBtn.textContent      = 'Failed — try again';
        submitBtn.style.background = 'linear-gradient(135deg,#dc2626,#ef4444)';

        setTimeout(function () {
          submitBtn.textContent      = 'Send email';
          submitBtn.style.background = '';
        }, 3000);
      });
  });

})();