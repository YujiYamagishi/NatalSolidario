/* ============================================
   JAVASCRIPT - EVENTO ACADÊMICO UEPA
   Desenvolvido seguindo o modelo Cascata
   ============================================ */

// ===== AUTENTICAÇÃO =====
const ADMIN_USER = 'admin';
const ADMIN_PASS = 'admin';

function isAdminLoggedIn() {
    return sessionStorage.getItem('adminLoggedIn') === 'true';
}

function setAdminLoggedIn(value) {
    sessionStorage.setItem('adminLoggedIn', value ? 'true' : 'false');
}

function logout() {
    setAdminLoggedIn(false);
    window.location.href = 'index.html';
}

// ===== INICIALIZAÇÃO =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializa todas as funcionalidades
    initMenuMobile();
    initScrollSuave();
    initTabsProgramacao();
    initFormularioInscricao();
    initFormularioContato();
    initAnimacoesScroll();
    
    // Verifica autenticação e atualiza navbar
    updateNavbarBasedOnAuth();
    
    // Inicializa login se estiver na página de login
    initFormularioLogin();
    
    // Inicializa dashboard do admin
    initAdminDashboard();
    
    // Inicializa botões de logout em todas as páginas administrativas
    initLogoutButtons();
    
    // Inicializa visualização pública
    initVisualizacaoPublicaEventos();
    initVisualizacaoPublicaNoticias();
    
    // Inicializa carrossel de eventos no hero
    initHeroCarousel();
    
    // NOVA FUNÇÃO: Inicializa a lista de inscritos (se estiver na página de admin)
    initListaInscritos();
    
    // NOVAS FUNÇÕES: Inicializa formulários e listas de eventos e notícias
    initFormularioEvento();
    initListaEventos();
    initFormularioNoticia();
    initListaNoticias();
    
    // Protege páginas administrativas
    protectAdminPages();
    
    // Inicializa fallback de imagens de palestrantes
    initPalestrantesImagens();
});

// ===== MENU MOBILE =====
function initMenuMobile() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            
            // Anima as barras do menu hamburger
            const spans = menuToggle.querySelectorAll('span');
            if (nav.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
        
        // Fecha o menu ao clicar em um link (Melhor experiência no mobile)
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                nav.classList.remove('active');
                
                // Reseta o ícone do menu
                const spans = menuToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            });
        });
    }
}

// ===== SCROLL SUAVE =====
function initScrollSuave() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Ignora links vazios ou apenas #
            if (href === '#' || href === '') {
                e.preventDefault();
                return;
            }
            
            const target = document.querySelector(href);
            
            if (target) {
                e.preventDefault();
                // Compensa a altura do header fixo
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ===== TABS DE PROGRAMAÇÃO (Atualizado para o novo CSS) =====
function initTabsProgramacao() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    // Seleciona o conteúdo. O CSS usa a classe .dia-content para mostrar/ocultar
    const diaContents = document.querySelectorAll('.dia-content');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetDay = this.getAttribute('data-day');
            
            // 1. Remove classe active de todos os botões
            tabButtons.forEach(btn => btn.classList.remove('active'));
            
            // 2. Oculta todos os conteúdos (remove active)
            diaContents.forEach(content => content.classList.remove('active'));
            
            // 3. Adiciona classe active ao botão clicado
            this.classList.add('active');
            
            // 4. Mostra o conteúdo correspondente pelo ID
            const targetContent = document.getElementById(targetDay);
            if (targetContent) {
                targetContent.classList.add('active');
            }
        });
    });
}

// ===== FORMULÁRIO DE INSCRIÇÃO =====
function initFormularioInscricao() {
    const formInscricao = document.getElementById('formInscricao');
    
    if (formInscricao) {
        // Verifica se está em modo de edição (apenas para admin)
        const urlParams = new URLSearchParams(window.location.search);
        const inscricaoId = urlParams.get('id');
        const isAdmin = isAdminLoggedIn();
        
        if (inscricaoId) {
            if (!isAdmin) {
                mostrarErro('Acesso negado. Apenas administradores podem editar participantes.');
                setTimeout(() => {
                    window.location.href = 'inscricao.html';
                }, 1500);
                return;
            }
            carregarInscricaoParaEdicao(inscricaoId);
        }
        
        // Validação em tempo real do telefone (Máscara)
        const telefoneInput = document.getElementById('telefone');
        if (telefoneInput) {
            telefoneInput.addEventListener('input', function(e) {
                let value = e.target.value.replace(/\D/g, '');
                
                if (value.length <= 10) {
                    value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
                } else {
                    value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
                }
                
                e.target.value = value;
            });
        }
        
        // Submissão do formulário
        formInscricao.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validarFormularioInscricao()) {
                enviarFormularioInscricao();
            }
        });
    }
}

function carregarInscricaoParaEdicao(id) {
    const inscricoes = JSON.parse(localStorage.getItem('inscricoesNatalSolidario')) || [];
    const inscricao = inscricoes.find(i => i.id == id);
    
    if (inscricao) {
        document.getElementById('inscricao-id').value = inscricao.id;
        document.getElementById('nome').value = inscricao.nome;
        document.getElementById('email').value = inscricao.email;
        document.getElementById('telefone').value = inscricao.telefone;
        document.getElementById('categoria').value = inscricao.categoria;
        if (document.getElementById('instituicao')) {
            document.getElementById('instituicao').value = inscricao.instituicao || '';
        }
        if (document.getElementById('observacoes')) {
            document.getElementById('observacoes').value = inscricao.observacoes || '';
        }
        
        // Atualiza título da página e botão
        const tituloPagina = document.getElementById('titulo-pagina-inscricao');
        const btnSubmit = document.getElementById('btn-submit-inscricao');
        if (tituloPagina) tituloPagina.textContent = 'Editar Participante';
        if (btnSubmit) btnSubmit.textContent = 'Atualizar Inscrição';
    }
}

function validarFormularioInscricao() {
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const categoria = document.getElementById('categoria').value;
    
    // Validação básica
    if (nome === '') {
        mostrarErro('Por favor, preencha o nome completo.');
        return false;
    }
    
    if (email === '' || !validarEmail(email)) {
        mostrarErro('Por favor, insira um e-mail válido.');
        return false;
    }
    
    if (telefone === '' || telefone.replace(/\D/g, '').length < 10) {
        mostrarErro('Por favor, insira um telefone válido.');
        return false;
    }
    
    if (categoria === '') {
        mostrarErro('Por favor, selecione uma categoria.');
        return false;
    }
    
    return true;
}

// --- FUNÇÃO DE SALVAMENTO NO LOCALSTORAGE ---
function enviarFormularioInscricao() {
    const inscricaoId = document.getElementById('inscricao-id').value;
    const isEdit = inscricaoId !== '';
    const isAdmin = isAdminLoggedIn();
    
    let inscricoes = JSON.parse(localStorage.getItem('inscricoesNatalSolidario')) || [];
    
    // 1. Captura os dados
    const formData = {
        id: isEdit ? parseInt(inscricaoId) : Date.now(),
        nome: document.getElementById('nome').value,
        email: document.getElementById('email').value,
        telefone: document.getElementById('telefone').value,
        categoria: document.getElementById('categoria').value,
        // Verifica se os campos existem antes de pegar o valor (para evitar erros)
        instituicao: document.getElementById('instituicao') ? document.getElementById('instituicao').value : '',
        observacoes: document.getElementById('observacoes') ? document.getElementById('observacoes').value : '',
        data: isEdit ? inscricoes.find(i => i.id == inscricaoId).data : (new Date().toLocaleDateString('pt-BR') + ' às ' + new Date().toLocaleTimeString('pt-BR'))
    };
    
    if (isEdit && isAdmin) {
        // Modo de edição (apenas admin)
        const index = inscricoes.findIndex(i => i.id == inscricaoId);
        if (index !== -1) {
            inscricoes[index] = formData;
            mostrarSucesso('Inscrição atualizada com sucesso!');
            setTimeout(() => {
                window.location.href = 'inscritos.html';
            }, 1000);
        }
    } else {
        // Modo de criação (novo participante)
        inscricoes.push(formData);
        localStorage.setItem('inscricoesNatalSolidario', JSON.stringify(inscricoes));
        console.log('Inscrição Salva:', formData);
        mostrarSucesso('Inscrição realizada com sucesso! Obrigado por se juntar ao Natal Solidário 2025.');
        document.getElementById('formInscricao').reset();
    }
    
    localStorage.setItem('inscricoesNatalSolidario', JSON.stringify(inscricoes));
}

// ===== CARREGAR INSCRITOS (Para a página admin/inscritos) =====
function initListaInscritos() {
    const tabelaCorpo = document.getElementById('tabela-corpo');
    const contador = document.getElementById('total-inscritos');
    const btnLimpar = document.getElementById('btn-limpar');

    // Se não existir tabela na página atual, sai da função
    if (!tabelaCorpo) return;

    // Recupera dados
    const inscricoes = JSON.parse(localStorage.getItem('inscricoesNatalSolidario')) || [];
    
    // Atualiza contador
    if(contador) contador.textContent = inscricoes.length;

    // Limpa tabela antes de preencher
    tabelaCorpo.innerHTML = '';

    if (inscricoes.length === 0) {
        tabelaCorpo.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 20px;">Nenhuma inscrição encontrada.</td></tr>';
    } else {
        // Preenche tabela
        inscricoes.forEach(item => {
            const row = document.createElement('tr');
            const categoriaLabels = {
                'voluntario': 'Voluntário',
                'doador': 'Doador',
                'ambos': 'Voluntário e Doador'
            };
            
            row.innerHTML = `
                <td>${item.nome}</td>
                <td>${item.email}</td>
                <td>${categoriaLabels[item.categoria] || item.categoria}</td>
                <td>${item.telefone}</td>
                <td>${item.instituicao || '-'}</td>
                <td>${item.observacoes || '-'}</td>
                <td>${item.data}</td>
                <td>
                    <div class="btn-actions">
                        <button class="btn-edit" onclick="editarParticipante(${item.id})">Editar</button>
                        <button class="btn-delete" onclick="excluirParticipante(${item.id})">Excluir</button>
                    </div>
                </td>
            `;
            tabelaCorpo.appendChild(row);
        });
    }

    // Funcionalidade do botão Limpar
    if(btnLimpar) {
        btnLimpar.addEventListener('click', () => {
            if(confirm('Tem certeza que deseja apagar todas as inscrições? Esta ação não pode ser desfeita.')) {
                localStorage.removeItem('inscricoesNatalSolidario');
                location.reload();
            }
        });
    }
}

// ===== FUNÇÕES DE EDIÇÃO E EXCLUSÃO DE PARTICIPANTES =====
function editarParticipante(id) {
    window.location.href = `inscricao.html?id=${id}`;
}

function excluirParticipante(id) {
    if (confirm('Tem certeza que deseja excluir este participante? Esta ação não pode ser desfeita.')) {
        let inscricoes = JSON.parse(localStorage.getItem('inscricoesNatalSolidario')) || [];
        inscricoes = inscricoes.filter(i => i.id != id);
        localStorage.setItem('inscricoesNatalSolidario', JSON.stringify(inscricoes));
        mostrarSucesso('Participante excluído com sucesso!');
        setTimeout(() => {
            location.reload();
        }, 1000);
    }
}

// ===== FORMULÁRIO DE CONTATO =====
function initFormularioContato() {
    const formContato = document.getElementById('formContato');
    
    if (formContato) {
        formContato.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validarFormularioContato()) {
                enviarFormularioContato();
            }
        });
    }
}

function validarFormularioContato() {
    const nome = document.getElementById('contato-nome').value.trim();
    const email = document.getElementById('contato-email').value.trim();
    const assunto = document.getElementById('contato-assunto').value.trim();
    const mensagem = document.getElementById('contato-mensagem').value.trim();
    
    if (nome === '') {
        mostrarErro('Por favor, preencha o nome.');
        return false;
    }
    
    if (email === '' || !validarEmail(email)) {
        mostrarErro('Por favor, insira um e-mail válido.');
        return false;
    }
    
    if (assunto === '') {
        mostrarErro('Por favor, preencha o assunto.');
        return false;
    }
    
    if (mensagem === '') {
        mostrarErro('Por favor, escreva uma mensagem.');
        return false;
    }
    
    return true;
}

function enviarFormularioContato() {
    // Apenas simulação de envio
    mostrarSucesso('Mensagem enviada com sucesso! Entraremos em contato em breve.');
    document.getElementById('formContato').reset();
}

// ===== VALIDAÇÃO DE E-MAIL =====
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// ===== MENSAGENS DE FEEDBACK (TOASTS) =====
function mostrarErro(mensagem) {
    criarNotificacao(mensagem, 'erro');
}

function mostrarSucesso(mensagem) {
    criarNotificacao(mensagem, 'sucesso');
}

function criarNotificacao(mensagem, tipo) {
    // Remove notificações anteriores para não acumular
    const notificacaoExistente = document.querySelector('.notificacao');
    if (notificacaoExistente) {
        notificacaoExistente.remove();
    }
    
    // Cria nova notificação
    const notificacao = document.createElement('div');
    notificacao.className = `notificacao notificacao-${tipo}`;
    notificacao.textContent = mensagem;
    
    // Estilos inline para garantir visualização imediata
    notificacao.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background-color: ${tipo === 'sucesso' ? '#4CAF50' : '#f44336'};
        color: white;
        padding: 1rem 2rem;
        border-radius: 5px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        z-index: 10000;
        animation: slideIn 0.3s ease-out;
        max-width: 400px;
        font-weight: 500;
        font-family: 'Segoe UI', sans-serif;
    `;
    
    document.body.appendChild(notificacao);
    
    // Remove a notificação após 5 segundos
    setTimeout(() => {
        notificacao.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => {
            if(notificacao.parentNode) {
                notificacao.remove();
            }
        }, 300);
    }, 5000);
}

// ===== ANIMAÇÕES NO SCROLL (INTERSECTION OBSERVER) =====
function initAnimacoesScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Seletores atualizados para coincidir com as classes do HTML/CSS novo
    const elementosAnimacao = document.querySelectorAll(
        '.stat-item, .palestrante-card, .atividade, .sobre-text, .hero-content'
    );
    
    elementosAnimacao.forEach(elemento => {
        elemento.style.opacity = '0';
        elemento.style.transform = 'translateY(20px)';
        elemento.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(elemento);
    });
}

// ===== HEADER FIXO COM SOMBRA NO SCROLL =====
window.addEventListener('scroll', function() {
    const header = document.querySelector('.header');
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
    }
});

// ===== FORMULÁRIO DE EVENTOS =====
function initFormularioEvento() {
    const formEvento = document.getElementById('formEvento');
    
    if (formEvento) {
        // Verifica se está em modo de edição
        const urlParams = new URLSearchParams(window.location.search);
        const eventoId = urlParams.get('id');
        
        if (eventoId) {
            carregarEventoParaEdicao(eventoId);
        }
        
        // Validação de datas
        const dataInicio = document.getElementById('data-inicio');
        const dataFim = document.getElementById('data-fim');
        
        if (dataInicio && dataFim) {
            dataInicio.addEventListener('change', function() {
                if (dataFim.value && dataInicio.value > dataFim.value) {
                    mostrarErro('A data de início não pode ser posterior à data de término.');
                    dataInicio.value = '';
                }
            });
            
            dataFim.addEventListener('change', function() {
                if (dataInicio.value && dataInicio.value > dataFim.value) {
                    mostrarErro('A data de término não pode ser anterior à data de início.');
                    dataFim.value = '';
                }
            });
        }
        
        // Submissão do formulário
        formEvento.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validarFormularioEvento()) {
                enviarFormularioEvento();
            }
        });
    }
}

function carregarEventoParaEdicao(id) {
    const eventos = JSON.parse(localStorage.getItem('eventosUEPA')) || [];
    const evento = eventos.find(e => e.id == id);
    
    if (evento) {
        document.getElementById('evento-id').value = evento.id;
        document.getElementById('titulo').value = evento.titulo;
        document.getElementById('descricao').value = evento.descricao;
        document.getElementById('data-inicio').value = evento.dataInicio;
        document.getElementById('data-fim').value = evento.dataFim;
        document.getElementById('hora-inicio').value = evento.horaInicio;
        document.getElementById('local').value = evento.local;
        document.getElementById('categoria-evento').value = evento.categoria;
        document.getElementById('responsavel').value = evento.responsavel;
        document.getElementById('contato-evento').value = evento.contato;
        if (document.getElementById('observacoes-evento')) {
            document.getElementById('observacoes-evento').value = evento.observacoes || '';
        }
        
        // Atualiza título da página e botão
        const tituloPagina = document.getElementById('titulo-pagina');
        const btnSubmit = document.getElementById('btn-submit-evento');
        if (tituloPagina) tituloPagina.textContent = 'Editar Evento';
        if (btnSubmit) btnSubmit.textContent = 'Atualizar Evento';
    }
}

function validarFormularioEvento() {
    const titulo = document.getElementById('titulo').value.trim();
    const descricao = document.getElementById('descricao').value.trim();
    const dataInicio = document.getElementById('data-inicio').value;
    const dataFim = document.getElementById('data-fim').value;
    const horaInicio = document.getElementById('hora-inicio').value;
    const local = document.getElementById('local').value.trim();
    const categoria = document.getElementById('categoria-evento').value;
    const responsavel = document.getElementById('responsavel').value.trim();
    const contato = document.getElementById('contato-evento').value.trim();
    
    if (titulo === '') {
        mostrarErro('Por favor, preencha o título do evento.');
        return false;
    }
    
    if (descricao === '') {
        mostrarErro('Por favor, preencha a descrição do evento.');
        return false;
    }
    
    if (dataInicio === '') {
        mostrarErro('Por favor, selecione a data de início.');
        return false;
    }
    
    if (dataFim === '') {
        mostrarErro('Por favor, selecione a data de término.');
        return false;
    }
    
    if (dataInicio > dataFim) {
        mostrarErro('A data de início não pode ser posterior à data de término.');
        return false;
    }
    
    if (horaInicio === '') {
        mostrarErro('Por favor, selecione a hora de início.');
        return false;
    }
    
    if (local === '') {
        mostrarErro('Por favor, preencha o local do evento.');
        return false;
    }
    
    if (categoria === '') {
        mostrarErro('Por favor, selecione uma categoria.');
        return false;
    }
    
    if (responsavel === '') {
        mostrarErro('Por favor, preencha o responsável.');
        return false;
    }
    
    if (contato === '') {
        mostrarErro('Por favor, preencha o contato.');
        return false;
    }
    
    return true;
}

function enviarFormularioEvento() {
    const eventoId = document.getElementById('evento-id').value;
    const isEdit = eventoId !== '';
    
    let eventos = JSON.parse(localStorage.getItem('eventosUEPA')) || [];
    
    const formData = {
        id: isEdit ? parseInt(eventoId) : Date.now(),
        titulo: document.getElementById('titulo').value,
        descricao: document.getElementById('descricao').value,
        dataInicio: document.getElementById('data-inicio').value,
        dataFim: document.getElementById('data-fim').value,
        horaInicio: document.getElementById('hora-inicio').value,
        local: document.getElementById('local').value,
        categoria: document.getElementById('categoria-evento').value,
        responsavel: document.getElementById('responsavel').value,
        contato: document.getElementById('contato-evento').value,
        observacoes: document.getElementById('observacoes-evento') ? document.getElementById('observacoes-evento').value : '',
        dataCadastro: isEdit ? eventos.find(e => e.id == eventoId).dataCadastro : (new Date().toLocaleDateString('pt-BR') + ' às ' + new Date().toLocaleTimeString('pt-BR'))
    };
    
    if (isEdit) {
        const index = eventos.findIndex(e => e.id == eventoId);
        if (index !== -1) {
            eventos[index] = formData;
            mostrarSucesso('Evento atualizado com sucesso!');
        }
    } else {
        eventos.push(formData);
        mostrarSucesso('Evento cadastrado com sucesso!');
    }
    
    localStorage.setItem('eventosUEPA', JSON.stringify(eventos));
    
    console.log(isEdit ? 'Evento Atualizado:' : 'Evento Salvo:', formData);
    
    setTimeout(() => {
        window.location.href = 'lista-eventos.html';
    }, 1000);
}

// ===== CARREGAR EVENTOS =====
function initListaEventos() {
    const tabelaCorpo = document.getElementById('tabela-eventos-corpo');
    const contador = document.getElementById('total-eventos');
    const btnLimpar = document.getElementById('btn-limpar-eventos');

    if (!tabelaCorpo) return;

    const eventos = JSON.parse(localStorage.getItem('eventosUEPA')) || [];
    
    if(contador) contador.textContent = eventos.length;

    tabelaCorpo.innerHTML = '';

    if (eventos.length === 0) {
        tabelaCorpo.innerHTML = '<tr><td colspan="9" style="text-align:center; padding: 20px;">Nenhum evento cadastrado.</td></tr>';
    } else {
        eventos.forEach(item => {
            const row = document.createElement('tr');
            const categoriaClass = 'categoria-' + item.categoria;
            const categoriaLabels = {
                'academico': 'Acadêmico',
                'cultural': 'Cultural',
                'esportivo': 'Esportivo',
                'social': 'Social',
                'outro': 'Outro'
            };
            
            row.innerHTML = `
                <td>${item.titulo}</td>
                <td><span class="categoria-badge ${categoriaClass}">${categoriaLabels[item.categoria] || item.categoria}</span></td>
                <td>${new Date(item.dataInicio + 'T00:00:00').toLocaleDateString('pt-BR')}</td>
                <td>${new Date(item.dataFim + 'T00:00:00').toLocaleDateString('pt-BR')}</td>
                <td>${item.local}</td>
                <td>${item.responsavel}</td>
                <td>${item.contato}</td>
                <td>${item.dataCadastro}</td>
                <td>
                    <div class="btn-actions">
                        <button class="btn-edit" onclick="editarEvento(${item.id})">Editar</button>
                        <button class="btn-delete" onclick="excluirEvento(${item.id})">Excluir</button>
                    </div>
                </td>
            `;
            tabelaCorpo.appendChild(row);
        });
    }

    if(btnLimpar) {
        btnLimpar.addEventListener('click', () => {
            if(confirm('Tem certeza que deseja apagar todos os eventos? Esta ação não pode ser desfeita.')) {
                localStorage.removeItem('eventosUEPA');
                location.reload();
            }
        });
    }
}

// ===== FUNÇÕES DE EDIÇÃO E EXCLUSÃO DE EVENTOS =====
function editarEvento(id) {
    window.location.href = `eventos.html?id=${id}`;
}

function excluirEvento(id) {
    if (confirm('Tem certeza que deseja excluir este evento? Esta ação não pode ser desfeita.')) {
        let eventos = JSON.parse(localStorage.getItem('eventosUEPA')) || [];
        eventos = eventos.filter(e => e.id != id);
        localStorage.setItem('eventosUEPA', JSON.stringify(eventos));
        mostrarSucesso('Evento excluído com sucesso!');
        setTimeout(() => {
            location.reload();
        }, 1000);
    }
}

// ===== FORMULÁRIO DE NOTÍCIAS =====
function initFormularioNoticia() {
    const formNoticia = document.getElementById('formNoticia');
    
    if (formNoticia) {
        // Verifica se está em modo de edição
        const urlParams = new URLSearchParams(window.location.search);
        const noticiaId = urlParams.get('id');
        
        if (noticiaId) {
            carregarNoticiaParaEdicao(noticiaId);
        } else {
            // Define data padrão como hoje apenas se não for edição
            const dataPublicacao = document.getElementById('data-publicacao');
            if (dataPublicacao) {
                const hoje = new Date().toISOString().split('T')[0];
                dataPublicacao.value = hoje;
            }
        }
        
        // Submissão do formulário
        formNoticia.addEventListener('submit', function(e) {
            e.preventDefault();
            
            if (validarFormularioNoticia()) {
                enviarFormularioNoticia();
            }
        });
    }
}

function carregarNoticiaParaEdicao(id) {
    const noticias = JSON.parse(localStorage.getItem('noticiasUEPA')) || [];
    const noticia = noticias.find(n => n.id == id);
    
    if (noticia) {
        document.getElementById('noticia-id').value = noticia.id;
        document.getElementById('titulo-noticia').value = noticia.titulo;
        if (document.getElementById('subtitulo-noticia')) {
            document.getElementById('subtitulo-noticia').value = noticia.subtitulo || '';
        }
        document.getElementById('conteudo-noticia').value = noticia.conteudo;
        document.getElementById('categoria-noticia').value = noticia.categoria;
        document.getElementById('autor-noticia').value = noticia.autor;
        document.getElementById('data-publicacao').value = noticia.dataPublicacao;
        if (document.getElementById('tags-noticia')) {
            document.getElementById('tags-noticia').value = noticia.tags || '';
        }
        if (document.getElementById('link-noticia')) {
            document.getElementById('link-noticia').value = noticia.link || '';
        }
        
        // Atualiza título da página e botão
        const tituloPagina = document.getElementById('titulo-pagina');
        const btnSubmit = document.getElementById('btn-submit-noticia');
        if (tituloPagina) tituloPagina.textContent = 'Editar Notícia';
        if (btnSubmit) btnSubmit.textContent = 'Atualizar Notícia';
    }
}

function validarFormularioNoticia() {
    const titulo = document.getElementById('titulo-noticia').value.trim();
    const conteudo = document.getElementById('conteudo-noticia').value.trim();
    const categoria = document.getElementById('categoria-noticia').value;
    const autor = document.getElementById('autor-noticia').value.trim();
    const dataPublicacao = document.getElementById('data-publicacao').value;
    
    if (titulo === '') {
        mostrarErro('Por favor, preencha o título da notícia.');
        return false;
    }
    
    if (conteudo === '') {
        mostrarErro('Por favor, preencha o conteúdo da notícia.');
        return false;
    }
    
    if (categoria === '') {
        mostrarErro('Por favor, selecione uma categoria.');
        return false;
    }
    
    if (autor === '') {
        mostrarErro('Por favor, preencha o autor.');
        return false;
    }
    
    if (dataPublicacao === '') {
        mostrarErro('Por favor, selecione a data de publicação.');
        return false;
    }
    
    return true;
}

function enviarFormularioNoticia() {
    const noticiaId = document.getElementById('noticia-id').value;
    const isEdit = noticiaId !== '';
    
    let noticias = JSON.parse(localStorage.getItem('noticiasUEPA')) || [];
    
    const formData = {
        id: isEdit ? parseInt(noticiaId) : Date.now(),
        titulo: document.getElementById('titulo-noticia').value,
        subtitulo: document.getElementById('subtitulo-noticia') ? document.getElementById('subtitulo-noticia').value : '',
        conteudo: document.getElementById('conteudo-noticia').value,
        categoria: document.getElementById('categoria-noticia').value,
        autor: document.getElementById('autor-noticia').value,
        dataPublicacao: document.getElementById('data-publicacao').value,
        tags: document.getElementById('tags-noticia') ? document.getElementById('tags-noticia').value : '',
        link: document.getElementById('link-noticia') ? document.getElementById('link-noticia').value : '',
        dataCadastro: isEdit ? noticias.find(n => n.id == noticiaId).dataCadastro : (new Date().toLocaleDateString('pt-BR') + ' às ' + new Date().toLocaleTimeString('pt-BR'))
    };
    
    if (isEdit) {
        const index = noticias.findIndex(n => n.id == noticiaId);
        if (index !== -1) {
            noticias[index] = formData;
            mostrarSucesso('Notícia atualizada com sucesso!');
        }
    } else {
        noticias.push(formData);
        mostrarSucesso('Notícia publicada com sucesso!');
    }
    
    localStorage.setItem('noticiasUEPA', JSON.stringify(noticias));
    
    console.log(isEdit ? 'Notícia Atualizada:' : 'Notícia Salva:', formData);
    
    setTimeout(() => {
        window.location.href = 'lista-noticias.html';
    }, 1000);
}

// ===== CARREGAR NOTÍCIAS =====
function initListaNoticias() {
    const tabelaCorpo = document.getElementById('tabela-noticias-corpo');
    const contador = document.getElementById('total-noticias');
    const btnLimpar = document.getElementById('btn-limpar-noticias');

    if (!tabelaCorpo) return;

    const noticias = JSON.parse(localStorage.getItem('noticiasUEPA')) || [];
    
    if(contador) contador.textContent = noticias.length;

    tabelaCorpo.innerHTML = '';

    if (noticias.length === 0) {
        tabelaCorpo.innerHTML = '<tr><td colspan="8" style="text-align:center; padding: 20px;">Nenhuma notícia cadastrada.</td></tr>';
    } else {
        noticias.forEach(item => {
            const row = document.createElement('tr');
            const categoriaClass = 'categoria-' + item.categoria;
            const categoriaLabels = {
                'academica': 'Acadêmica',
                'institucional': 'Institucional',
                'evento': 'Evento',
                'pesquisa': 'Pesquisa',
                'extensao': 'Extensão',
                'outra': 'Outra'
            };
            
            // Preview do conteúdo (primeiros 100 caracteres)
            const preview = item.conteudo.length > 100 ? item.conteudo.substring(0, 100) + '...' : item.conteudo;
            
            row.innerHTML = `
                <td>${item.titulo}</td>
                <td><span class="categoria-badge ${categoriaClass}">${categoriaLabels[item.categoria] || item.categoria}</span></td>
                <td>${item.autor}</td>
                <td>${new Date(item.dataPublicacao + 'T00:00:00').toLocaleDateString('pt-BR')}</td>
                <td class="conteudo-preview" title="${item.conteudo}">${preview}</td>
                <td>${item.tags || '-'}</td>
                <td>${item.dataCadastro}</td>
                <td>
                    <div class="btn-actions">
                        <button class="btn-edit" onclick="editarNoticia(${item.id})">Editar</button>
                        <button class="btn-delete" onclick="excluirNoticia(${item.id})">Excluir</button>
                    </div>
                </td>
            `;
            tabelaCorpo.appendChild(row);
        });
    }

    if(btnLimpar) {
        btnLimpar.addEventListener('click', () => {
            if(confirm('Tem certeza que deseja apagar todas as notícias? Esta ação não pode ser desfeita.')) {
                localStorage.removeItem('noticiasUEPA');
                location.reload();
            }
        });
    }
}

// ===== FUNÇÕES DE EDIÇÃO E EXCLUSÃO DE NOTÍCIAS =====
function editarNoticia(id) {
    window.location.href = `noticias.html?id=${id}`;
}

function excluirNoticia(id) {
    if (confirm('Tem certeza que deseja excluir esta notícia? Esta ação não pode ser desfeita.')) {
        let noticias = JSON.parse(localStorage.getItem('noticiasUEPA')) || [];
        noticias = noticias.filter(n => n.id != id);
        localStorage.setItem('noticiasUEPA', JSON.stringify(noticias));
        mostrarSucesso('Notícia excluída com sucesso!');
        setTimeout(() => {
            location.reload();
        }, 1000);
    }
}

// ===== FORMULÁRIO DE LOGIN =====
function initFormularioLogin() {
    const formLogin = document.getElementById('formLogin');
    
    if (formLogin) {
        formLogin.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const usuario = document.getElementById('usuario').value.trim();
            const senha = document.getElementById('senha').value.trim();
            
            if (usuario === ADMIN_USER && senha === ADMIN_PASS) {
                setAdminLoggedIn(true);
                mostrarSucesso('Login realizado com sucesso! Redirecionando...');
                setTimeout(() => {
                    window.location.href = 'admin.html';
                }, 1000);
            } else {
                mostrarErro('Usuário ou senha incorretos!');
            }
        });
    }
}

// ===== ATUALIZAR NAVBAR BASEADO EM AUTENTICAÇÃO =====
function updateNavbarBasedOnAuth() {
    const navs = document.querySelectorAll('.nav ul');
    const isAdmin = isAdminLoggedIn();
    
    navs.forEach(nav => {
        const links = nav.querySelectorAll('a');
        const buttons = nav.querySelectorAll('button');
        
        links.forEach(link => {
            const href = link.getAttribute('href');
            const text = link.textContent.trim();
            
            // Se não for admin, oculta links administrativos
            if (!isAdmin) {
                // Oculta links de criação/edição administrativos
                if (href === 'eventos.html' || href === 'noticias.html' || 
                    href === 'lista-eventos.html' || href === 'lista-noticias.html' ||
                    href === 'admin.html' || href === 'inscritos.html') {
                    link.style.display = 'none';
                }
                // Mantém link de login/admin
                if (href === 'login.html' || text === 'Admin') {
                    link.style.display = '';
                }
            } else {
                // Se for admin, mostra todos os links
                link.style.display = '';
            }
        });
        
        // Gerencia botões de logout
        buttons.forEach(btn => {
            if (btn.id === 'btnLogoutNav' || btn.classList.contains('btn-logout')) {
                if (isAdmin) {
                    btn.style.display = '';
                } else {
                    btn.style.display = 'none';
                }
            }
        });
    });
}

// ===== PROTEGER PÁGINAS ADMINISTRATIVAS =====
function protectAdminPages() {
    const adminPages = ['admin.html', 'eventos.html', 'noticias.html', 'lista-eventos.html', 'lista-noticias.html', 'inscritos.html'];
    const currentPage = window.location.pathname.split('/').pop() || window.location.href.split('/').pop();
    
    if (adminPages.includes(currentPage) && !isAdminLoggedIn()) {
        mostrarErro('Acesso negado. Faça login como administrador.');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 1500);
        return false;
    }
    return true;
}

// ===== DASHBOARD DO ADMIN =====
function initAdminDashboard() {
    if (!document.getElementById('statInscritos')) return;
    
    // Atualiza estatísticas
    const inscricoes = JSON.parse(localStorage.getItem('inscricoesNatalSolidario')) || [];
    const eventos = JSON.parse(localStorage.getItem('eventosUEPA')) || [];
    const noticias = JSON.parse(localStorage.getItem('noticiasUEPA')) || [];
    
    document.getElementById('statInscritos').textContent = inscricoes.length;
    document.getElementById('statEventos').textContent = eventos.length;
    document.getElementById('statNoticias').textContent = noticias.length;
    
    // Eventos recentes
    const recentEventos = eventos.slice(-5).reverse();
    const recentEventosDiv = document.getElementById('recentEventos');
    if (recentEventos.length === 0) {
        recentEventosDiv.innerHTML = '<p style="color: var(--cor-text-light);">Nenhum evento cadastrado ainda.</p>';
    } else {
        recentEventosDiv.innerHTML = recentEventos.map(evento => `
            <div class="recent-item">
                <div class="recent-item-info">
                    <h4>${evento.titulo}</h4>
                    <p>${new Date(evento.dataInicio + 'T00:00:00').toLocaleDateString('pt-BR')} - ${evento.local}</p>
                </div>
            </div>
        `).join('');
    }
    
    // Notícias recentes
    const recentNoticias = noticias.slice(-5).reverse();
    const recentNoticiasDiv = document.getElementById('recentNoticias');
    if (recentNoticias.length === 0) {
        recentNoticiasDiv.innerHTML = '<p style="color: var(--cor-text-light);">Nenhuma notícia publicada ainda.</p>';
    } else {
        recentNoticiasDiv.innerHTML = recentNoticias.map(noticia => `
            <div class="recent-item">
                <div class="recent-item-info">
                    <h4>${noticia.titulo}</h4>
                    <p>Por ${noticia.autor} - ${new Date(noticia.dataPublicacao + 'T00:00:00').toLocaleDateString('pt-BR')}</p>
                </div>
            </div>
        `).join('');
    }
    
    // Botão de logout
    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout) {
        btnLogout.addEventListener('click', function() {
            if (confirm('Deseja realmente sair?')) {
                logout();
            }
        });
    }
}

// ===== INICIALIZAR BOTÕES DE LOGOUT EM TODAS AS PÁGINAS =====
function initLogoutButtons() {
    // Botão de logout no dashboard (id="btnLogout")
    const btnLogout = document.getElementById('btnLogout');
    if (btnLogout && !btnLogout.hasAttribute('data-logout-initialized')) {
        btnLogout.setAttribute('data-logout-initialized', 'true');
        btnLogout.addEventListener('click', function(e) {
            e.preventDefault();
            if (confirm('Deseja realmente sair?')) {
                logout();
            }
        });
    }
    
    // Botões de logout na navbar (id="btnLogoutNav")
    const btnLogoutNavs = document.querySelectorAll('#btnLogoutNav');
    btnLogoutNavs.forEach(btn => {
        if (!btn.hasAttribute('data-logout-initialized')) {
            btn.setAttribute('data-logout-initialized', 'true');
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                if (confirm('Deseja realmente sair?')) {
                    logout();
                }
            });
        }
    });
    
    // Botões com classe btn-logout (fallback)
    const btnLogoutClass = document.querySelectorAll('.btn-logout:not([data-logout-initialized])');
    btnLogoutClass.forEach(btn => {
        if (btn.id !== 'btnLogout' && btn.id !== 'btnLogoutNav') {
            btn.setAttribute('data-logout-initialized', 'true');
            btn.addEventListener('click', function(e) {
                e.preventDefault();
                if (confirm('Deseja realmente sair?')) {
                    logout();
                }
            });
        }
    });
}

// ===== CARROSSEL DE EVENTOS NO HERO =====
function initHeroCarousel() {
    const carouselContainer = document.getElementById('heroCarousel');
    const controlsContainer = document.getElementById('heroCarouselControls');
    const indicatorsContainer = document.getElementById('heroCarouselIndicators');
    
    if (!carouselContainer) return;
    
    const eventos = JSON.parse(localStorage.getItem('eventosUEPA')) || [];
    
    // Se não houver eventos, exibe conteúdo padrão
    if (eventos.length === 0) {
        carouselContainer.innerHTML = `
            <div class="hero-carousel-slide active">
                <img src="images/image.png" alt="Campus UEPA" class="hero-background-image" onerror="this.style.display='none';">
                <div class="hero-carousel-content">
                    <div class="container hero-content">
                        <h1 class="hero-title">Natal Solidário 2025</h1>
                        <p class="hero-subtitle">Solidariedade, Amor e Esperança</p>
                        <p class="hero-date">20-22 de Dezembro de 2025</p>
                        <div class="hero-buttons">
                            <a href="inscricao.html" class="btn btn-primary">Inscreva-se</a>
                            <a href="#programacao" class="btn btn-secondary">Ver Programação</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        return;
    }
    
    // Cria slides para cada evento
    carouselContainer.innerHTML = eventos.map((evento, index) => {
        const dataInicio = new Date(evento.dataInicio + 'T00:00:00').toLocaleDateString('pt-BR');
        const dataFim = new Date(evento.dataFim + 'T00:00:00').toLocaleDateString('pt-BR');
        const isActive = index === 0 ? 'active' : '';
        
        return `
            <div class="hero-carousel-slide ${isActive}" data-index="${index}">
                <img src="images/image.png" alt="${evento.titulo}" class="hero-background-image" onerror="this.style.display='none';">
                <div class="hero-carousel-content">
                    <div class="container hero-content">
                        <h1 class="hero-title">${evento.titulo}</h1>
                        <p class="hero-subtitle">${evento.descricao || 'Evento da UEPA'}</p>
                        <p class="hero-date">${dataInicio}${evento.dataFim && evento.dataFim !== evento.dataInicio ? ' - ' + dataFim : ''}${evento.horaInicio ? ' às ' + evento.horaInicio : ''}</p>
                        ${evento.local ? '<p class="hero-location">📍 ' + evento.local + '</p>' : ''}
                        <div class="hero-buttons">
                            <a href="inscricao.html" class="btn btn-primary">Inscreva-se</a>
                            <a href="ver-eventos.html" class="btn btn-secondary">Ver Eventos</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Se houver mais de um evento, mostra controles e indicadores
    if (eventos.length > 1) {
        controlsContainer.style.display = 'flex';
        indicatorsContainer.style.display = 'flex';
        
        // Cria indicadores
        indicatorsContainer.innerHTML = eventos.map((_, index) => {
            return `<span class="carousel-indicator ${index === 0 ? 'active' : ''}" data-index="${index}"></span>`;
        }).join('');
        
        // Inicializa navegação do carrossel
        let currentIndex = 0;
        const slides = carouselContainer.querySelectorAll('.hero-carousel-slide');
        const indicators = indicatorsContainer.querySelectorAll('.carousel-indicator');
        const prevBtn = document.getElementById('carouselPrev');
        const nextBtn = document.getElementById('carouselNext');
        
        function showSlide(index) {
            // Remove active de todos os slides e indicadores
            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(indicator => indicator.classList.remove('active'));
            
            // Adiciona active no slide e indicador atual
            if (slides[index]) {
                slides[index].classList.add('active');
            }
            if (indicators[index]) {
                indicators[index].classList.add('active');
            }
            
            currentIndex = index;
        }
        
        function nextSlide() {
            const next = (currentIndex + 1) % eventos.length;
            showSlide(next);
        }
        
        function prevSlide() {
            const prev = (currentIndex - 1 + eventos.length) % eventos.length;
            showSlide(prev);
        }
        
        // Event listeners
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }
        
        // Indicadores clicáveis
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => showSlide(index));
        });
        
        // Auto-play (opcional - muda a cada 5 segundos)
        let autoPlayInterval = setInterval(nextSlide, 5000);
        
        // Pausa auto-play ao passar o mouse
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });
        
        carouselContainer.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(nextSlide, 5000);
        });
    }
}

// ===== CARROSSEL DE EVENTOS NO HERO =====
function initHeroCarousel() {
    const carouselContainer = document.getElementById('heroCarousel');
    const controlsContainer = document.getElementById('heroCarouselControls');
    const indicatorsContainer = document.getElementById('heroCarouselIndicators');
    
    if (!carouselContainer) return;
    
    const eventos = JSON.parse(localStorage.getItem('eventosUEPA')) || [];
    
    // Se não houver eventos, exibe conteúdo padrão
    if (eventos.length === 0) {
        carouselContainer.innerHTML = `
            <div class="hero-carousel-slide active">
                <img src="images/image.png" alt="Campus UEPA" class="hero-background-image" onerror="this.style.display='none';">
                <div class="hero-carousel-content">
                    <div class="container hero-content">
                        <h1 class="hero-title">Natal Solidário 2025</h1>
                        <p class="hero-subtitle">Solidariedade, Amor e Esperança</p>
                        <p class="hero-date">20-22 de Dezembro de 2025</p>
                        <div class="hero-buttons">
                            <a href="inscricao.html" class="btn btn-primary">Inscreva-se</a>
                            <a href="#programacao" class="btn btn-secondary">Ver Programação</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
        return;
    }
    
    // Cria slides para cada evento
    carouselContainer.innerHTML = eventos.map((evento, index) => {
        const dataInicio = new Date(evento.dataInicio + 'T00:00:00').toLocaleDateString('pt-BR');
        const dataFim = new Date(evento.dataFim + 'T00:00:00').toLocaleDateString('pt-BR');
        const isActive = index === 0 ? 'active' : '';
        
        return `
            <div class="hero-carousel-slide ${isActive}" data-index="${index}">
                <img src="images/image.png" alt="${evento.titulo}" class="hero-background-image" onerror="this.style.display='none';">
                <div class="hero-carousel-content">
                    <div class="container hero-content">
                        <h1 class="hero-title">${evento.titulo}</h1>
                        <p class="hero-subtitle">${evento.descricao || 'Evento da UEPA'}</p>
                        <p class="hero-date">${dataInicio}${evento.dataFim && evento.dataFim !== evento.dataInicio ? ' - ' + dataFim : ''}${evento.horaInicio ? ' às ' + evento.horaInicio : ''}</p>
                        ${evento.local ? '<p class="hero-location">📍 ' + evento.local + '</p>' : ''}
                        <div class="hero-buttons">
                            <a href="inscricao.html" class="btn btn-primary">Inscreva-se</a>
                            <a href="ver-eventos.html" class="btn btn-secondary">Ver Eventos</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
    
    // Se houver mais de um evento, mostra controles e indicadores
    if (eventos.length > 1) {
        controlsContainer.style.display = 'flex';
        indicatorsContainer.style.display = 'flex';
        
        // Cria indicadores
        indicatorsContainer.innerHTML = eventos.map((_, index) => {
            return `<span class="carousel-indicator ${index === 0 ? 'active' : ''}" data-index="${index}"></span>`;
        }).join('');
        
        // Inicializa navegação do carrossel
        let currentIndex = 0;
        const slides = carouselContainer.querySelectorAll('.hero-carousel-slide');
        const indicators = indicatorsContainer.querySelectorAll('.carousel-indicator');
        const prevBtn = document.getElementById('carouselPrev');
        const nextBtn = document.getElementById('carouselNext');
        
        function showSlide(index) {
            // Remove active de todos os slides e indicadores
            slides.forEach(slide => slide.classList.remove('active'));
            indicators.forEach(indicator => indicator.classList.remove('active'));
            
            // Adiciona active no slide e indicador atual
            if (slides[index]) {
                slides[index].classList.add('active');
            }
            if (indicators[index]) {
                indicators[index].classList.add('active');
            }
            
            currentIndex = index;
        }
        
        function nextSlide() {
            const next = (currentIndex + 1) % eventos.length;
            showSlide(next);
        }
        
        function prevSlide() {
            const prev = (currentIndex - 1 + eventos.length) % eventos.length;
            showSlide(prev);
        }
        
        // Event listeners
        if (nextBtn) {
            nextBtn.addEventListener('click', nextSlide);
        }
        
        if (prevBtn) {
            prevBtn.addEventListener('click', prevSlide);
        }
        
        // Indicadores clicáveis
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => showSlide(index));
        });
        
        // Auto-play (opcional - muda a cada 5 segundos)
        let autoPlayInterval = setInterval(nextSlide, 5000);
        
        // Pausa auto-play ao passar o mouse
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoPlayInterval);
        });
        
        carouselContainer.addEventListener('mouseleave', () => {
            autoPlayInterval = setInterval(nextSlide, 5000);
        });
    }
}

// ===== VISUALIZAÇÃO PÚBLICA DE EVENTOS =====
function initVisualizacaoPublicaEventos() {
    const eventosGrid = document.getElementById('eventosGrid');
    if (!eventosGrid) return;
    
    const eventos = JSON.parse(localStorage.getItem('eventosUEPA')) || [];
    
    if (eventos.length === 0) {
        eventosGrid.innerHTML = `
            <div class="empty-state" style="grid-column: 1 / -1;">
                <div class="empty-state-icon">📅</div>
                <h3>Nenhum evento disponível</h3>
                <p>Não há eventos cadastrados no momento. Verifique novamente em breve.</p>
            </div>
        `;
        return;
    }
    
    eventosGrid.innerHTML = eventos.map(evento => {
        const categoriaClass = 'categoria-' + evento.categoria;
        const categoriaLabels = {
            'academico': 'Acadêmico',
            'cultural': 'Cultural',
            'esportivo': 'Esportivo',
            'social': 'Social',
            'outro': 'Outro'
        };
        
        const dataInicio = new Date(evento.dataInicio + 'T00:00:00').toLocaleDateString('pt-BR');
        const dataFim = new Date(evento.dataFim + 'T00:00:00').toLocaleDateString('pt-BR');
        
        return `
            <div class="evento-card">
                <div class="evento-header">
                    <h3>${evento.titulo}</h3>
                    <span class="categoria-badge ${categoriaClass}">${categoriaLabels[evento.categoria] || evento.categoria}</span>
                </div>
                <div class="evento-body">
                    <div class="evento-info">
                        <strong>📅 Data:</strong> ${dataInicio} ${dataInicio !== dataFim ? 'até ' + dataFim : ''}
                    </div>
                    <div class="evento-info">
                        <strong>🕐 Horário:</strong> ${evento.horaInicio}
                    </div>
                    <div class="evento-info">
                        <strong>📍 Local:</strong> ${evento.local}
                    </div>
                    <div class="evento-info">
                        <strong>👤 Responsável:</strong> ${evento.responsavel}
                    </div>
                    <div class="evento-info">
                        <strong>📞 Contato:</strong> ${evento.contato}
                    </div>
                    <div class="evento-descricao">
                        ${evento.descricao}
                    </div>
                    ${evento.observacoes ? `<div class="evento-info" style="margin-top: 1rem;"><strong>ℹ️ Observações:</strong> ${evento.observacoes}</div>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// ===== VISUALIZAÇÃO PÚBLICA DE NOTÍCIAS =====
function initVisualizacaoPublicaNoticias() {
    const noticiasList = document.getElementById('noticiasList');
    if (!noticiasList) return;
    
    const noticias = JSON.parse(localStorage.getItem('noticiasUEPA')) || [];
    
    if (noticias.length === 0) {
        noticiasList.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📰</div>
                <h3>Nenhuma notícia disponível</h3>
                <p>Não há notícias publicadas no momento. Verifique novamente em breve.</p>
            </div>
        `;
        return;
    }
    
    // Ordena por data de publicação (mais recentes primeiro)
    noticias.sort((a, b) => new Date(b.dataPublicacao) - new Date(a.dataPublicacao));
    
    noticiasList.innerHTML = noticias.map(noticia => {
        const categoriaClass = 'categoria-' + noticia.categoria;
        const categoriaLabels = {
            'academica': 'Acadêmica',
            'institucional': 'Institucional',
            'evento': 'Evento',
            'pesquisa': 'Pesquisa',
            'extensao': 'Extensão',
            'outra': 'Outra'
        };
        
        const dataPub = new Date(noticia.dataPublicacao + 'T00:00:00').toLocaleDateString('pt-BR');
        const tags = noticia.tags ? noticia.tags.split(',').map(tag => tag.trim()) : [];
        
        return `
            <div class="noticia-card">
                <div class="noticia-header">
                    <h3>${noticia.titulo}</h3>
                    ${noticia.subtitulo ? `<p class="noticia-subtitulo">${noticia.subtitulo}</p>` : ''}
                </div>
                <div class="noticia-body">
                    <div class="noticia-meta">
                        <span><span class="categoria-badge ${categoriaClass}">${categoriaLabels[noticia.categoria] || noticia.categoria}</span></span>
                        <span>👤 ${noticia.autor}</span>
                        <span>📅 ${dataPub}</span>
                    </div>
                    <div class="noticia-conteudo">${noticia.conteudo}</div>
                    ${tags.length > 0 ? `
                        <div class="noticia-tags">
                            ${tags.map(tag => `<span>#${tag}</span>`).join('')}
                        </div>
                    ` : ''}
                    ${noticia.link ? `<div style="margin-top: 1rem;"><a href="${noticia.link}" target="_blank" style="color: var(--cor-primary);">🔗 Ver mais</a></div>` : ''}
                </div>
            </div>
        `;
    }).join('');
}

// ===== GERENCIAR IMAGENS DE PALESTRANTES =====
function initPalestrantesImagens() {
    const avatares = document.querySelectorAll('.palestrante-avatar');
    
    avatares.forEach(avatar => {
        const img = avatar.querySelector('img');
        const span = avatar.querySelector('span');
        
        if (img && span) {
            // Se a imagem não carregar, mostra o span com as iniciais
            img.addEventListener('error', function() {
                this.style.display = 'none';
                if (span) {
                    span.style.display = 'flex';
                }
            });
            
            // Se a imagem carregar com sucesso, garante que o span está oculto
            img.addEventListener('load', function() {
                if (span) {
                    span.style.display = 'none';
                }
            });
        }
    });
}

// ===== ANIMAÇÕES CSS ADICIONAIS (INJETADAS) =====
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(style);