// PetGestHotel (Yii2): the landing page, signing in, then the client area: the day at the hotel,
// a stay with its diary, a pet's record and a new booking.
// Needs a local test account: PGH_USER and PGH_PASS. PGH_MASK can swap names in the pages, as JSON
// pairs, e.g. '[["Real Name","Ana Silva"]]', so no real names end up in the video.
const base = 'http://localhost/PetGestHotel/petgesthotel/frontend/web/';
const css = '#yii-debug-toolbar{display:none!important}';
const user = process.env.PGH_USER, pass = process.env.PGH_PASS;
if (!user || !pass) throw new Error('Set PGH_USER and PGH_PASS to a local test account.');
const mask = JSON.parse(process.env.PGH_MASK || '[]');
const swap = { eval: `(() => {
  const reps = ${JSON.stringify(mask)};
  const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let n; while ((n = w.nextNode())) { let t = n.nodeValue; for (const [a, z] of reps) t = t.split(a).join(z); if (t !== n.nodeValue) n.nodeValue = t; }
})()` };

const signIn = { eval: `(() => {
  document.querySelector('#loginform-username').value = ${JSON.stringify(user)};
  document.querySelector('#loginform-password').value = ${JSON.stringify(pass)};
  document.querySelector('#login-form').submit();
})()` };

export default {
  name: 'petgesthotel-scroll',
  clips: [
    { url: base, css, record: [{ wait: 1300 }, { sections: { maxStops: 2 } }, { wait: 200 }, { top: 1100 }, { wait: 300 }] },
    { url: base + 'site/login', css, record: [
      { wait: 700 },
      { type: { selector: '#loginform-username', text: user, delay: 40 } },
      { type: { selector: '#loginform-password', text: pass, delay: 30 }, speed: 2 },
      { wait: 500 },
    ] },
    // Signs in for real off camera (the clip above only shows the typing), then films the client area.
    { url: base + 'site/login', css, setup: [signIn, { wait: 2500 }, swap], record: [{ wait: 1500 }, { sections: { selector: 'section, .pg-home__heading', maxStops: 3, hold: 1100 } }, { top: 1300 }, { wait: 300 }] },
    { url: base + 'booking/view?id=40', css, setup: [swap], record: [{ wait: 1300 }, { to: 560, ms: 1400 }, { wait: 1800 }] },
    { url: base + 'pet/view?id=16', css, setup: [swap], record: [{ wait: 1300 }, { to: 520, ms: 1300 }, { wait: 1500 }] },
    { url: base + 'booking/create', css, setup: [swap], record: [{ wait: 2400 }] },
  ],
};
