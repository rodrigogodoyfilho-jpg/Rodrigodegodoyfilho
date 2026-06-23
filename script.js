 const noticias = [
    {
        titulo: "Recorde de colheita de soja no Brasil!",
        conteudo: `
            <img src="https://source.unsplash.com/800x500/?soybean,field" style="width:100%; border-radius:10px;">
            <p><strong>Grande notícia para o Agro brasileiro!</strong></p>
            <p>Os produtores estão celebrando uma das maiores safras da história. 
            A soja está linda e saudável graças ao clima bom e ao trabalho dos nossos agricultores.</p>
            <p>Parabéns, Agrinho! O Brasil é o celeiro do mundo! 🌾</p>
        `
    },
    {
        titulo: "Vacas felizes produzem mais leite!",
        conteudo: `
            <img src="https://source.unsplash.com/800x500/?cow,field" style="width:100%; border-radius:10px;">
            <p>Cientistas descobriram que vacas que escutam música ficam mais calmas e produzem até 10% a mais de leite!</p>
            <p>Qual música você acha que elas gostam mais? 🎵</p>
        `
    },
    {
        titulo: "Drones ajudam a cuidar da lavoura",
        conteudo: `
            <img src="https://source.unsplash.com/800x500/?drone,agriculture" style="width:100%; border-radius:10px;">
            <p>Os drones estão revolucionando o campo! Eles voam sobre a plantação, tiram fotos e avisam quando tem problema.</p>
            <p>Assim o agricultor economiza tempo e remédio.</p>
        `
    },
    {
        titulo: "Abelhas são as grandes heroínas do Agro!",
        conteudo: `
            <img src="https://source.unsplash.com/800x500/?bee,flower" style="width:100%; border-radius:10px;">
            <p>Sem as abelhas polinizando as flores, não teríamos muitas frutas e legumes. Cuide das abelhinhas!</p>
            <p>Elas são superimportantes para o nosso alimento. 🐝</p>
        `
    }
];

function abrirNoticia(index) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modal-body');
    
    modalBody.innerHTML = `
        <h2>${noticias[index].titulo}</h2>
        ${noticias[index].conteudo}
    `;
    
    modal.style.display = 'flex';
}

function fecharModal() {
    document.getElementById('modal').style.display = 'none';
}

// Fechar modal clicando fora
document.getElementById('modal').addEventListener('click', function(e) {
    if (e.target === this) fecharModal();
});