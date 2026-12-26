var invoiceId = new URLSearchParams(location.search).get('id');
var invoiceHtml = /^\d+$/.test(invoiceId || '') && window.shopLedgerDemo.invoice(invoiceId);
if (invoiceHtml) {
  document.open();
  document.write(invoiceHtml);
  document.close();
} else {
  document.getElementById('invoice-message').textContent = 'Demo invoice not found in this browser.';
}
