/*
 * DapperDen Men's Grooming Studio — Website #35 of the 100 Websites Challenge
 * Built by Abdullah Mahmood.
 *
 * Shared behaviour for all 6 pages (index, services, stylists,
 * booking, about, contact). Every feature is guarded: a page simply
 * skips the features it does not contain, so one file serves the
 * whole site. No backend: bookings show an on-page confirmation only,
 * built with textContent (no innerHTML for user input).
 */
(function () {
  'use strict';

  function $(id) { return document.getElementById(id); }
  function on(el, ev, fn) { if (el) el.addEventListener(ev, fn); }
  function rs(n) { return 'Rs. ' + Number(n).toLocaleString('en-PK'); }

  /* --- Mobile menu ----------------------------------------------------- */
  var menuBtn = $('menuBtn'), navLinks = $('navLinks');
  on(menuBtn, 'click', function () {
    var open = navLinks.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  on(navLinks, 'click', function (e) {
    if (e.target.tagName === 'A') {
      navLinks.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  /* --- Services filter by group (services page) ------------------------ */
  var svcGrid = $('svcGrid'), filterNote = $('filterNote');
  var filterBtns = document.querySelectorAll('.filter-btn');
  if (svcGrid && filterBtns.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        var f = btn.getAttribute('data-filter');
        var shown = 0;
        svcGrid.querySelectorAll('.svc').forEach(function (card) {
          var groups = (card.getAttribute('data-group') || '').split(' ');
          var show = f === 'all' || groups.indexOf(f) > -1;
          card.style.display = show ? '' : 'none';
          if (show) shown++;
        });
        if (filterNote) {
          filterNote.textContent = f === 'all'
            ? 'Showing all 9 services — every price includes a hot-towel finish and styling.'
            : 'Showing ' + shown + ' service' + (shown === 1 ? '' : 's') +
              ' — every price includes a hot-towel finish and styling.';
        }
      });
    });
  }

  /* --- Booking form + live cost estimate + reference + WhatsApp -------- */
  // Services: key -> [label, price, minutes]
  var SERVICES = {
    haircut: ['Signature Haircut', 1500, 45],
    colour: ['Hair Colour', 3500, 90],
    keratin: ['Keratin Treatment', 8000, 120],
    trim: ['Beard Trim', 800, 20],
    shape: ['Beard Shape & Style', 1200, 30],
    shave: ['Hot-Towel Shave', 1800, 40],
    cleanup: ['Skin Cleanup', 2500, 45],
    facial: ['Signature Facial', 4000, 60],
    massage: ['Head Massage', 1500, 30]
  };
  var STYLISTS = {
    any: ['Any available stylist', 0],
    usman: ['Usman Raza — Master Barber', 500],
    bilal: ['Bilal Ahmed — Beard Specialist', 300],
    daniyal: ['Daniyal Khan — Skin & Facial Expert', 300]
  };
  var ADDONS = {
    wash: ['Hair Wash', 300],
    styling: ['Styling Finish', 500],
    brows: ['Eyebrow Threading', 300]
  };

  var svcPick = $('svcPick'), styPick = $('styPick'), addonPick = $('addonPick');
  var custName = $('custName'), custPhone = $('custPhone');
  var bookDate = $('bookDate'), bookTime = $('bookTime');
  var sumSvc = $('sumSvc'), sumSty = $('sumSty'), sumAddons = $('sumAddons'),
      sumTime = $('sumTime'), sumTotal = $('sumTotal');
  if (svcPick && styPick && addonPick) {
    var svc = 'haircut', sty = 'any';
    var addons = { wash: false, styling: false, brows: false };
    var today = new Date();
    if (bookDate) bookDate.min = today.toISOString().split('T')[0];
    function fmtDate(v) {
      if (!v) return 'Select a date';
      var d = new Date(v + 'T00:00:00');
      return d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
    }
    function calc() {
      var s = SERVICES[svc], st = STYLISTS[sty];
      var addonFee = 0, names = [];
      Object.keys(addons).forEach(function (k) {
        if (addons[k]) { addonFee += ADDONS[k][1]; names.push(ADDONS[k][0]); }
      });
      return { svc: s, sty: st, addonFee: addonFee, names: names,
        total: s[1] + st[1] + addonFee };
    }
    function update() {
      var c = calc();
      if (sumSvc) sumSvc.textContent = c.svc[0] + ' · ' + rs(c.svc[1]);
      if (sumSty) sumSty.textContent = c.sty[0] + (c.sty[1] ? ' · +' + rs(c.sty[1]) : ' · No extra charge');
      if (sumAddons) sumAddons.textContent = c.names.length
        ? c.names.join(', ') + ' · ' + rs(c.addonFee)
        : 'None';
      if (sumTime) sumTime.textContent = c.svc[2] + ' minutes · ' +
        fmtDate(bookDate ? bookDate.value : '') +
        (bookTime && bookTime.value ? ' · ' + bookTime.value : '');
      if (sumTotal) sumTotal.textContent = rs(c.total);
    }
    svcPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      svcPick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      svc = e.target.getAttribute('data-svc');
      update();
    });
    styPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      styPick.querySelectorAll('button').forEach(function (b) { b.classList.remove('active'); });
      e.target.classList.add('active');
      sty = e.target.getAttribute('data-sty');
      update();
    });
    addonPick.addEventListener('click', function (e) {
      if (e.target.tagName !== 'BUTTON') return;
      var key = e.target.getAttribute('data-addon');
      addons[key] = !addons[key];
      e.target.classList.toggle('active', addons[key]);
      update();
    });
    on(bookDate, 'change', update);
    on(bookTime, 'change', update);
    update();

    // Confirmation messages are built with DOM nodes + textContent only,
    // so anything the visitor types is shown as plain text and can never
    // inject markup into the page.
    function msgEl(tag, text) { var n = document.createElement(tag); if (text != null) n.textContent = text; return n; }
    function msgText(text) { return document.createTextNode(text); }

    var bookForm = $('bookForm');
    if (bookForm) bookForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var box = $('successBox');
      box.textContent = '';
      var waWrap = $('waWrap'), waLink = $('waLink');
      if (waWrap) waWrap.hidden = true;
      if (!custName.value.trim() || !custPhone.value.trim() || !bookDate.value || !bookTime.value) {
        box.className = 'success show'; box.style.borderColor = '#d97706'; box.style.background = 'var(--amber-soft)';
        box.appendChild(msgEl('b', '⚠️ Almost there!'));
        box.appendChild(document.createElement('br'));
        box.appendChild(msgText('Please fill in your name, mobile number, and pick a date and time, then submit again.'));
        box.scrollIntoView({ behavior: 'smooth', block: 'center' }); return;
      }
      // Booking reference, e.g. DD-7K2Q9A — generated in the browser only.
      var chars = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789', ref = 'DD-';
      for (var i = 0; i < 6; i++) ref += chars[Math.floor(Math.random() * chars.length)];
      var c = calc();
      box.className = 'success show'; box.style.borderColor = '#22a06b'; box.style.background = '';
      box.appendChild(msgEl('b', '✅ Booking confirmed!'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('Thank you, ' + custName.value.trim() + '! Your '));
      box.appendChild(msgEl('b', c.svc[0]));
      box.appendChild(msgText(' with '));
      box.appendChild(msgEl('b', c.sty[0]));
      box.appendChild(msgText(' is booked for '));
      box.appendChild(msgEl('b', fmtDate(bookDate.value) + ' at ' + bookTime.value));
      box.appendChild(msgText(' (' + c.svc[2] + ' minutes). Total: '));
      box.appendChild(msgEl('b', rs(c.total)));
      box.appendChild(msgText('. Your booking reference is '));
      box.appendChild(msgEl('b', ref));
      box.appendChild(msgText('.'));
      box.appendChild(document.createElement('br'));
      box.appendChild(msgText('We will call '));
      box.appendChild(msgEl('b', custPhone.value.trim()));
      box.appendChild(msgText(' shortly to confirm. Please arrive 5 minutes early.'));
      // WhatsApp confirmation: opens a pre-filled message to the studio.
      if (waWrap && waLink) {
        var msg = 'Hello DapperDen! I would like to confirm booking ' + ref + ': ' +
          c.svc[0] + ' with ' + c.sty[0] + ' on ' + fmtDate(bookDate.value) + ' at ' + bookTime.value +
          '. Total: ' + rs(c.total) + '. My name is ' + custName.value.trim() + '.';
        waLink.href = 'https://wa.me/923001234567?text=' + encodeURIComponent(msg);
        waWrap.hidden = false;
      }
      box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });
  }

  /* --- Contact form (contact page): on-page confirmation only ---------- */
  var contactForm = $('contactForm'), contactResult = $('contactResult');
  if (contactForm && contactResult) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      contactResult.textContent = '';
      var name = $('cName').value.trim(), ph = $('cPhone').value.trim(), msg = $('cMsg').value.trim();
      if (!name || !ph || !msg) {
        contactResult.className = 'success show'; contactResult.style.borderColor = '#d97706';
        contactResult.textContent = 'Please fill in your name, mobile number and message.';
        return;
      }
      contactResult.className = 'success show'; contactResult.style.borderColor = '#22a06b';
      var b = document.createElement('b'); b.textContent = '✅ Inquiry received — thank you, ' + name + '! ';
      contactResult.appendChild(b);
      contactResult.appendChild(document.createTextNode('The studio will reply to ' + ph + ' during opening hours. To talk now, call 0300 123 4567.'));
    });
  }

  /* --- FAQ accordion (about page) -------------------------------------- */
  document.querySelectorAll('.faq-item button').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.parentElement, wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) {
        i.classList.remove('open');
        i.querySelector('button').setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) { item.classList.add('open'); btn.setAttribute('aria-expanded', 'true'); }
    });
  });

  /* --- Highlight today's hours (contact page) --------------------------- */
  var day = new Date().getDay();
  document.querySelectorAll('#hoursTable tr[data-day]').forEach(function (tr) {
    if (Number(tr.getAttribute('data-day')) === day) {
      tr.classList.add('today');
      tr.cells[0].innerHTML += ' · <small>Today</small>'; // static label only, no user input
    }
  });

  /* --- Hero status: "Open Now" only during the studio's own ----------- */
  /* opening hours (see the hours table); otherwise closed. Times are   */
  /* minutes after midnight: Mon–Thu & Sat 11:00=660 to 22:00=1320,     */
  /* Fri 11:00=660 to 13:00=780 and 15:00=900 to 22:00=1320,            */
  /* Sun 12:00=720 to 20:00=1200.                                       */
  function openAt(d) {
    var mins = d.getHours() * 60 + d.getMinutes(), dow = d.getDay();
    function within(a, b) { return mins >= a && mins < b; }
    if (dow === 0) return within(720, 1200);                  // Sunday 12:00 PM – 8:00 PM
    if (dow === 5) return within(660, 780) || within(900, 1320); // Friday, Jummah break 1–3 PM
    return within(660, 1320);                                 // Mon–Thu & Sat 11:00 AM – 10:00 PM
  }
  var statusTitle = $('statusTitle'), statusDot = $('statusDot');
  if (statusTitle && statusDot) {
    function updateStatus() {
      var open = openAt(new Date());
      statusTitle.textContent = open ? 'Open Now' : 'Closed — Opens 11:00 AM';
      statusDot.classList.toggle('closed', !open);
    }
    updateStatus();
    setInterval(updateStatus, 60000);
  }
})();
