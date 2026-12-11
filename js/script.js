// Alternância de tema com a mesma preferência salva na versão N1.
const temaBotao = document.getElementById('temaBotao');
const chaveTema = 'techzone-tema';

function aplicarTema(tema) {
  const claro = tema === 'claro';
  document.documentElement.dataset.bsTheme = claro ? 'light' : 'dark';
  temaBotao.setAttribute('aria-pressed', String(claro));
}

try {
  aplicarTema(localStorage.getItem(chaveTema));
} catch {
  aplicarTema('escuro');
}

temaBotao.addEventListener('click', () => {
  const novoTema = document.documentElement.dataset.bsTheme === 'light' ? 'escuro' : 'claro';
  aplicarTema(novoTema);

  try {
    localStorage.setItem(chaveTema, novoTema);
  } catch {
    // A troca continua funcionando na página quando o armazenamento está bloqueado.
  }
});

// Navbar e dropdowns usam os atributos data-bs-* do Bootstrap.
const menu = document.getElementById('menu');
const menuBotao = document.querySelector('[aria-controls="menu"]');

menu.addEventListener('click', (evento) => {
  const link = evento.target.closest('a');
  if (!link || menuBotao.getAttribute('aria-expanded') !== 'true') return;

  // Reposiciona a seção após o cabeçalho voltar à altura normal.
  if (link.pathname === location.pathname && link.hash) {
    const destino = document.getElementById(link.hash.slice(1));
    menu.addEventListener('hidden.bs.collapse', () => destino?.scrollIntoView(), { once: true });
  }

  const fecharMenu = () => bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false }).hide();
  if (menu.classList.contains('collapsing')) {
    menu.addEventListener('shown.bs.collapse', fecharMenu, { once: true });
  } else {
    fecharMenu();
  }
});

// Os tooltips também aparecem ao focar um termo com o teclado.
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((termo) => {
  const tooltip = new bootstrap.Tooltip(termo);
  termo.addEventListener('keydown', (evento) => {
    if (evento.key === 'Escape') tooltip.hide();
  });
});

// Dica dinâmica da página inicial.
const dicaBotao = document.getElementById('dicaBotao');
dicaBotao?.addEventListener('click', () => {
  document.getElementById('dicaExtra').textContent =
    'Dica extra: nunca abra uma fonte de alimentação sem treinamento adequado.';
});

// Recomendação do seletor original de componentes.
const seletor = document.getElementById('seletorComponente');
seletor?.addEventListener('change', () => {
  const dicas = {
    CPU: 'Estude núcleos, threads e arquitetura.',
    RAM: 'Estude capacidade, frequência e latência.',
    GPU: 'Estude VRAM, resolução e renderização.'
  };
  document.getElementById('resultadoComponente').textContent = dicas[seletor.value] || '';
});

function somenteDigitos(valor) {
  return valor.replace(/\D/g, '');
}

// Confere os dois dígitos verificadores e rejeita sequências repetidas.
function cpfValido(valor) {
  const digitos = somenteDigitos(valor);
  if (digitos.length !== 11 || /^(\d)\1{10}$/.test(digitos)) return false;

  for (let posicao = 9; posicao < 11; posicao++) {
    let soma = 0;
    for (let i = 0; i < posicao; i++) {
      soma += Number(digitos[i]) * (posicao + 1 - i);
    }

    const resto = (soma * 10) % 11;
    const verificador = resto === 10 ? 0 : resto;
    if (verificador !== Number(digitos[posicao])) return false;
  }

  return true;
}

const formulario = document.getElementById('contatoForm');

if (formulario) {
  const { nome, email, cpf, telefone, assunto, mensagem } = formulario.elements;
  const status = document.getElementById('statusForm');

  cpf.addEventListener('input', () => {
    cpf.value = somenteDigitos(cpf.value).slice(0, 11)
      .replace(/^(\d{3})(\d)/, '$1.$2')
      .replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3')
      .replace(/\.(\d{3})(\d)/, '.$1-$2');
  });

  telefone.addEventListener('input', () => {
    let valor = somenteDigitos(telefone.value).slice(0, 11);
    if (valor.length > 2) valor = '(' + valor.slice(0, 2) + ') ' + valor.slice(2);
    if (valor.length > 10) valor = valor.slice(0, -4) + '-' + valor.slice(-4);
    telefone.value = valor;
  });

  function limparErro() {
    const campo = formulario.querySelector('.is-invalid');
    if (campo) {
      campo.classList.remove('is-invalid');
      campo.removeAttribute('aria-invalid');
      campo.removeAttribute('aria-describedby');
    }
    status.classList.remove('mensagem-erro');
    status.textContent = '';
  }

  function mostrarErro(campo, texto) {
    campo.classList.add('is-invalid');
    campo.setAttribute('aria-invalid', 'true');
    campo.setAttribute('aria-describedby', 'statusForm');
    status.classList.add('mensagem-erro');
    status.textContent = texto;
    campo.focus();
  }

  formulario.addEventListener('input', (evento) => {
    if (evento.target.classList.contains('is-invalid')) limparErro();
  });

  // Validação demonstrativa da N1. O envio é sempre interceptado.
  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    limparErro();

    if (nome.value.trim().length < 3) {
      mostrarErro(nome, 'Digite um nome com pelo menos 3 caracteres.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) {
      mostrarErro(email, 'Digite um e-mail válido.');
      return;
    }

    if (!cpfValido(cpf.value)) {
      mostrarErro(cpf, 'CPF inválido. Confira os números e os dígitos verificadores.');
      return;
    }

    const tamanhoTelefone = somenteDigitos(telefone.value).length;
    if (tamanhoTelefone !== 10 && tamanhoTelefone !== 11) {
      mostrarErro(telefone, 'Digite um telefone com DDD (10 ou 11 números).');
      return;
    }

    if (!assunto.value || mensagem.value.trim().length < 10) {
      mostrarErro(assunto.value ? mensagem : assunto, 'Selecione um assunto e escreva pelo menos 10 caracteres.');
      return;
    }

    status.textContent = 'Formulário validado com sucesso! Demonstração: os dados não foram enviados.';
  });

  document.getElementById('validarBotao').disabled = false;
}
