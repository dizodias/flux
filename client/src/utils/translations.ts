export const translations = {

  // PORTUGUÊS DO BRASIL - pt-BR
  pt: {
    greeting: { m: 'Bom dia', a: 'Boa tarde', n: 'Boa noite' },
    header: { newTransaction: 'Nova Transação' },
    summary: { income: 'Entradas', expense: 'Saídas', total: 'Saldo Total' },
    list: { title: 'Últimas Transações', empty: 'Nenhuma movimentação ainda', records: 'registros' },
    charts: {
      expensesTitle: 'Despesas por Categoria',
      incomesTitle: 'Entradas por Categoria',
      empty: 'Adicione registros para ver o gráfico',
      value: 'Valor'
    },
    categories: {
      'Alimentação': 'Alimentação', 'Moradia': 'Moradia', 'Transporte': 'Transporte',
      'Saúde': 'Saúde', 'Educação': 'Educação', 'Lazer': 'Lazer',
      'Salário': 'Salário', 'Investimentos': 'Investimentos', 'Freelance': 'Freelance', 'Outros': 'Outros'
    },
    modal: {
      newTitle: 'Nova Transação', editTitle: 'Editar Transação', desc: 'Descrição', descPlace: 'Ex: Salário, Aluguel...',
      amount: 'Valor (R$)', cat: 'Categoria', catPlace: 'Selecione ou crie uma', date: 'Data',
      save: 'Adicionar Transação', saveEdit: 'Salvar Alterações', income: 'Entrada', expense: 'Saída',
      isRecurring: 'É uma transação recorrente?', interval: 'Periodicidade',
      daily: 'Diária', weekly: 'Semanal', biweekly: 'Quinzenal', monthly: 'Mensal', yearly: 'Anual',
      costType: 'Tipo de Custo', fixed: 'Custo Fixo', variable: 'Custo Variável',
      newCategory: '+ Criar nova categoria', newCategoryPlace: 'Nome da nova categoria...'
    },
    settings: {
      title: 'Configurações', profile: 'Perfil', prefs: 'Preferências', language: 'Idioma', theme: 'Tema',
      name: 'Nome', pass: 'Nova Senha (opcional)', saveBtn: 'Salvar Alterações', logout: 'Sair da Conta',
      showExpenses: 'Gráfico de Despesas', showIncomes: 'Gráfico de Entradas', showPercents: 'Porcentagens no Gráfico',
      currency: 'Moeda Principal'
    },
    vaults: {
      title: 'Meus Cofres',
      newVault: 'Novo Cofre',
      addMoney: 'Depositar',
      target: 'Meta',
      empty: 'Nenhum cofre criado. Comece a poupar!',
      newVaultTitle: 'Criar Novo Cofre',
      vaultName: 'Nome da Meta (ex: Viagem)',
      targetAmount: 'Valor da Meta',
      color: 'Cor do Cofre',
      addMoneyTitle: 'Depositar no Cofre',
      amountToAdd: 'Valor a depositar',
      save: 'Guardar',
      deleteTip: 'Apagar cofre',
      completed: 'concluído'
    },
    landing: {
      badge: 'V 1.0 Disponível',
      title1: 'O futuro do seu',
      title2: 'controle financeiro',
      sub: 'Abandone as folhas de cálculo ou planilhas complexas. O FluxFinance usa inteligência e design premium para transformar a maneira como lida com o seu dinheiro.',
      start: 'Começar Gratuitamente',
      login: 'Entrar',
      feat1Title: 'Previsão Inteligente',
      feat1Desc: 'Veja o futuro do seu saldo com o nosso motor de recorrência e agendamento avançado.',
      feat2Title: 'Cofres de Metas',
      feat2Desc: 'Crie cofres personalizados, defina cores e acompanhe o progresso dos seus sonhos.',
      feat3Title: 'Interface Imersiva',
      feat3Desc: 'Modo Dark/Light, suporte a múltiplas moedas e um design feito para a sua produtividade.',
      credits: 'Criado por'
    }
  },

  // ENGLISH - en-US
  en: {
    greeting: { m: 'Good morning', a: 'Good afternoon', n: 'Good evening' },
    header: { newTransaction: 'New Transaction' },
    summary: { income: 'Income', expense: 'Expenses', total: 'Net Balance' },
    list: { title: 'Recent Transactions', empty: 'No transactions yet', records: 'records' },
    charts: {
      expensesTitle: 'Expenses by Category',
      incomesTitle: 'Income by Category',
      empty: 'Add records to see the chart',
      value: 'Value'
    },
    categories: {
      'Alimentação': 'Food', 'Moradia': 'Housing', 'Transporte': 'Transport',
      'Saúde': 'Health', 'Educação': 'Education', 'Lazer': 'Leisure',
      'Salário': 'Salary', 'Investimentos': 'Investments', 'Freelance': 'Freelance', 'Outros': 'Others'
    },
    modal: {
      newTitle: 'New Transaction', editTitle: 'Edit Transaction', desc: 'Description', descPlace: 'Ex: Salary, Rent...',
      amount: 'Amount', cat: 'Category', catPlace: 'Select or create one', date: 'Date',
      save: 'Add Transaction', saveEdit: 'Save Changes', income: 'Income', expense: 'Expense',
      isRecurring: 'Is this a recurring transaction?', interval: 'Interval',
      daily: 'Daily', weekly: 'Weekly', biweekly: 'Biweekly', monthly: 'Monthly', yearly: 'Yearly',
      costType: 'Cost Type', fixed: 'Fixed Cost', variable: 'Variable Cost',
      newCategory: '+ Create new category', newCategoryPlace: 'New category name...'
    },
    settings: {
      title: 'Settings', profile: 'Profile', prefs: 'Preferences', language: 'Language', theme: 'Theme',
      name: 'Name', pass: 'New Password (optional)', saveBtn: 'Save Changes', logout: 'Logout',
      showExpenses: 'Expense Chart', showIncomes: 'Income Chart', showPercents: 'Chart Percentages',
      currency: 'Main Currency'
    },
    vaults: {
      title: 'My Vaults',
      newVault: 'New Vault',
      addMoney: 'Deposit',
      target: 'Target',
      empty: 'No vaults created yet. Start saving!',
      newVaultTitle: 'Create New Vault',
      vaultName: 'Target Name (e.g. Travel)',
      targetAmount: 'Target Amount',
      color: 'Vault Color',
      addMoneyTitle: 'Deposit into Vault',
      amountToAdd: 'Amount to deposit',
      save: 'Save',
      deleteTip: 'Delete vault',
      completed: 'completed'
    },
    landing: {
      badge: 'V 1.0 Available',
      title1: 'The future of your',
      title2: 'financial control',
      sub: 'Ditch the complex spreadsheets. Flux uses intelligence and premium design to transform the way you handle your money.',
      start: 'Get Started for Free',
      login: 'Login',
      feat1Title: 'Smart Forecasting',
      feat1Desc: 'See the future of your balance with our advanced recurrence and scheduling engine.',
      feat2Title: 'Goal Vaults',
      feat2Desc: 'Create custom vaults, set colors, and track the progress of your dreams.',
      feat3Title: 'Immersive Interface',
      feat3Desc: 'Dark/Light mode, multi-currency support, and a design built for productivity.',
      credits: 'Created by'
    }
  }
};