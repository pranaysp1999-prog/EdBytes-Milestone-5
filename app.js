document.getElementById('operations').onclick = e => {
  const op = e.target.dataset.op;
  if (!op) return;
  const aStr = document.getElementById('a').value;
  const bStr = document.getElementById('b').value;
  let out = document.getElementById('out') || document.getElementById('result');
  if (!out) {
    out = document.createElement('p');
    out.id = 'out';
    document.body.appendChild(out);
  }
  if (aStr.trim() === '' || bStr.trim() === '') {
    out.textContent = 'Please enter both numbers';
    return;
  }
  const a = Number(aStr);
  const b = Number(bStr);
  if (!isFinite(a) || !isFinite(b)) {
    out.textContent = 'Please enter valid numbers';
    return;
  }
  let result;
  switch (op) {
    case '+': result = a + b; break;
    case '-': result = a - b; break;
    case '*': result = a * b; break;
    case '/':
      if (b === 0) {
        out.textContent = 'Cannot divide by zero';
        return;
      }
      result = a / b; break;
    default: return;
  }
  out.textContent = 'Result: ' + result;
};