const filmes = [
    { id: 'interestelar', nome: 'Interestelar', ano: 2014, idade: '10', duracao: '2h 49min', genero: 'Ficção científica', sala: 1, sinopse: 'Com as plantações da Terra ameaçadas, o ex-piloto Cooper deixa a família para conduzir uma missão espacial. A tripulação atravessa um buraco de minhoca em busca de um planeta onde a humanidade possa viver.' },
    { id: 'batman', nome: 'Batman', ano: 2022, idade: '14', duracao: '2h 56min', genero: 'Ação', sala: 2, sinopse: 'O Charada começa a atacar figuras influentes de Gotham. Para decifrar suas pistas, Batman investiga a corrupção da cidade e acaba descobrindo ligações com a própria família.' },
    { id: 'robo-selvagem', nome: 'Robô Selvagem', ano: 2024, idade: 'L', duracao: '1h 42min', genero: 'Animação', sala: 3, tem3D: true, sinopse: 'Roz, uma robô que naufraga em uma ilha, aprende a conviver com os animais locais. Quando encontra um filhote de ganso órfão, ela assume a tarefa de criá-lo e prepará-lo para a migração.' },
    { id: 'ford-vs-ferrari', nome: 'Ford vs Ferrari', ano: 2019, idade: '12', duracao: '2h 35min', genero: 'Drama', sala: 4, sinopse: 'O projetista Carroll Shelby e o piloto Ken Miles precisam construir um carro capaz de desafiar a Ferrari nas 24 Horas de Le Mans, em 1966.' },
    { id: 'la-la-land', nome: 'La La Land: Cantando Estações', ano: 2016, idade: '12', duracao: '2h 08min', genero: 'Musical', estreia: true },
    { id: 'o-farol', nome: 'O Farol', ano: 2019, idade: '16', duracao: '1h 49min', genero: 'Suspense', estreia: true },
    { id: 'duna-parte-dois', nome: 'Duna: Parte Dois', ano: 2024, idade: '14', duracao: '2h 46min', genero: 'Ficção científica', estreia: true }
]

const cinemas = {
    centro: 'Quinteto Shopping Central',
    parque: 'Quinteto Parque Shopping'
}

const produtos = [
    { id: 'pipoca-p', nome: 'Pipoca pequena', descricao: 'Pipoca salgada em porção individual de 45 g.', preco: 14 },
    { id: 'pipoca-m', nome: 'Pipoca média', descricao: 'Pipoca salgada em porção de 80 g.', preco: 19 },
    { id: 'pipoca-g', nome: 'Pipoca grande', descricao: 'Balde com 130 g de pipoca salgada.', preco: 24 },
    { id: 'refrigerante', nome: 'Refrigerante', descricao: 'Refrigerante de cola com gelo, 500 ml.', preco: 12 },
    { id: 'chocolate', nome: 'Chocolate', descricao: 'Barra de chocolate ao leite, 80 g.', preco: 10 },
    { id: 'nachos', nome: 'Nachos', descricao: 'Tortilhas crocantes com molho de queijo.', preco: 21 },
    { id: 'combo-individual', nome: 'Combo individual', descricao: 'Pipoca pequena e um refrigerante de 500 ml.', preco: 23 },
    { id: 'combo-casal', nome: 'Combo casal', descricao: 'Pipoca grande e dois refrigerantes de 500 ml.', preco: 42 },
    { id: 'combo-familia', nome: 'Combo família', descricao: 'Duas pipocas grandes, três refrigerantes de 500 ml e um chocolate.', preco: 79 }
]

const tipos = [
    { id: 'inteira', nome: 'Ingresso inteiro' },
    { id: 'meia', nome: 'Meia-entrada' }
]

const pastaImagens = './src/assets/images/'
const pagina = document.body.dataset.page
const parametros = new URLSearchParams(window.location.search)
const hoje = new Date()

function lerDados(chave) {
    try {
        return JSON.parse(localStorage.getItem(chave))
    } catch {
        return null
    }
}

const compra = lerDados('cineQuintetoCompra') || {
    sessao: null,
    assentos: [],
    ingressos: { inteira: 0, meia: 0 },
    sacola: [],
    identificado: false
}

if (compra.sessao && !buscarFilme(compra.sessao.filme)) {
    compra.sessao = null
    compra.assentos = []
    compra.ingressos = { inteira: 0, meia: 0 }
    compra.identificado = false
    salvarCompra()
}

function salvarCompra() {
    localStorage.setItem('cineQuintetoCompra', JSON.stringify(compra))
}

function lerSacola() {
    return compra.sacola
}

function salvarSacola(sacola) {
    compra.sacola = sacola
    salvarCompra()
}

function formatarPreco(valor) {
    return 'R$ ' + valor.toFixed(2).replace('.', ',')
}

function criarElemento(tag, classe, texto) {
    const elemento = document.createElement(tag)
    if (classe) elemento.className = classe
    if (texto !== undefined) elemento.textContent = texto
    return elemento
}

function criarImagem(pasta, id, classe) {
    const imagem = criarElemento('img', classe)
    imagem.src = pastaImagens + pasta + '/' + id + '.jpg'
    imagem.alt = ''
    return imagem
}

function criarLink(texto, endereco, classe) {
    const link = criarElemento('a', classe, texto)
    link.href = './' + endereco
    return link
}

function criarBotao(texto, classe) {
    const botao = criarElemento('button', classe, texto)
    botao.type = 'button'
    return botao
}

function buscarFilme(id) {
    for (const filme of filmes) {
        if (filme.id === id) return filme
    }
}

function buscarProduto(id) {
    for (const produto of produtos) {
        if (produto.id === id) return produto
    }
}

function criarMetadados(filme) {
    const meta = criarElemento('span', 'film-meta')
    const idade = criarElemento('span', 'rating rating-' + filme.idade, filme.idade)
    idade.title = filme.idade === 'L' ? 'Classificação livre' : 'Classificação ' + filme.idade + ' anos'
    meta.appendChild(idade)
    meta.appendChild(criarElemento('span', '', filme.ano + ' · ' + filme.genero + ' · ' + filme.duracao))
    return meta
}

function diaDaProgramacao(dias) {
    return new Date(hoje.getFullYear(), hoje.getMonth(), hoje.getDate() + dias, 12)
}

function codigoData(data) {
    const mes = String(data.getMonth() + 1).padStart(2, '0')
    const dia = String(data.getDate()).padStart(2, '0')
    return data.getFullYear() + '-' + mes + '-' + dia
}

function dataCurta(codigo) {
    return codigo.slice(8, 10) + '/' + codigo.slice(5, 7)
}

function dataCompleta(codigo) {
    return dataCurta(codigo) + '/' + codigo.slice(0, 4)
}

function criarCardProduto(produto) {
    const card = criarElemento('article', 'records-card')
    const imagem = criarImagem('combos', produto.id, 'product-image')
    imagem.loading = 'lazy'
    card.appendChild(imagem)
    const corpo = criarElemento('div', 'card-body')
    corpo.appendChild(criarElemento('h3', '', produto.nome))
    corpo.appendChild(criarElemento('p', '', produto.descricao))
    corpo.appendChild(criarElemento('p', 'price', formatarPreco(produto.preco)))
    const botao = criarBotao('Adicionar', 'btn btn-outline add-item')
    botao.dataset.id = produto.id
    botao.setAttribute('aria-label', 'Adicionar ' + produto.nome)
    botao.addEventListener('click', adicionarItem)
    corpo.appendChild(botao)
    card.appendChild(corpo)
    return card
}

function iniciarHome() {
    const cinema = document.querySelector('#cinema-inicio')
    if (compra.sessao) cinema.value = compra.sessao.cinema
    function atualizarCinema() {
        const links = document.querySelectorAll('a[href^="./sessoes.html"]')
        for (const link of links) {
            if (link.closest('#unidades')) continue
            const destino = new URL(link.href)
            destino.searchParams.set('cinema', cinema.value)
            link.setAttribute('href', './sessoes.html' + destino.search)
        }
    }
    cinema.addEventListener('change', atualizarCinema)
    atualizarCinema()
}

function iniciarSessoes() {
    const selectFilme = document.querySelector('#filme-select')
    const selectCinema = document.querySelector('#cinema-select')
    const listaDias = document.querySelector('#datas')
    const listaHorarios = document.querySelector('#horarios')
    const continuar = document.querySelector('#continuar')
    const sessaoSalva = compra.sessao
    const primeiroDia = codigoData(hoje)
    const diasAteSegunda = (1 - hoje.getDay() + 7) % 7
    const dataPromocao = parametros.get('promo') === 'segunda' ? codigoData(diaDaProgramacao(diasAteSegunda)) : null
    let diaEscolhido = dataPromocao || primeiroDia
    let horarioEscolhido = null

    for (const filme of filmes) {
        if (!filme.estreia) {
            const opcao = criarElemento('option', '', filme.nome)
            opcao.value = filme.id
            selectFilme.appendChild(opcao)
        }
    }

    const filmeDaUrl = buscarFilme(parametros.get('filme'))
    if (filmeDaUrl && !filmeDaUrl.estreia) {
        selectFilme.value = filmeDaUrl.id
    } else if (sessaoSalva) {
        selectFilme.value = sessaoSalva.filme
    }

    const cinemaDaUrl = parametros.get('cinema')
    if (cinemaDaUrl === 'centro' || cinemaDaUrl === 'parque') {
        selectCinema.value = cinemaDaUrl
    } else if (sessaoSalva) {
        selectCinema.value = sessaoSalva.cinema
    }

    if (sessaoSalva && sessaoSalva.data >= primeiroDia && sessaoSalva.data <= codigoData(diaDaProgramacao(6)) &&
        (!dataPromocao || (sessaoSalva.data === dataPromocao && sessaoSalva.formato === '2D'))) {
        diaEscolhido = sessaoSalva.data
        if (sessaoSalva.filme === selectFilme.value && sessaoSalva.cinema === selectCinema.value) {
            horarioEscolhido = sessaoSalva
        }
    }

    function atualizarFilme() {
        const filme = buscarFilme(selectFilme.value)
        const poster = document.querySelector('#filme-poster')
        poster.src = pastaImagens + 'filmes/' + filme.id + '.jpg'
        poster.alt = 'Pôster de ' + filme.nome
        poster.hidden = false
        document.querySelector('#filme-nome').textContent = filme.nome
        document.querySelector('#filme-meta').replaceChildren(criarMetadados(filme))
        document.querySelector('#filme-sinopse').textContent = filme.sinopse
    }

    function atualizarHorarios() {
        listaHorarios.replaceChildren()
        const central = selectCinema.value === 'centro'
        const filme = buscarFilme(selectFilme.value)
        const sala = central ? filme.sala : filme.sala + 1
        const formato = filme.tem3D ? '3D' : '2D'
        const horarios = [
            { hora: central ? '12:10' : '10:45', sala, formato: '2D', idioma: 'Dublada' },
            { hora: central ? '15:30' : '14:05', sala, formato, idioma: 'Dublada' },
            { hora: central ? '18:50' : '17:25', sala, formato: '2D', idioma: 'Legendada' },
            { hora: central ? '22:10' : '20:45', sala, formato, idioma: 'Legendada' }
        ]

        for (const horario of horarios) {
            if (diaEscolhido === dataPromocao && horario.formato !== '2D') continue
            const botao = criarBotao(horario.hora, '')
            botao.appendChild(criarElemento('small', '', horario.formato + ' · ' + horario.idioma))
            botao.appendChild(criarElemento('small', '', 'Sala ' + horario.sala))
            botao.setAttribute('aria-pressed', Boolean(horarioEscolhido && horarioEscolhido.hora === horario.hora))
            botao.addEventListener('click', function () {
                horarioEscolhido = horario
                for (const item of listaHorarios.querySelectorAll('button')) {
                    item.setAttribute('aria-pressed', item === botao)
                }
                continuar.disabled = false
            })
            listaHorarios.appendChild(botao)
        }
        continuar.disabled = !horarioEscolhido
    }

    for (let i = 0; i < 7; i++) {
        const data = diaDaProgramacao(i)
        const codigo = codigoData(data)
        const diaSemana = data.toLocaleDateString('pt-BR', { weekday: 'short' })
        const botao = criarBotao(i === 0 ? 'Hoje' : diaSemana, '')
        botao.appendChild(criarElemento('small', '', dataCurta(codigo)))
        botao.setAttribute('aria-pressed', diaEscolhido === codigo)
        botao.addEventListener('click', function () {
            if (diaEscolhido === codigo) return
            diaEscolhido = codigo
            horarioEscolhido = null
            for (const item of listaDias.querySelectorAll('button')) {
                item.setAttribute('aria-pressed', item === botao)
            }
            atualizarHorarios()
        })
        listaDias.appendChild(botao)
    }

    selectFilme.addEventListener('change', function () {
        horarioEscolhido = null
        atualizarFilme()
        atualizarHorarios()
    })
    selectCinema.addEventListener('change', function () {
        horarioEscolhido = null
        atualizarHorarios()
    })
    continuar.addEventListener('click', function () {
        if (!horarioEscolhido) return
        const mesmaSessao = sessaoSalva && sessaoSalva.filme === selectFilme.value &&
            sessaoSalva.cinema === selectCinema.value && sessaoSalva.data === diaEscolhido &&
            sessaoSalva.hora === horarioEscolhido.hora

        if (!mesmaSessao) {
            compra.assentos = []
            compra.ingressos = { inteira: 0, meia: 0 }
        }

        compra.sessao = {
            filme: selectFilme.value,
            cinema: selectCinema.value,
            data: diaEscolhido,
            hora: horarioEscolhido.hora,
            sala: horarioEscolhido.sala,
            formato: horarioEscolhido.formato,
            idioma: horarioEscolhido.idioma
        }
        salvarCompra()
        window.location.href = './assentos.html'
    })

    atualizarFilme()
    atualizarHorarios()
}

function precoInteira(sessao) {
    const segunda = new Date(sessao.data + 'T12:00:00').getDay() === 1
    if (sessao.formato === '3D') return 36
    if (segunda) return 24
    return 30
}

function precoIngresso(sessao, tipo) {
    const inteira = precoInteira(sessao)
    return tipo === 'meia' ? inteira / 2 : inteira
}

function quantidadeIngressos(pedido) {
    return pedido.ingressos.inteira + pedido.ingressos.meia
}

function totalIngressos(pedido) {
    let total = 0
    for (const tipo of tipos) {
        total += pedido.ingressos[tipo.id] * precoIngresso(pedido.sessao, tipo.id)
    }
    return total
}

function preencherSessao() {
    const resumo = document.querySelector('.session-summary')
    const sessao = compra.sessao
    const filme = buscarFilme(sessao.filme)
    resumo.appendChild(criarElemento('strong', '', filme.nome))
    resumo.appendChild(criarElemento('p', '', cinemas[sessao.cinema]))
    resumo.appendChild(criarElemento('p', '', dataCompleta(sessao.data) + ' · ' + sessao.hora + ' · Sala ' + sessao.sala))
    resumo.appendChild(criarElemento('p', '', sessao.formato + ' · ' + sessao.idioma))
}

function iniciarAssentos() {
    const mapa = document.querySelector('#assentos')
    const continuar = document.querySelector('#continuar')
    const ocupados = ['A3', 'A4', 'B8', 'C4', 'C5', 'C6', 'D8', 'E2', 'E3', 'F6']
    const fileiras = ['A', 'B', 'C', 'D', 'E', 'F']

    function atualizarAssentos() {
        const quantidade = compra.assentos.length
        document.querySelector('#assentos-escolhidos').textContent = compra.assentos.join(', ') || 'Nenhum'
        document.querySelector('#quantidade-assentos').textContent = quantidade
        document.querySelector('#total-assentos').textContent = formatarPreco(quantidade * precoInteira(compra.sessao))
        continuar.disabled = quantidade === 0
    }

    for (const fileira of fileiras) {
        mapa.appendChild(criarElemento('span', 'row-label', fileira))
        for (let numero = 1; numero <= 10; numero++) {
            if (numero === 6) mapa.appendChild(criarElemento('span', 'seat-aisle'))
            const id = fileira + numero
            const botao = criarBotao(numero, 'seat')
            botao.disabled = ocupados.includes(id)
            botao.setAttribute('aria-label', 'Assento ' + id + (botao.disabled ? ', ocupado' : ''))
            botao.classList.toggle('occupied', botao.disabled)
            botao.classList.toggle('selected', compra.assentos.includes(id))
            botao.setAttribute('aria-pressed', compra.assentos.includes(id))

            botao.addEventListener('click', function () {
                const indice = compra.assentos.indexOf(id)
                if (indice >= 0) {
                    compra.assentos.splice(indice, 1)
                } else {
                    compra.assentos.push(id)
                }
                const selecionado = compra.assentos.includes(id)
                botao.classList.toggle('selected', selecionado)
                botao.setAttribute('aria-pressed', selecionado)

                while (quantidadeIngressos(compra) > compra.assentos.length) {
                    if (compra.ingressos.inteira > 0) {
                        compra.ingressos.inteira--
                    } else {
                        compra.ingressos.meia--
                    }
                }

                salvarCompra()
                atualizarAssentos()
            })
            mapa.appendChild(botao)
        }
    }

    continuar.addEventListener('click', function () {
        window.location.href = './ingressos.html'
    })
    preencherSessao()
    atualizarAssentos()
}

function iniciarIngressos() {
    const opcoes = document.querySelector('#tipos-ingresso')
    const continuar = document.querySelector('#continuar')
    const maximo = compra.assentos.length
    const controles = []

    function atualizarIngressos() {
        const faltam = maximo - quantidadeIngressos(compra)
        for (const controle of controles) {
            const quantidade = compra.ingressos[controle.id]
            controle.quantidade.textContent = quantidade
            controle.diminuir.disabled = quantidade === 0
            controle.aumentar.disabled = faltam === 0
        }
        document.querySelector('#total-ingressos').textContent = formatarPreco(totalIngressos(compra))
        document.querySelector('#ingressos-restantes').textContent = faltam > 0 ? 'Faltam selecionar ' + faltam + ' ingresso(s).' : 'Todos os assentos têm ingresso.'
        continuar.disabled = faltam !== 0
    }

    for (const tipo of tipos) {
        const linha = criarElemento('div', 'ticket-option')
        const descricao = criarElemento('div', '')
        descricao.appendChild(criarElemento('strong', '', tipo.nome))
        descricao.appendChild(criarElemento('p', '', formatarPreco(precoIngresso(compra.sessao, tipo.id)) + ' por ingresso'))
        const controle = criarElemento('div', 'stepper')
        const diminuir = criarBotao('−', '')
        const aumentar = criarBotao('+', '')
        const quantidade = criarElemento('span', '', '0')
        diminuir.setAttribute('aria-label', 'Diminuir ' + tipo.nome)
        aumentar.setAttribute('aria-label', 'Aumentar ' + tipo.nome)
        quantidade.setAttribute('aria-live', 'polite')

        diminuir.addEventListener('click', function () {
            compra.ingressos[tipo.id]--
            salvarCompra()
            atualizarIngressos()
        })
        aumentar.addEventListener('click', function () {
            compra.ingressos[tipo.id]++
            salvarCompra()
            atualizarIngressos()
        })

        controle.append(diminuir, quantidade, aumentar)
        linha.append(descricao, controle)
        opcoes.appendChild(linha)
        controles.push({ id: tipo.id, quantidade, diminuir, aumentar })
    }

    continuar.addEventListener('click', function () {
        window.location.href = './cardapio.html'
    })
    document.querySelector('#assentos-escolhidos').textContent = compra.assentos.join(', ')
    preencherSessao()
    atualizarIngressos()
}

function totalBomboniere(sacola) {
    let total = 0
    for (const item of sacola) {
        total += buscarProduto(item.id).preco * item.quantidade
    }
    return total
}

function adicionarItem(evento) {
    const botao = evento.currentTarget
    const sacola = lerSacola()
    const id = botao.dataset.id
    for (const item of sacola) {
        if (item.id === id) {
            item.quantidade++
            salvarSacola(sacola)
            atualizarSacola()
            return
        }
    }
    sacola.push({ id, quantidade: 1 })
    salvarSacola(sacola)
    atualizarSacola()
}

function atualizarSacola() {
    const lista = document.querySelector('#itens-sacola')
    const sacola = lerSacola()
    lista.replaceChildren()
    if (sacola.length === 0) {
        lista.appendChild(criarElemento('p', 'form-note', 'Sua sacola está vazia.'))
    }
    for (let i = 0; i < sacola.length; i++) {
        const item = sacola[i]
        const produto = buscarProduto(item.id)
        const linha = criarElemento('div', 'cart-row')
        linha.appendChild(criarElemento('span', '', item.quantidade + ' × ' + produto.nome))
        const botao = criarBotao('Remover', '')
        botao.setAttribute('aria-label', 'Remover uma unidade de ' + produto.nome)
        botao.addEventListener('click', function () {
            item.quantidade--
            if (item.quantidade === 0) sacola.splice(i, 1)
            salvarSacola(sacola)
            atualizarSacola()
            const botoes = lista.querySelectorAll('button')
            if (botoes.length) botoes[Math.min(i, botoes.length - 1)].focus()
        })
        linha.appendChild(botao)
        lista.appendChild(linha)
    }
    document.querySelector('#subtotal-produtos').textContent = formatarPreco(totalBomboniere(sacola))
    const continuar = document.querySelector('#continuar-cardapio')
    if (continuar) continuar.textContent = sacola.length ? 'Continuar' : 'Continuar sem produtos'
    for (const botao of document.querySelectorAll('.add-item')) {
        let quantidade = 0
        for (const item of sacola) {
            if (item.id === botao.dataset.id) quantidade = item.quantidade
        }
        botao.textContent = quantidade > 0 ? 'Adicionar · ' + quantidade + ' na sacola' : 'Adicionar'
    }
}

function compraPronta() {
    return compra.sessao && compra.sessao.data >= codigoData(hoje) &&
        compra.assentos.length > 0 && quantidadeIngressos(compra) === compra.assentos.length
}

function iniciarCardapio() {
    const lista = document.querySelector('#produtos')
    for (const produto of produtos) {
        lista.appendChild(criarCardProduto(produto))
    }

    if (compraPronta()) {
        const continuar = criarLink('Continuar', 'login.html', 'btn btn-primary')
        continuar.id = 'continuar-cardapio'
        document.querySelector('#acoes-cardapio').replaceChildren(
            criarLink('Voltar', 'ingressos.html', 'btn btn-outline'),
            continuar
        )
    }
    atualizarSacola()
}

function iniciarIdentificacao() {
    const registro = document.querySelector('#registro')
    const login = document.querySelector('#login-form')
    const mensagem = document.querySelector('#login-message')

    if (registro) {
        const nascimento = document.querySelector('#nascimento')
        const senha = document.querySelector('#senha')
        const confirmacao = document.querySelector('#confirmacao-senha')
        const telefone = document.querySelector('#telefone')
        nascimento.max = codigoData(hoje)

        function validarConfirmacao() {
            const coincidem = senha.value === confirmacao.value
            confirmacao.setCustomValidity(coincidem ? '' : 'As senhas precisam ser iguais.')
        }

        senha.addEventListener('input', validarConfirmacao)
        confirmacao.addEventListener('input', validarConfirmacao)
        telefone.addEventListener('input', function () {
            const digitos = telefone.value.replace(/\D/g, '')
            telefone.setCustomValidity(digitos.length >= 10 ? '' : 'Informe o telefone com DDD.')
        })
        registro.addEventListener('submit', function (evento) {
            evento.preventDefault()
            validarConfirmacao()
            if (!registro.reportValidity()) return
            registro.reset()
            mensagem.textContent = 'Formulário validado. Volte ao login para continuar.'
        })
    }

    if (login) {
        const visitante = document.querySelector('#guest')
        const senha = document.querySelector('#senha')
        const mostrarSenha = document.querySelector('#mostrar-senha')
        mostrarSenha.addEventListener('change', function () {
            senha.type = mostrarSenha.checked ? 'text' : 'password'
        })

        if (compraPronta()) visitante.href = './pagamento.html'
        visitante.addEventListener('click', function () {
            if (!compraPronta()) return
            compra.identificado = true
            salvarCompra()
        })
        login.addEventListener('submit', function (evento) {
            evento.preventDefault()
            login.reset()
            senha.type = 'password'
            if (compraPronta()) {
                compra.identificado = true
                salvarCompra()
                window.location.href = './pagamento.html'
            } else {
                mensagem.textContent = 'Escolha uma sessão para começar a compra.'
            }
        })
    }
}

function adicionarLinha(resumo, rotulo, valor, classe) {
    const linha = criarElemento('div', 'summary-line' + (classe ? ' ' + classe : ''))
    linha.appendChild(criarElemento('span', '', rotulo))
    linha.appendChild(criarElemento('strong', '', valor))
    resumo.appendChild(linha)
}

function mostrarResumo(pedido) {
    const resumo = document.querySelector('#resumo-pedido')
    const sessao = pedido.sessao
    const filme = buscarFilme(sessao.filme)
    const capa = criarElemento('div', 'order-film')
    capa.appendChild(criarImagem('filmes', filme.id))
    capa.appendChild(criarElemento('h3', '', filme.nome))
    resumo.appendChild(capa)
    adicionarLinha(resumo, 'Cinema', cinemas[sessao.cinema])
    adicionarLinha(resumo, 'Data e horário', dataCompleta(sessao.data) + ' às ' + sessao.hora)
    adicionarLinha(resumo, 'Sala e formato', sessao.sala + ' · ' + sessao.formato + ' · ' + sessao.idioma)
    adicionarLinha(resumo, 'Assentos', pedido.assentos.join(', '))
    adicionarLinha(resumo, 'Ingressos', quantidadeIngressos(pedido))

    for (const tipo of tipos) {
        const quantidade = pedido.ingressos[tipo.id]
        if (quantidade) {
            adicionarLinha(resumo, quantidade + ' × ' + tipo.nome, formatarPreco(quantidade * precoIngresso(sessao, tipo.id)))
        }
    }
    if (pedido.sacola.length === 0) adicionarLinha(resumo, 'Bomboniere', 'Sem produtos')
    for (const item of pedido.sacola) {
        const produto = buscarProduto(item.id)
        adicionarLinha(resumo, item.quantidade + ' × ' + produto.nome, formatarPreco(produto.preco * item.quantidade))
    }
    const ingressos = totalIngressos(pedido)
    const bomboniere = totalBomboniere(pedido.sacola)
    adicionarLinha(resumo, 'Subtotal dos ingressos', formatarPreco(ingressos))
    adicionarLinha(resumo, 'Subtotal da bomboniere', formatarPreco(bomboniere))
    adicionarLinha(resumo, 'Valor total', formatarPreco(ingressos + bomboniere), 'summary-total')
}

function iniciarPagamento() {
    const form = document.querySelector('#checkout-form')
    const cartao = document.querySelector('#campos-cartao')
    const validade = document.querySelector('#validade-cartao')

    validade.addEventListener('input', function () {
        const digitos = validade.value.replace(/\D/g, '').slice(0, 4)
        validade.value = digitos.length > 2 ? digitos.slice(0, 2) + '/' + digitos.slice(2) : digitos
    })

    function atualizarPagamento() {
        const forma = form.querySelector('input[name="pagamento"]:checked').value
        cartao.hidden = forma !== 'cartao'
        cartao.disabled = cartao.hidden
    }

    if (compra.formaPagamento === 'cartao') {
        form.querySelector('input[value="cartao"]').checked = true
    }
    for (const opcao of form.querySelectorAll('input[name="pagamento"]')) {
        opcao.addEventListener('change', function () {
            compra.formaPagamento = opcao.value
            salvarCompra()
            atualizarPagamento()
        })
    }
    form.addEventListener('submit', function (evento) {
        evento.preventDefault()
        const botao = form.querySelector('button[type="submit"]')
        botao.disabled = true
        const pedido = {
            numero: 'CQ-' + Date.now().toString(36).toUpperCase(),
            sessao: compra.sessao,
            assentos: compra.assentos,
            ingressos: compra.ingressos,
            sacola: compra.sacola
        }
        localStorage.setItem('cineQuintetoPedido', JSON.stringify(pedido))
        localStorage.removeItem('cineQuintetoCompra')
        form.reset()
        window.location.replace('./confirmacao.html')
    })
    mostrarResumo(compra)
    atualizarPagamento()
}

if (pagina === 'inicio') iniciarHome()
if (pagina === 'sessoes') iniciarSessoes()
if (pagina === 'cardapio') iniciarCardapio()
if (pagina === 'login' || pagina === 'cadastro') iniciarIdentificacao()

if (pagina === 'assentos' || pagina === 'ingressos' || pagina === 'pagamento') {
    if (!compra.sessao || compra.sessao.data < codigoData(hoje)) {
        window.location.replace('./sessoes.html')
    } else if (pagina === 'assentos') {
        iniciarAssentos()
    } else if (!compra.assentos.length) {
        window.location.replace('./assentos.html')
    } else if (pagina === 'ingressos') {
        iniciarIngressos()
    } else if (!compraPronta()) {
        window.location.replace('./ingressos.html')
    } else if (!compra.identificado) {
        window.location.replace('./login.html')
    } else {
        iniciarPagamento()
    }
}

if (pagina === 'confirmacao') {
    const pedido = lerDados('cineQuintetoPedido')
    if (pedido && buscarFilme(pedido.sessao.filme)) {
        document.querySelector('#numero-pedido').textContent = 'Pedido ' + pedido.numero
        mostrarResumo(pedido)
        document.querySelector('#imprimir-ingresso').addEventListener('click', function () {
            window.print()
        })
    } else {
        window.location.replace('./index.html')
    }
}

window.addEventListener('pageshow', function (evento) {
    if (evento.persisted) window.location.reload()
})
