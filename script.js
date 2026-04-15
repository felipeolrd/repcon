const titulo = document.getElementById('titulo')
const conteudo = document.getElementById('conteudo')
const notas = document.getElementById('container-notas')
const babado = document.getElementById('form-nota')
const babadinhoclicavel = document.getElementById('salvar')


babado.addEventListener('submit', function(event)
{
    
    event.preventDefault();
    const novaNota= {
    titulo: titulo.value,
    conteudo: conteudo.value,
    data:new Date().toLocaleDateString('pt-br')
}

   

    babadinhoclicavel.addEventListener('click', function() {
    
    const novaDiv = document.createElement('div');
    const novoTitulo = document.createElement('h3');

    novoTitulo.textContent = (`Olá, ${novaNota.titulo}!`);
    novaDiv.classList.add('minha-classe'); 
    novaDiv.appendChild(novoTitulo);
    console.log(novaNota.titulo);
        
});
});

babadinhoclicavel.click();
