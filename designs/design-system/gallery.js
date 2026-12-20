/* Local component demonstrations only: no API, storage or application actions. */
'use strict';
const notice = document.querySelector('#local-notice');
const explain = text => { notice.textContent = text; };
document.querySelectorAll('[data-notice]').forEach(button => button.addEventListener('click', () => explain(button.dataset.notice)));
document.querySelectorAll('[data-vnd]').forEach(element => {
  const value = element.dataset.vnd;
  if (!/^(0|[1-9]\d*)$/.test(value)) throw new Error('Invalid design money specimen');
  element.textContent = new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND', maximumFractionDigits: 0 }).format(BigInt(value));
});
const quantity = document.querySelector('#sample-quantity');
const decrease = document.querySelector('#decrease');
const increase = document.querySelector('#increase');
function updateQuantity() {
  const number = Number(quantity.value);
  const valid = Number.isInteger(number) && number >= 1 && number <= 5;
  quantity.setAttribute('aria-invalid', String(!valid));
  decrease.disabled = !valid || number === 1;
  increase.disabled = !valid || number === 5;
}
decrease.addEventListener('click', () => { quantity.value = String(Number(quantity.value) - 1); updateQuantity(); });
increase.addEventListener('click', () => { quantity.value = String(Number(quantity.value) + 1); updateQuantity(); });
quantity.addEventListener('input', updateQuantity);
updateQuantity();
document.querySelector('#sample-form').addEventListener('submit', event => {
  event.preventDefault();
  const email = document.querySelector('#sample-email');
  const error = document.querySelector('#email-error');
  const valid = email.value.length > 0 && email.validity.valid;
  email.setAttribute('aria-invalid', String(!valid));
  email.setAttribute('aria-describedby', valid ? 'email-hint' : 'email-hint email-error');
  error.hidden = valid;
  explain(valid ? 'Mẫu trường nhập hợp lệ. Không gửi hoặc lưu email.' : 'Mẫu trường nhập cần sửa; lỗi được liên kết với trường.');
  if (!valid) email.focus();
});
const tabs = [...document.querySelectorAll('[role="tab"]')];
function selectTab(tab, focus = false) {
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute('aria-selected', String(selected));
    item.tabIndex = selected ? 0 : -1;
    document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
  });
  if (focus) tab.focus();
}
tabs.forEach((tab, index) => {
  tab.addEventListener('click', () => selectTab(tab));
  tab.addEventListener('keydown', event => {
    const next = event.key === 'ArrowRight' ? (index + 1) % tabs.length : event.key === 'ArrowLeft' ? (index - 1 + tabs.length) % tabs.length : event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1 : null;
    if (next !== null) { event.preventDefault(); selectTab(tabs[next], true); }
  });
});
document.querySelectorAll('[data-open]').forEach(button => {
  const dialog = document.getElementById(button.dataset.open);
  button.addEventListener('click', () => {
    dialog.dataset.trigger = button.dataset.open;
    dialog.showModal();
    dialog.querySelector('button').focus();
  });
  dialog.addEventListener('close', () => {
    button.focus();
    explain('Đã đóng mẫu thành phần. Không có thay đổi nghiệp vụ.');
  });
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const stops = [...dialog.querySelectorAll('button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),a[href]')].filter(item => item.getClientRects().length);
    const first = stops[0], last = stops[stops.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  });
});
