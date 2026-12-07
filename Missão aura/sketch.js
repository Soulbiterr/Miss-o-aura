document.addEventListener('DOMContentLoaded', () => {
    const hoje = new Date().toISOString().split('T')[0];
    document.getElementById('nascimento').setAttribute('max', hoje);
});

const perfis = [
    {
        id: 1,
        nome: "Engenheiro de Sistemas",
        categoria: "Construção",
        chave: "Reparos",
        descricao: "Transforma problemas em soluções. Gosta de construir, corrigir falhas e encontrar soluções práticas nas máquinas.",
        recomendacao: "Mantenha as ferramentas ajustadas e faça checagens preventivas nos motores da nave.",
        imagem: "img/Mecanico.jpg"
    },
    {
        id: 2,
        nome: "Piloto Interestelar",
        categoria: "Exploração",
        chave: "Pilotar",
        descricao: "Gosta de descobrir lugares, pilotar com precisão e lidar com rotas novas no espaço.",
        recomendacao: "Trace rotas seguras e evite turbulências estelares desconhecidas.",
        imagem: "img/Piloto.jpg"
    },
    {
        id: 3,
        nome: "Chef da Tripulação",
        categoria: "Suporte",
        chave: "Culinaria",
        descricao: "Gosta de cuidar do bem-estar da equipe, preparando refeições e mantendo o moral elevado.",
        recomendacao: "Monitore os suprimentos de alimentos e garanta refeições rápidas e energéticas.",
        imagem: "img/Cozinheiro.jpg"
    },
    {
        id: 4,
        nome: "Combatente de Elite",
        categoria: "Ação",
        chave: "Combatente",
        descricao: "Especialista em erradicar perigos e garantir a segurança da equipe na linha de frente.",
        recomendacao: "Fique a postos nos escudos de defesa e neutralize ameaças imprevistas.",
        imagem: "img/Combatente.jpg"
    },
    {
        id: 5,
        nome: "Mascote da Tripulação",
        categoria: "Social",
        chave: "Mascote",
        descricao: "Mantém o ambiente leve, descontraído e diverte a todos para evitar o estresse a bordo.",
        recomendacao: "Organize momentos de lazer e descontração para manter a harmonia da equipe.",
        imagem: "img/Mascote.jpg"
    },
    {
        id: 6,
        nome: "Estrategista da Missão",
        categoria: "Planejamento",
        chave: "Liderar",
        descricao: "Gosta de organizar informações, coordenar pessoas e assumir o comando das operações.",
        recomendacao: "Valide os relatórios de status e planeje os próximos passos da expedição.",
        imagem: "img/Lider.jpg"
    },
    {
        id: 7,
        nome: "Agente Oculto",
        categoria: "Investigação",
        chave: "Assasino",
        descricao: "Prefere trabalhar nas sombras, mantendo a ordem e resolvendo problemas de forma discreta.",
        recomendacao: "Inspecione os setores isolados e mantenha a discrição nas operações.",
        imagem: "img/Assasino.jpg"
    }
];

function calcularPerfil() {
    const nome = document.getElementById('nome').value.trim();
    const dataNascInput = document.getElementById('nascimento').value;

    if (!nome || !dataNascInput) {
        alert('Por favor, preencha o nome e a data de nascimento!');
        return;
    }

    const dataNascimento = new Date(dataNascInput);
    const dataAtual = new Date();

    if (dataNascimento > dataAtual) {
        alert('A data de nascimento não pode ser no futuro!');
        return;
    }

    let idade = dataAtual.getFullYear() - dataNascimento.getFullYear();
    const mesAtual = dataAtual.getMonth();
    const diaAtual = dataAtual.getDate();
    const mesNasc = dataNascimento.getMonth();
    const diaNasc = dataNascimento.getDate();

    if (mesAtual < mesNasc || (mesAtual === mesNasc && diaAtual < diaNasc)) {
        idade--;
    }

    const selects = [
        document.getElementById('p1'),
        document.getElementById('p2'),
        document.getElementById('p3'),
        document.getElementById('p4')
    ];

    if (selects.some(s => s.value === "")) {
        alert('Por favor, responda todas as perguntas de preferência!');
        return;
    }

    const respostasChaves = [];
    const textosRespostas = [];

    selects.forEach(sel => {
        respostasChaves.push(sel.value);
        textosRespostas.push(sel.options[sel.selectedIndex].text);
    });

    const pontuacao = {
        Reparos: 0,
        Pilotar: 0,
        Culinaria: 0,
        Combatente: 0,
        Mascote: 0,
        Liderar: 0,
        Assasino: 0
    };

    respostasChaves.forEach(resp => {
        if (pontuacao[resp] !== undefined) pontuacao[resp]++;
    });

    let maiorPontos = -1;
    let chavesVencedoras = [];

    for (let chave in pontuacao) {
        if (pontuacao[chave] > maiorPontos) {
            maiorPontos = pontuacao[chave];
            chavesVencedoras = [chave];
        } else if (pontuacao[chave] === maiorPontos) {
            chavesVencedoras.push(chave);
        }
    }

    const perfilEncontrado = perfis.find(p => p.chave === chavesVencedoras[0]);

    document.getElementById('msgNome').innerHTML = `<strong>Participante:</strong> ${nome}`;
    document.getElementById('msgIdade').innerHTML = `<strong>Idade calculada:</strong> ${idade} anos`;
    document.getElementById('msgPerfil').innerHTML =
        `<strong>Perfil Identificado:</strong> ${perfilEncontrado.nome} (${perfilEncontrado.categoria})<br><em>${perfilEncontrado.descricao}</em>`;
    document.getElementById('msgRecomendacao').innerHTML =
        `<strong>Recomendação para a missão:</strong> ${perfilEncontrado.recomendacao}`;

    const listaHtml = document.getElementById('listaRespostasUsuario');
    listaHtml.innerHTML = "";
    textosRespostas.forEach((texto, index) => {
        const li = document.createElement('li');
        li.textContent = `Pergunta ${index + 1}: ${texto}`;
        listaHtml.appendChild(li);
    });

    const img = document.getElementById('imgPerfil');
    img.src = perfilEncontrado.imagem;
    img.alt = perfilEncontrado.nome;

    document.getElementById('modalResultado').style.display = 'flex';
}

function refazerTeste() {
    document.getElementById('auraForm').reset();
    document.getElementById('modalResultado').style.display = 'none';
    document.getElementById('imgPerfil').src = "";
}