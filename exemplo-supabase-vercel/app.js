// ============================================================
//  LÓGICA DO APP
//  Liga a tela (frontend) ao banco de dados (backend/Supabase).
// ============================================================

import { SUPABASE_URL, SUPABASE_CHAVE } from './config.js';

const configurado =
  SUPABASE_URL.startsWith('https://') && !SUPABASE_CHAVE.startsWith('COLE_AQUI');

// ------------------------------------------------------------
//  1. O "GARÇOM": leva os pedidos da tela até a cozinha
//     Cada função abaixo faz UMA coisa no banco.
// ------------------------------------------------------------
let banco;

if (configurado) {
  // Carrega a biblioteca oficial do Supabase e conecta no seu projeto
  const { createClient } = await import(
    'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/+esm'
  );
  const supabase = createClient(SUPABASE_URL, SUPABASE_CHAVE);

  banco = {
    // Busca todas as tarefas, da mais antiga para a mais nova
    async listar() {
      const { data, error } = await supabase
        .from('tarefas')
        .select('*')
        .order('criada_em', { ascending: true });
      if (error) throw error;
      return data;
    },
    // Guarda uma tarefa nova
    async adicionar(texto) {
      const { error } = await supabase.from('tarefas').insert({ texto });
      if (error) throw error;
    },
    // Marca ou desmarca como feita
    async marcar(id, feita) {
      const { error } = await supabase.from('tarefas').update({ feita }).eq('id', id);
      if (error) throw error;
    },
    // Apaga uma tarefa
    async apagar(id) {
      const { error } = await supabase.from('tarefas').delete().eq('id', id);
      if (error) throw error;
    },
  };
} else {
  // MODO DEMONSTRAÇÃO: sem Supabase, guarda só neste navegador.
  // Serve para você ver o app funcionando antes de configurar.
  const CHAVE = 'tarefas-demo';
  let memoria = [];
  try { memoria = JSON.parse(localStorage.getItem(CHAVE)) || []; } catch { /* ignora */ }
  const salvar = () => {
    try { localStorage.setItem(CHAVE, JSON.stringify(memoria)); } catch { /* ignora */ }
  };

  banco = {
    async listar() { return memoria; },
    async adicionar(texto) {
      memoria.push({ id: Date.now(), texto, feita: false });
      salvar();
    },
    async marcar(id, feita) {
      const t = memoria.find((x) => x.id === id);
      if (t) t.feita = feita;
      salvar();
    },
    async apagar(id) {
      memoria = memoria.filter((x) => x.id !== id);
      salvar();
    },
  };

  mostrarAviso(
    'Modo demonstração: as tarefas ficam só neste navegador. ' +
    'Preencha o config.js com os dados do Supabase para salvar de verdade.'
  );
}

// ------------------------------------------------------------
//  2. A TELA: desenha a lista e reage aos cliques
// ------------------------------------------------------------
const formulario = document.getElementById('formulario');
const campo = document.getElementById('campo');
const lista = document.getElementById('lista');
const vazio = document.getElementById('vazio');

async function atualizarTela() {
  try {
    const tarefas = await banco.listar();
    lista.innerHTML = '';
    vazio.hidden = tarefas.length > 0;

    for (const tarefa of tarefas) {
      const item = document.createElement('li');
      if (tarefa.feita) item.classList.add('feita');

      const caixa = document.createElement('input');
      caixa.type = 'checkbox';
      caixa.checked = tarefa.feita;
      caixa.setAttribute('aria-label', 'Marcar como feita');
      caixa.addEventListener('change', () => executar(() => banco.marcar(tarefa.id, caixa.checked)));

      const texto = document.createElement('span');
      texto.textContent = tarefa.texto;

      const lixeira = document.createElement('button');
      lixeira.type = 'button';
      lixeira.textContent = '✕';
      lixeira.title = 'Apagar';
      lixeira.addEventListener('click', () => executar(() => banco.apagar(tarefa.id)));

      item.append(caixa, texto, lixeira);
      lista.append(item);
    }
  } catch (erro) {
    mostrarAviso('Não consegui buscar as tarefas: ' + erro.message, true);
  }
}

// Faz uma ação no banco e depois redesenha a tela
async function executar(acao) {
  try {
    await acao();
  } catch (erro) {
    mostrarAviso('Algo deu errado: ' + erro.message, true);
  }
  await atualizarTela();
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const texto = campo.value.trim();
  if (!texto) return;
  campo.value = '';
  executar(() => banco.adicionar(texto));
});

function mostrarAviso(mensagem, ehErro = false) {
  const aviso = document.getElementById('aviso');
  aviso.textContent = mensagem;
  aviso.classList.toggle('erro', ehErro);
  aviso.hidden = false;
}

atualizarTela();
