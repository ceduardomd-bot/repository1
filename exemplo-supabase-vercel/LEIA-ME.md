# Exemplo: lista de tarefas com Supabase + Vercel

Um app bem simples para entender como as duas ferramentas trabalham juntas.

| Parte | Arquivo | Comparação com um restaurante |
|---|---|---|
| **Frontend** (a tela) | `index.html` | O salão: o que o cliente vê |
| **Lógica** | `app.js` | O garçom: leva os pedidos até a cozinha |
| **Endereço do backend** | `config.js` | O telefone da cozinha |
| **Backend** (os dados) | `banco.sql` | A cozinha e a despensa, montadas no **Supabase** |
| **Hospedagem** | (nenhum arquivo) | O ponto comercial, alugado na **Vercel** |

---

## Passo 1: criar o banco no Supabase (5 minutos, grátis)

1. Entre em **supabase.com** e crie uma conta (pode entrar com o GitHub).
2. Clique em **New project**, dê um nome (ex.: `tarefas`), crie uma senha e escolha a região **South America (São Paulo)**.
3. Espere uns 2 minutos até o projeto ficar pronto.
4. No menu da esquerda, abra **SQL Editor → New query**.
5. Copie todo o conteúdo do arquivo `banco.sql`, cole lá e clique em **Run**.
6. Pronto: em **Table Editor** já aparece a tabela `tarefas`, vazia.

## Passo 2: ligar o app ao banco

1. No Supabase, vá em **Project Settings → API**.
2. Copie o **Project URL** e a chave **publishable** (ou **anon public**).
3. Cole os dois no arquivo `config.js`, no lugar de `COLE_AQUI_...`.

> Pode pedir ao Claude: *"coloque esta URL e esta chave no config.js"*.
> A chave publishable pode ficar no site. Só **nunca** use a chave `secret` / `service_role`.

## Passo 3: colocar no ar com a Vercel (5 minutos, grátis)

1. Entre em **vercel.com** e crie uma conta com o seu GitHub.
2. Clique em **Add New → Project** e escolha este repositório.
3. Em **Root Directory**, clique em *Edit* e escolha a pasta `exemplo-supabase-vercel`.
4. Em **Framework Preset**, deixe **Other**. Clique em **Deploy**.
5. Em 1 minuto a Vercel mostra um endereço, algo como `https://tarefas-xyz.vercel.app`.

A partir daí, **toda vez que algo mudar no GitHub, a Vercel atualiza o site sozinha.**

## Como testar se funcionou

- Abra o endereço da Vercel no computador e adicione uma tarefa.
- Abra o mesmo endereço no celular: **a tarefa estará lá também**.
- No Supabase, em **Table Editor → tarefas**, você vê a linha que acabou de criar.

É isso que o Supabase faz: os dados ficam guardados num lugar central, e qualquer aparelho vê a mesma coisa.

## Atenção

Neste exemplo, **qualquer pessoa com o link pode ver e apagar as tarefas**, porque não há login. Isso é de propósito, para ficar simples. O próximo passo natural seria adicionar login (o Supabase também faz isso), para cada pessoa ter a própria lista.
