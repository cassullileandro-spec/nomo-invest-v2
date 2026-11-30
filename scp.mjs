// Only validates an intended contribution; no SCP financial model is available.
export function validateContribution(raw) {
  const value = typeof raw === 'string' ? raw.trim() : '';
  if (!/^(?:\d+|\d{1,3}(?:\.\d{3})+)(?:,\d{1,2})?$/.test(value)) {
    return { valid: false, message: 'Informe um valor em reais, como 10.000,00, com até duas casas decimais.' };
  }
  const [whole, decimals = ''] = value.replaceAll('.', '').split(',');
  const cents = Number(whole) * 100 + Number(decimals.padEnd(2, '0'));
  if (!Number.isSafeInteger(cents)) {
    return { valid: false, message: 'Valor fora do limite de leitura. Confira o aporte informado.' };
  }
  if (cents < 1000000) {
    return { valid: false, message: 'O aporte mínimo para a SCP é de R$ 10.000,00.' };
  }
  return { valid: true, cents };
}

if (typeof document !== 'undefined') {
  const form = document.querySelector('#scp-form');
  const amount = document.querySelector('#scp-amount');
  const feedback = document.querySelector('#scp-feedback');
  const money = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  form.addEventListener('submit', event => {
    event.preventDefault();
    const result = validateContribution(amount.value);
    amount.setAttribute('aria-invalid', String(!result.valid));
    feedback.textContent = result.valid
      ? `${money.format(result.cents / 100)} atende ao mínimo de entrada. A simulação de resultados continua indisponível; as condições precisam ser confirmadas com a No.Mo.`
      : result.message;
    if (!result.valid) amount.focus();
  });
  amount.addEventListener('input', () => {
    amount.removeAttribute('aria-invalid');
    feedback.textContent = 'Informe seu aporte e selecione Conferir aporte.';
  });
}
