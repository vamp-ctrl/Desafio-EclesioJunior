// Importa o módulo "readline", que permite receber entrada de dados do usuário pelo terminal
const readline = require("readline");

// Cria uma interface para comunicação entre o usuário (entrada/saída do terminal)
const rl = readline.createInterface({
  input: process.stdin, // Define que a entrada de dados será pelo teclado
  output: process.stdout, // Define que a saída será exibida no terminal
});

// Array que vai armazenar todas as tarefas criadas
let tarefas = [];
// Variável usada para gerar IDs únicos para cada tarefa
let idAtual = 1;

// ======================
// Funções principais
// ======================

// Lista todas as tarefas cadastradas
function listarTarefas() {
  console.log("\n===== Lista de Tarefas ====="); // Título da listagem
  if (tarefas.length === 0) {
    // Se o array estiver vazio
    console.log("Nenhuma tarefa cadastrada."); // Mensagem caso não haja tarefas
  } else {
    // Percorre todas as tarefas do array e exibe os detalhes
    tarefas.forEach((tarefa) => {
      console.log(
        `ID: ${tarefa.id} | Título: ${tarefa.titulo} | Descrição: ${tarefa.descricao} | Status: ${tarefa.status}`
      );
    });
  }
}

// Adiciona uma nova tarefa ao array
function adicionarTarefa(titulo, descricao) {
  let novaTarefa = {
    id: idAtual++, // Gera um ID único e incrementa para a próxima tarefa
    titulo, // Armazena o título digitado
    descricao, // Armazena a descrição digitada
    status: "Pendente", // Toda nova tarefa começa com status "Pendente"
  };
  tarefas.push(novaTarefa); // Adiciona a nova tarefa ao array
  console.log(`\nTarefa "${titulo}" adicionada com sucesso!`);
}

// Remove uma tarefa com base no ID informado
function removerTarefa(id) {
  // Procura o índice da tarefa dentro do array
  let index = tarefas.findIndex((tarefa) => tarefa.id === id);
  if (index !== -1) {
    // Se encontrou o ID
    console.log(`\nTarefa "${tarefas[index].titulo}" removida!`);
    tarefas.splice(index, 1); // Remove a tarefa do array
  } else {
    console.log("\n Tarefa não encontrada!");
  }
}

// Marca uma tarefa como "Concluída"
function concluirTarefa(id) {
  // Procura a tarefa pelo ID
  let tarefa = tarefas.find((tarefa) => tarefa.id === id);
  if (tarefa) {
    // Se a tarefa existe
    tarefa.status = "Concluída"; // Altera o status
    console.log(`\nTarefa "${tarefa.titulo}" concluída!`);
  } else {
    console.log("\nTarefa não encontrada!");
  }
}

// Marca uma tarefa como "Pendente"
function tornarTarefaPendente(id) {
  let tarefa = tarefas.find((tarefa) => tarefa.id === id);
  if (tarefa) {
    tarefa.status = "Pendente"; // Altera o status de volta para "Pendente"
    console.log(`\nTarefa "${tarefa.titulo}" marcada como pendente!`);
  } else {
    console.log("\nTarefa não encontrada!");
  }
}

// ======================
// Função principal: MENU
// ======================

// Exibe o menu de opções para o usuário
function mostrarMenu() {
  console.log(`
=========================
   MENU DE TAREFAS
=========================
1 - Listar tarefas
2 - Adicionar tarefa
3 - Remover tarefa
4 - Concluir tarefa
5 - Tornar tarefa pendente
0 - Sair
    `);

  // Pergunta ao usuário qual opção deseja
  rl.question("Escolha uma opção: ", (opcao) => {
    switch (opcao) {
      case "1": // Listar
        listarTarefas();
        mostrarMenu(); // Volta ao menu
        break;
      case "2": // Adicionar
        rl.question("Digite o título da tarefa: ", (titulo) => {
          rl.question("Digite a descrição da tarefa: ", (descricao) => {
            adicionarTarefa(titulo, descricao);
            mostrarMenu();
          });
        });
        break;
      case "3": // Remover
        listarTarefas(); // Mostra as tarefas antes de pedir ID
        rl.question("Digite o ID da tarefa a remover: ", (id) => {
          removerTarefa(parseInt(id)); // Converte o ID de string para número
          mostrarMenu();
        });
        break;
      case "4": // Concluir
        listarTarefas();
        rl.question("Digite o ID da tarefa a concluir: ", (id) => {
          concluirTarefa(parseInt(id));
          mostrarMenu();
        });
        break;
      case "5": // Tornar pendente
        listarTarefas();
        rl.question("Digite o ID da tarefa a marcar como pendente: ", (id) => {
          tornarTarefaPendente(parseInt(id));
          mostrarMenu();
        });
        break;
      case "0": // Sair do programa
        console.log("\nSaindo... Até mais!");
        rl.close(); // Fecha a interface readline
        break;
      default: // Caso digite algo inválido
        console.log("\nOpção inválida!");
        mostrarMenu(); // Mostra o menu novamente
        break;
    }
  });
}

// ======================
// Início do programa
// ======================

// Chama o menu para começar a interação com o usuário
mostrarMenu();