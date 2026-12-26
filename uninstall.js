'use strict';

// uninstall.html: send the one-question answer.  Chrome opens the page with
// ?v=<extension version>; nothing else about the person is known or sent.
(() => {
  const ENDPOINT = 'https://sheetcuts-billing.vercel.app/api/uninstall-feedback';
  const form = document.getElementById('feedback');
  const status = document.getElementById('status');
  const send = form.querySelector('button');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const data = new FormData(form);
    send.disabled = true;
    status.textContent = 'Sending…';
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          reason: data.get('reason'),
          note: data.get('note'),
          website: data.get('website'),
          version: new URLSearchParams(location.search).get('v') || '',
        }),
      });
      if (!r.ok) throw new Error(String(r.status));
      form.replaceChildren(status);
      status.textContent = 'Thank you. Every answer gets read.';
    } catch (_) {
      send.disabled = false;
      status.textContent = 'That didn’t send. You can try again, or email sheetcuts@gmail.com.';
    }
  });
})();
