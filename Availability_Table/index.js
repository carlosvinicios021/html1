// Interação da tabela com HTML e CSS

// 1. Adicionar eventos de hover nas células
const cells = document.querySelectorAll('td');

cells.forEach(cell => {
  cell.addEventListener('mouseenter', function() {
    this.style.transform = 'scale(1.05)';
    this.style.transition = 'transform 0.2s ease';
    this.style.cursor = 'pointer';
    this.style.boxShadow = '0 0 10px rgba(0,0,0,0.3)';
  });

  cell.addEventListener('mouseleave', function() {
    this.style.transform = 'scale(1)';
    this.style.boxShadow = 'none';
  });

  // 2. Exibir informações ao clicar
  cell.addEventListener('click', function() {
    const row = this.parentElement;
    const rowIndex = Array.from(row.children).indexOf(this);
    const timeHeader = document.querySelectorAll('th.time')[rowIndex];
    const time = timeHeader ? timeHeader.textContent : 'Horário desconhecido';
    const activity = this.textContent;
    const availabilityClass = this.className;
    
    alert(`Horário: ${time}\nAtividade: ${activity}\nClasse: ${availabilityClass}`);
  });
});

// 3. Adicionar evento nos cabeçalhos (headers)
const headers = document.querySelectorAll('th.time');
headers.forEach(header => {
  header.style.cursor = 'pointer';
  header.addEventListener('click', function() {
    alert(`Você clicou no horário: ${this.textContent}`);
  });
});

// 4. Destacar linha ao passar o mouse
const rows = document.querySelectorAll('tbody tr');
rows.forEach(row => {
  row.addEventListener('mouseenter', function() {
    this.style.backgroundColor = 'rgba(200, 200, 200, 0.3)';
  });

  row.addEventListener('mouseleave', function() {
    this.style.backgroundColor = 'transparent';
  });
});

// 5. Adicionar mensagem de carregamento
console.log('✓ Tabela de disponibilidade carregada com interatividade!');
console.log('Dicas: Clique em qualquer célula para ver detalhes ou passe o mouse para destacar.');