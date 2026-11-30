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

function criarBotao(texto, classe) {
    const botao = criarElemento('button', classe, texto)
    botao.type = 'button'
    return botao
}

function buscarFilme(id) {
    for (let i = 0; i < filmes.length; i++) {
        if (filmes[i].id === id) {
            return filmes[i]
        }
    }
}

function buscarProduto(id) {
    for (let i = 0; i < produtos.length; i++) {
        if (produtos[i].id === id) {
            return produtos[i]
        }
    }
}

function criarMetadados(filme) {
    const meta = criarElemento('span', 'film-meta')
    const idade = criarElemento('span', 'rating rating-' + filme.idade, filme.idade)
    if (filme.idade === 'L') {
        idade.title = 'Classificação livre'
    } else {
        idade.title = 'Classificação ' + filme.idade + ' anos'
    }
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
    if (compra.sessao) {
        cinema.value = compra.sessao.cinema
    }

    function atualizarCinema() {
        const links = document.querySelectorAll('a[href^="./sessoes.html"]')
        for (let i = 0; i < links.length; i++) {
            const link = links[i]
            if (!link.closest('#unidades')) {
                const dadosLink = new URLSearchParams(link.search)
                dadosLink.set('cinema', cinema.value)
                link.href = './sessoes.html?' + dadosLink.toString()
            }
        }
    }
    cinema.addEventListener('change', atualizarCinema)
    atualizarCinema()
}

function marcarBotaoSelecionado(lista, botaoSelecionado) {
    const botoes = lista.querySelectorAll('button')
    for (let i = 0; i < botoes.length; i++) {
        botoes[i].setAttribute('aria-pressed', botoes[i] === botaoSelecionado)
    }
}

function iniciarSessoes() {
    const selectFilme = document.querySelector('#filme-select')
    const selectCinema = document.querySelector('#cinema-select')
    const listaDias = document.querySelector('#datas')
    const listaHorarios = document.querySelector('#horarios')
    const continuar = document.querySelector('#continuar')
    const sessaoSalva = compra.sessao
    const primeiroDia = codigoData(hoje)
    let dataPromocao = null
    let diaEscolhido = primeiroDia
    let horarioEscolhido = null

    if (parametros.get('promo') === 'segunda') {
        const diasAteSegunda = (1 - hoje.getDay() + 7) % 7
        dataPromocao = codigoData(diaDaProgramacao(diasAteSegunda))
        diaEscolhido = dataPromocao
    }

    for (let i = 0; i < filmes.length; i++) {
        const filme = filmes[i]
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
        const meta = document.querySelector('#filme-meta')
        meta.textContent = ''
        meta.appendChild(criarMetadados(filme))
        document.querySelector('#filme-sinopse').textContent = filme.sinopse
    }

    function atualizarHorarios() {
        listaHorarios.textContent = ''
        const filme = buscarFilme(selectFilme.value)
        let sala = filme.sala
        let horas = ['12:10', '15:30', '18:50', '22:10']
        let formato = '2D'

        if (selectCinema.value === 'parque') {
            sala++
            horas = ['10:45', '14:05', '17:25', '20:45']
        }
        if (filme.tem3D) {
            formato = '3D'
        }

        const horarios = [
            { hora: horas[0], sala, formato: '2D', idioma: 'Dublada' },
            { hora: horas[1], sala, formato, idioma: 'Dublada' },
            { hora: horas[2], sala, formato: '2D', idioma: 'Legendada' },
            { hora: horas[3], sala, formato, idioma: 'Legendada' }
        ]

        for (let i = 0; i < horarios.length; i++) {
            const horario = horarios[i]
            if (diaEscolhido === dataPromocao && horario.formato !== '2D') continue
            const botao = criarBotao(horario.hora, '')
            botao.appendChild(criarElemento('small', '', horario.formato + ' · ' + horario.idioma))
            botao.appendChild(criarElemento('small', '', 'Sala ' + horario.sala))
            const selecionado = horarioEscolhido !== null && horarioEscolhido.hora === horario.hora
            botao.setAttribute('aria-pressed', selecionado)
            botao.addEventListener('click', function () {
                horarioEscolhido = horario
                marcarBotaoSelecionado(listaHorarios, botao)
                continuar.disabled = false
            })
            listaHorarios.appendChild(botao)
        }
        continuar.disabled = !horarioEscolhido
    }

    for (let i = 0; i < 7; i++) {
        const data = diaDaProgramacao(i)
        const codigo = codigoData(data)
        let diaSemana = data.toLocaleDateString('pt-BR', { weekday: 'short' })
        if (i === 0) {
            diaSemana = 'Hoje'
        }
        const botao = criarBotao(diaSemana, '')
        botao.appendChild(criarElemento('small', '', dataCurta(codigo)))
        botao.setAttribute('aria-pressed', diaEscolhido === codigo)
        botao.addEventListener('click', function () {
            if (diaEscolhido === codigo) return
            diaEscolhido = codigo
            horarioEscolhido = null
            marcarBotaoSelecionado(listaDias, botao)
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
    if (tipo === 'meia') {
        return inteira / 2
    }
    return inteira
}

function quantidadeIngressos(pedido) {
    return pedido.ingressos.inteira + pedido.ingressos.meia
}

function totalIngressos(pedido) {
    let total = 0
    for (let i = 0; i < tipos.length; i++) {
        const id = tipos[i].id
        total += pedido.ingressos[id] * precoIngresso(pedido.sessao, id)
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

    for (let i = 0; i < fileiras.length; i++) {
        const fileira = fileiras[i]
        mapa.appendChild(criarElemento('span', 'row-label', fileira))
        for (let numero = 1; numero <= 10; numero++) {
            if (numero === 6) mapa.appendChild(criarElemento('span', 'seat-aisle'))
            const id = fileira + numero
            const botao = criarBotao(numero, 'seat')
            botao.disabled = ocupados.includes(id)
            let descricao = 'Assento ' + id
            if (botao.disabled) {
                descricao += ', ocupado'
                botao.classList.add('occupied')
            }
            botao.setAttribute('aria-label', descricao)
            const selecionado = compra.assentos.includes(id)
            if (selecionado) {
                botao.classList.add('selected')
            }
            botao.setAttribute('aria-pressed', selecionado)

            botao.addEventListener('click', function () {
                const indice = compra.assentos.indexOf(id)
                if (indice >= 0) {
                    compra.assentos.splice(indice, 1)
                    botao.classList.remove('selected')
                    botao.setAttribute('aria-pressed', false)
                } else {
                    compra.assentos.push(id)
                    botao.classList.add('selected')
                    botao.setAttribute('aria-pressed', true)
                }

                const ingressosExcedentes = quantidadeIngressos(compra) - compra.assentos.length
                for (let i = 0; i < ingressosExcedentes; i++) {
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
        for (let i = 0; i < controles.length; i++) {
            const controle = controles[i]
            const quantidade = compra.ingressos[controle.id]
            controle.quantidade.textContent = quantidade
            controle.diminuir.disabled = quantidade === 0
            controle.aumentar.disabled = faltam === 0
        }
        document.querySelector('#total-ingressos').textContent = formatarPreco(totalIngressos(compra))
        const aviso = document.querySelector('#ingressos-restantes')
        if (faltam > 0) {
            aviso.textContent = 'Faltam selecionar ' + faltam + ' ingresso(s).'
        } else {
            aviso.textContent = 'Todos os assentos têm ingresso.'
        }
        continuar.disabled = faltam !== 0
    }

    for (let i = 0; i < tipos.length; i++) {
        const tipo = tipos[i]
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

        controle.appendChild(diminuir)
        controle.appendChild(quantidade)
        controle.appendChild(aumentar)
        linha.appendChild(descricao)
        linha.appendChild(controle)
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
    for (let i = 0; i < sacola.length; i++) {
        const item = sacola[i]
        const produto = buscarProduto(item.id)
        total += produto.preco * item.quantidade
    }
    return total
}

function buscarPosicaoNaSacola(id) {
    for (let i = 0; i < compra.sacola.length; i++) {
        if (compra.sacola[i].id === id) {
            return i
        }
    }
    return -1
}

function adicionarItem(evento) {
    const botao = evento.currentTarget
    const id = botao.dataset.id
    const posicao = buscarPosicaoNaSacola(id)
    if (posicao >= 0) {
        compra.sacola[posicao].quantidade++
    } else {
        compra.sacola.push({ id, quantidade: 1 })
    }
    salvarCompra()
    atualizarSacola()
}

function atualizarSacola() {
    const lista = document.querySelector('#itens-sacola')
    const sacola = compra.sacola
    lista.textContent = ''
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
            if (item.quantidade === 0) {
                sacola.splice(i, 1)
            }
            salvarCompra()
            atualizarSacola()
            const botoes = lista.querySelectorAll('button')
            if (botoes.length > 0) {
                botoes[Math.min(i, botoes.length - 1)].focus()
            }
        })
        linha.appendChild(botao)
        lista.appendChild(linha)
    }
    document.querySelector('#subtotal-produtos').textContent = formatarPreco(totalBomboniere(sacola))
    const continuar = document.querySelector('#continuar-cardapio')
    if (continuar) {
        continuar.textContent = 'Continuar'
        if (sacola.length === 0) {
            continuar.textContent = 'Continuar sem produtos'
        }
    }

    const botoes = document.querySelectorAll('.add-item')
    for (let i = 0; i < botoes.length; i++) {
        const botao = botoes[i]
        const posicao = buscarPosicaoNaSacola(botao.dataset.id)
        if (posicao >= 0) {
            botao.textContent = 'Adicionar · ' + sacola[posicao].quantidade + ' na sacola'
        } else {
            botao.textContent = 'Adicionar'
        }
    }
}

function compraPronta() {
    return compra.sessao && compra.sessao.data >= codigoData(hoje) &&
        compra.assentos.length > 0 && quantidadeIngressos(compra) === compra.assentos.length
}

function iniciarCardapio() {
    const lista = document.querySelector('#produtos')
    for (let i = 0; i < produtos.length; i++) {
        lista.appendChild(criarCardProduto(produtos[i]))
    }

    if (compraPronta()) {
        const voltar = criarElemento('a', 'btn btn-outline', 'Voltar')
        voltar.href = './ingressos.html'
        const continuar = criarElemento('a', 'btn btn-primary', 'Continuar')
        continuar.href = './login.html'
        continuar.id = 'continuar-cardapio'
        const acoes = document.querySelector('#acoes-cardapio')
        acoes.textContent = ''
        acoes.appendChild(voltar)
        acoes.appendChild(continuar)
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
            if (senha.value === confirmacao.value) {
                confirmacao.setCustomValidity('')
            } else {
                confirmacao.setCustomValidity('As senhas precisam ser iguais.')
            }
        }

        senha.addEventListener('input', validarConfirmacao)
        confirmacao.addEventListener('input', validarConfirmacao)
        telefone.addEventListener('input', function () {
            const digitos = telefone.value.replace(/\D/g, '')
            if (digitos.length >= 10) {
                telefone.setCustomValidity('')
            } else {
                telefone.setCustomValidity('Informe o telefone com DDD.')
            }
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
            if (mostrarSenha.checked) {
                senha.type = 'text'
            } else {
                senha.type = 'password'
            }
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
    const linha = criarElemento('div', 'summary-line')
    if (classe) {
        linha.classList.add(classe)
    }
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

    for (let i = 0; i < tipos.length; i++) {
        const tipo = tipos[i]
        const quantidade = pedido.ingressos[tipo.id]
        if (quantidade) {
            adicionarLinha(resumo, quantidade + ' × ' + tipo.nome, formatarPreco(quantidade * precoIngresso(sessao, tipo.id)))
        }
    }
    if (pedido.sacola.length === 0) adicionarLinha(resumo, 'Bomboniere', 'Sem produtos')
    for (let i = 0; i < pedido.sacola.length; i++) {
        const item = pedido.sacola[i]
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
        if (digitos.length > 2) {
            validade.value = digitos.slice(0, 2) + '/' + digitos.slice(2)
        } else {
            validade.value = digitos
        }
    })

    function atualizarPagamento() {
        const forma = form.querySelector('input[name="pagamento"]:checked').value
        cartao.hidden = forma !== 'cartao'
        cartao.disabled = cartao.hidden
    }

    if (compra.formaPagamento === 'cartao') {
        form.querySelector('input[value="cartao"]').checked = true
    }
    const opcoes = form.querySelectorAll('input[name="pagamento"]')
    for (let i = 0; i < opcoes.length; i++) {
        const opcao = opcoes[i]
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
