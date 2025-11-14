
// --- LÓGICA JAVASCRIPT ---

const dataScenarios = {
    "25": {
        coletadoMes: 28.75,
        triadoMes: 25,
        coletadoDia: 1.30,
        triadoDia: 1.15,
        admin: 1,
        ajudantes: 1,
        motoristas: 1,
        triadores: 6,      // 25t
        refPlastico: 2,    // 25t
        refMetal: 1,       // 25t
        deslocadores: 2,  // 25t
        prensistas: 1     // 25t
    },
    "50": {
        coletadoMes: 57.50,
        triadoMes: 50,
        coletadoDia: 2.60,
        triadoDia: 2.30,
        admin: 1,
        ajudantes: 1,
        motoristas: 1,
        triadores: 12,     // 50t
        refPlastico: 3,    // 50t
        refMetal: 1,       // 50t
        deslocadores: 3,  // 50t
        prensistas: 2     // 50t
    },
    "75": {
        coletadoMes: 86.25,
        triadoMes: 75,
        coletadoDia: 3.90,
        triadoDia: 3.45,
        admin: 2,
        ajudantes: 2,
        motoristas: 2,
        triadores: 17,     // 75t (Atualizado)
        refPlastico: 4,    // 75t (Atualizado)
        refMetal: 2,       // 75t
        deslocadores: 4,  // 75t (Atualizado)
        prensistas: 2     // 75t (Atualizado)
    }
};

// Elemento da roleta
const spinnerOverlay = document.getElementById('spinnerOverlay');

// 2. Função para Atualizar o Painel
function updateDashboard(target) {
    const data = dataScenarios[target];
    if (!data) return; 

    // Mostrar a roleta
    spinnerOverlay.classList.add('show');

    // Ocultar roleta após 2 segundos (2000ms)
    setTimeout(() => {
        spinnerOverlay.classList.remove('show');

        // A SOMA DA EQUIPE JÁ INCLUI OS NOVOS CAMPOS
        let equipeTotal = data.admin + data.ajudantes + data.motoristas + data.triadores +
                            data.refPlastico + data.refMetal + data.deslocadores + data.prensistas;

        const eficiencia = (data.triadoMes / data.coletadoMes) * 100;
        
        // Headers
        document.getElementById('header-coletado').innerText = `${data.coletadoMes.toFixed(0)}t`;
        document.getElementById('header-equipe').innerText = equipeTotal;
        document.getElementById('header-triado').innerText = `${data.triadoMes.toFixed(0)}t`;
        document.getElementById('header-coletado-mes').innerText = `${data.coletadoMes.toFixed(0)}t`;

        // Círculo Central
        document.getElementById('dial-total-ton').innerText = `${data.triadoMes.toFixed(0)}t`;
        document.getElementById('dial-val-coletado-mes').innerText = `${data.coletadoMes.toFixed(2)}t`;
        document.getElementById('dial-val-triado-mes').innerText = `${data.triadoMes.toFixed(0)}t`;
        document.getElementById('dial-val-coletado-dia').innerText = `${data.coletadoDia.toFixed(2)}t`;
        document.getElementById('dial-val-triado-dia').innerText = `${data.triadoDia.toFixed(2)}t`;
        document.getElementById('dial-val-equipe').innerText = equipeTotal;

        // Barra Lateral de Produção
        document.getElementById('side-coletado-mes').innerText = `${data.coletadoMes.toFixed(2)}t`;
        document.getElementById('side-triado-mes').innerText = `${data.triadoMes.toFixed(0)}t`;
        document.getElementById('side-eficiencia').innerText = `${eficiencia.toFixed(1)}%`;

        // Barra Lateral da Equipe (ATUALIZADA)
        document.getElementById('team-admin').innerText = data.admin;
        document.getElementById('team-ajudantes').innerText = data.ajudantes;
        document.getElementById('team-motoristas').innerText = data.motoristas;
        document.getElementById('team-triadores').innerText = data.triadores;
        
        // --- ATUALIZAÇÃO DOS NOVOS CAMPOS ---
        document.getElementById('team-plastico').innerText = data.refPlastico;
        document.getElementById('team-metal').innerText = data.refMetal;
        document.getElementById('team-deslocadores').innerText = data.deslocadores;
        document.getElementById('team-prensistas').innerText = data.prensistas;
        // --- FIM DA ATUALIZAÇÃO ---
        
        document.getElementById('team-total').innerText = equipeTotal;
    }, 1500); // Roda a roleta por 1,5 segundos
}

// 3. Adicionar "Ouvintes" de Clique nos Botões
const buttons = document.querySelectorAll('.control-button');

buttons.forEach(button => {
    button.addEventListener('click', () => {
        buttons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');
        const target = button.getAttribute('data-target');
        updateDashboard(target);
    });
});

// 4. Carga Inicial
document.addEventListener('DOMContentLoaded', () => {
    updateDashboard('25');
    spinnerOverlay.classList.remove('show');
});