/**
 * registry.ts: o catálogo de componentes e a resposta para "isto está aqui?".
 *
 * POR QUE EXISTE
 * --------------
 * O instalador passou de meio gigabyte porque carrega tudo. A saída é o usuário
 * baixar depois o que for usar, e aí nasce um estado que antes não existia: uma
 * AURORA instalada onde o GTKWave pode não estar. Tudo que chama ferramenta
 * precisa saber disso, e "tudo" aqui inclui os botões, as APIs de automação, a
 * Aurora Intelligence e os servidores de linguagem.
 *
 * A REGRA QUE SUSTENTA O RESTO
 * ----------------------------
 * A verificação NÃO é espalhada por quem chama. Ela mora onde já existe um
 * ponto obrigatório de passagem: `main/compile/binary_allowlist.js`. Todo
 * caminho que executa uma ferramenta já pede licença ali antes de nascer o
 * processo, e todo caminho já sabe lidar com licença negada. Ligando a ausência
 * de componente a esse mesmo veredito, um caminho novo criado amanhã fica
 * protegido sem ninguém lembrar de protegê-lo. O contrário, uma checagem por
 * chamador, é a forma conhecida de aparecer o furo: basta um chamador novo.
 *
 * PRESENÇA SE LÊ DO DISCO, NÃO SE GUARDA
 * --------------------------------------
 * Cada componente tem uma sentinela, o mesmo arquivo que o instalador dele usa
 * como prova de instalação. A presença é lida do disco, com uma memória de
 * poucos segundos apenas para não repetir `existsSync` dentro de um mesmo laço
 * de compilação. Guardar um booleano no boot seria errado nos dois sentidos: o
 * componente baixado durante a sessão continuaria invisível, e o componente
 * apagado com o aplicativo aberto continuaria "presente" até fechar.
 *
 * O QUE FICA NO INSTALADOR, E O QUE NÃO FICA
 * ------------------------------------------
 * Só os compiladores do YANC, que não chegam a dois megabytes e são o SAPHO em si.
 *
 * A cadeia de compilação NÃO fica, e essa é a decisão que sustenta a ideia
 * inteira: ela sozinha são 272 MB de download e 955 MB em disco, mais da
 * metade do instalador. Mantê-la dentro seria o mesmo que não ter
 * componentizado nada.
 *
 * O preço disso é honesto e precisa ser dito: numa máquina recém-instalada não
 * se compila até esse download terminar. Quem tenta é barrado pelo portão, com
 * a frase que diz o que baixar, e não com um erro de ferramenta não encontrada.
 *
 * `essencial` marca o que não pode ser removido. `requerParaCompilar` marca o
 * que a AURORA precisa para compilar qualquer coisa, e é o que faz a interface
 * tratar a ausência dele como assunto urgente em vez de recurso a menos. As
 * duas coisas eram uma só antes, e confundi-las foi o que quase deixou 955 MB
 * presos dentro do instalador.
 *
 * O PRÓXIMO CORTE
 * ---------------
 * A cadeia é hoje um pacote só, e não precisaria ser. Icarus, que é o que
 * simula, é pequeno; o volume está no mingw (g++, perl, cabeçalhos) que só o
 * Verilator usa, e no Python do cocotb. Separá-los faria o primeiro download
 * cair de 272 MB para algumas dezenas. Depende de publicar artefatos separados
 * no aurora-toolchain, que é fora deste repositório.
 */

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const requireTarde = createRequire(__filename);

/** Um componente do catalogo. */
export interface Componente {
  chave: string;
  nome: string;
  resumo: string;
  sentinela: string;
  tamanhoMB: number;
  downloadMB: number;
  essencial: boolean;
  requerParaCompilar?: boolean;
  /** Os componentes de que este usa arquivos: instalar este instala os que faltam. */
  depende?: string[];
  script: string | null;
  arquivosChave: string[];
  icone: string;
  versao: string;
  carimbo: string;
}

/** O diagnostico de um componente. */
export interface Diagnostico {
  chave: string;
  estado: 'ok' | 'ausente' | 'incompleto' | 'desatualizado';
  faltando: string[];
  versaoInstalada: string | null;
}

/**
 * Resolvido na hora, e nao no import.
 *
 * `main/paths` pergunta o caminho ao `app`, que so responde dentro do Electron.
 * Amarrar isso ao import tornaria este catalogo impossivel de testar e o
 * quebraria se algum dia ele fosse carregado antes do app estar pronto. O
 * caminho nao muda durante a execucao, entao a resolucao fica guardada.
 */
let raizGuardada: string | null = null;
function raiz(): string {
  if (raizGuardada === null) raizGuardada = requireTarde('../paths').componentsPath as string;
  return raizGuardada;
}

/**
 * Aponta o catalogo para outra pasta. So os testes chamam; null volta ao padrao.
 */
export function definirRaizParaTestes(pasta: string | null): void {
  raizGuardada = pasta;
  memoria.clear();
}

/** Quanto tempo a leitura do disco vale antes de ser refeita. */
const VALIDADE_MS = 3000;

/**
 * O catálogo.
 *
 * `sentinela` é relativa a components/. `tamanhoMB` é o tamanho em disco e
 * `downloadMB` o que trafega, que são números bem diferentes e os dois
 * importam: um é o espaço que a pessoa cede, o outro é o tempo que ela espera.
 * Os dois são medidos em 1024 * 1024 bytes, como o Windows mostra, e mudam
 * junto com a `versao`: a troca de tag pede medir de novo.
 * `essencial` marca o que não pode ser removido. `requerParaCompilar` marca o
 * que a AURORA precisa para compilar qualquer coisa.
 *
 * `versao` é a tag que o instalador do componente fixa, e `carimbo` é o
 * arquivo onde ele grava a tag que instalou (components/Scripts/lib/
 * version_stamp.js). Os dois lados são amarrados por teste: a versão daqui
 * tem que ser a mesma que o download-*.js declara, senão o painel diria
 * "atualização disponível" para sempre, ou nunca.
 */
export const COMPONENTES: Componente[] = [
  {
    chave: 'msys',
    // A marca do proprio MSYS2, que e a distribuicao empacotada aqui dentro.
    // De msys2/msys2.github.io (web/logo.svg).
    icone: 'msys2.svg',
    nome: 'MSYS Toolchain',
    resumo: 'A cadeia de compilação: Icarus Verilog, Verilator, Yosys e o Python embarcado.',
    sentinela: 'Packages/msys/mingw64/bin/verilator_bin.exe',
    arquivosChave: [
      'Packages/msys/mingw64/bin/iverilog.exe',
      'Packages/msys/mingw64/bin/vvp.exe',
      'Packages/msys/mingw64/bin/g++.exe',
      'Packages/msys/mingw64/bin/perl.exe',
    ],
    tamanhoMB: 955,
    downloadMB: 272,
    // Fora do instalador de propósito. É mais da metade dele, e mantê-la
    // dentro seria não ter componentizado nada. Removível como qualquer outro:
    // quem só edita e lê código não precisa de 955 MB parados no disco.
    essencial: false,
    requerParaCompilar: true,
    script: 'download-toolchain.cts',
    versao: 'msys-v1',
    carimbo: 'Packages/msys/.aurora-version',
  },
  {
    chave: 'yanc',
    icone: 'yanc.svg',
    nome: 'YANC',
    resumo: 'O compilador do SAPHO: o yanc, com cmmcomp, cppcomp, asmcomp e comp2gtkw, que traduzem C± e C++ em processador.',
    sentinela: 'bin/cppcomp.exe',
    // O YANC nao e so o bin/: o release dele traz tambem SAPHO/ (a biblioteca
    // Verilog do processador), Header/ (shims de C++) e Macros/ (ponto
    // flutuante em .asm), tudo casado por versao com os compiladores. Um
    // representante de cada area, os MESMOS que o download-yanc.cts usa como
    // sentinela, e o que faz o doctor enxergar um SAPHO/ apagado ou uma
    // atualizacao pela metade como o que sao: YANC incompleto.
    arquivosChave: [
      'bin/yanc.exe', 'bin/cmmcomp.exe', 'bin/asmcomp.exe',
      'SAPHO/core.v', 'SAPHO/processor.v',
      'Header/cmath',
      'Macros/float_sin.asm',
    ],
    tamanhoMB: 2,
    downloadMB: 1,
    // O único que fica no instalador. Não chega a dois megabytes, e é o SAPHO em si.
    essencial: true,
    requerParaCompilar: true,
    script: 'download-yanc.cts',
    versao: 'v9.2',
    // O YANC ja tinha carimbo proprio antes dos outros; o nome fica.
    carimbo: 'bin/.yanc-version',
  },
  {
    chave: 'gtkwave',
    icone: 'GTKWave_logo.svg',
    nome: 'GTKWave',
    resumo: 'O visualizador de formas de onda clássico, em janela própria. O Surfer também usa arquivos dele.',
    sentinela: 'Packages/gtkwave-nipscern/gtkwave.exe',
    arquivosChave: ['Packages/gtkwave-nipscern/fst2vcd.exe'],
    tamanhoMB: 80,
    downloadMB: 35,
    essencial: false,
    script: 'download-gtkwave-nipscern.cts',
    versao: 'v0.1.2-nipscern',
    carimbo: 'Packages/gtkwave-nipscern/.aurora-version',
  },
  {
    chave: 'surfer',
    icone: 'Surfer_logo.svg',
    nome: 'Surfer',
    resumo: 'O visualizador de formas de onda embutido, dentro da AURORA. Usa um conversor do GTKWave, que é baixado junto quando falta.',
    sentinela: 'Packages/surfer/surfer-aurora.exe',
    arquivosChave: [],
    tamanhoMB: 56,
    // Sao dois zips: o programa (15,3) e a pagina que roda na aba (4,7).
    downloadMB: 20,
    essencial: false,
    // O layout automatico sai do cabecalho da onda, e quem o extrai e o
    // fst2vcd.exe, que so vem no pacote do GTKWave. Sem ele a onda abria sem
    // sinal nenhum na tela (#423).
    depende: ['gtkwave'],
    script: 'download-surfer.js',
    versao: 'v0.7.0-nips.10',
    carimbo: 'Packages/surfer/.aurora-version',
  },
  {
    chave: 'verible',
    // De chipsalliance/verible (img/verible-logo.svg), o repositorio oficial.
    icone: 'verible.svg',
    nome: 'Verible',
    resumo: 'Diagnósticos, formatação e navegação em Verilog, dentro do editor.',
    sentinela: 'Packages/verible/bin/verible-verilog-ls.exe',
    arquivosChave: [],
    tamanhoMB: 3,
    // O zip traz todas as ferramentas do Verible; so o servidor e extraido.
    downloadMB: 7,
    essencial: false,
    script: 'download-verible.cts',
    versao: 'v0.0-4296-g0f262651',
    carimbo: 'Packages/verible/.aurora-version',
  },
  {
    chave: 'slang',
    // A unica marca que o projeto publica e o favicon de 16x16 do sv-lang.com.
    // Vai no tamanho nativo, e nao ampliado: ampliar 16px para 24 borra, e um
    // icone borrado ao lado de vetores nitidos chama mais atencao que a falta
    // dele. O quadro da coluna e que alinha, entao tamanho menor nao desalinha.
    icone: 'slang.png',
    nome: 'slang',
    resumo: 'Análise semântica de SystemVerilog, que enxerga o que a sintática não vê.',
    sentinela: 'Packages/slang-server/bin/slang-server.exe',
    arquivosChave: [],
    tamanhoMB: 8,
    downloadMB: 3,
    essencial: false,
    script: 'download-slang-server.cts',
    versao: 'v0.3.1',
    carimbo: 'Packages/slang-server/.aurora-version',
  },
  {
    chave: 'clang-format',
    // O clang-format e parte do LLVM, e o wyvern e a marca do projeto.
    // De devicons/devicon (icons/llvm/llvm-original.svg).
    icone: 'llvm.svg',
    nome: 'clang-format',
    resumo: 'Formatação de C, C++ e C± com Shift+Alt+F.',
    sentinela: 'Packages/clang-format/bin/clang-format.exe',
    arquivosChave: [],
    tamanhoMB: 3,
    downloadMB: 3,
    essencial: false,
    script: 'download-clang-format.js',
    versao: 'master-796e77c',
    carimbo: 'Packages/clang-format/.aurora-version',
  },
];

/** Índice por chave, montado uma vez. */
const PORCHAVE = new Map(COMPONENTES.map((c) => [c.chave, c]));

const memoria = new Map<string, { quando: number; presente: boolean }>();

/**
 * Descarta a memória. Chamado ao instalar ou remover um componente.
 */
export function invalidarCache(chave?: string): void {
  if (chave) memoria.delete(chave);
  else memoria.clear();
}

/**
 * O componente, ou undefined.
 */
export function obter(chave: string): Componente | undefined {
  return PORCHAVE.get(chave);
}

/**
 * O caminho absoluto da sentinela.
 */
function caminhoDaSentinela(chave: string): string | null {
  const c = PORCHAVE.get(chave);
  if (!c) return null;
  return path.join(raiz(), ...c.sentinela.split('/'));
}

/**
 * O componente está instalado nesta máquina?
 *
 * Chave desconhecida devolve `true` de propósito. Isto aqui é uma cortesia, não
 * a fronteira de segurança: quem barra binário fora do lugar é o allowlist, e
 * ele continua barrando. Se um binário novo entrar no allowlist sem dono neste
 * catálogo, o certo é ele continuar funcionando e o teste de integridade
 * acusar a falta de dono, e não a ferramenta parar de funcionar em produção por
 * uma linha esquecida aqui.
 */
export function estaInstalado(chave: string): boolean {
  if (!PORCHAVE.has(chave)) return true;

  const agora = Date.now();
  const lembrado = memoria.get(chave);
  if (lembrado && agora - lembrado.quando < VALIDADE_MS) return lembrado.presente;

  let presente = false;
  try { presente = fs.existsSync(caminhoDaSentinela(chave) as string); }
  catch (_) { presente = false; }

  memoria.set(chave, { quando: agora, presente });
  return presente;
}

/**
 * As dependências deste componente que não estão instaladas.
 */
export function dependenciasQueFaltam(chave: string): string[] {
  return (PORCHAVE.get(chave)?.depende || []).filter((d) => !estaInstalado(d));
}

/**
 * Algum componente instalado usa arquivos deste?
 */
export function usadoPorInstalado(chave: string): boolean {
  return COMPONENTES.some((c) => c.depende?.includes(chave) && estaInstalado(c.chave));
}

/**
 * A versão que o instalador do componente carimbou, ou null.
 *
 * Null é "não se sabe", e não "errada": toda instalação anterior ao carimbo
 * está assim, e tratá-la como desatualizada mandaria laboratórios inteiros
 * re-baixar 272 MB por nada.
 */
export function versaoInstalada(chave: string): string | null {
  const c = PORCHAVE.get(chave);
  if (!c || !c.carimbo) return null;
  try {
    return fs.readFileSync(path.join(raiz(), ...c.carimbo.split('/')), 'utf8').trim() || null;
  } catch (_) {
    return null;
  }
}

/**
 * Diagnostica um componente com mais rigor do que `estaInstalado`.
 *
 * A sentinela responde "a instalação terminou?". Ela não responde "a
 * instalação terminou INTEIRA?", e a diferença aparece justamente no caso que
 * mais acontece: download interrompido, zip truncado, extração pela metade.
 * Por isso o diagnóstico olha também os arquivos-chave, que são os binários
 * sem os quais o componente não serve para nada.
 *
 * E não responde "terminou NA VERSÃO que esta AURORA espera?", porque o mesmo
 * binário existe em todas as versões. Essa pergunta quem responde é o carimbo
 * que o instalador deixa: carimbo de outra tag é `desatualizado`, e é o que
 * faz o painel oferecer Atualizar e o doctor re-baixar.
 *
 * Não executa nada. Rodar cada binário para ver se responde custaria segundos
 * por componente e dispararia antivírus em máquina de laboratório; a presença
 * dos arquivos pega o defeito real sem esse preço.
 */
export function diagnosticar(chave: string): Diagnostico {
  const c = PORCHAVE.get(chave);
  if (!c) return { chave, estado: 'ausente', faltando: [], versaoInstalada: null };

  if (!estaInstalado(chave)) {
    return { chave, estado: 'ausente', faltando: [c.sentinela], versaoInstalada: null };
  }

  const faltando = (c.arquivosChave || []).filter((rel) => {
    try { return !fs.existsSync(path.join(raiz(), ...rel.split('/'))); }
    catch (_) { return true; }
  });
  const gravada = versaoInstalada(chave);
  if (faltando.length) return { chave, estado: 'incompleto', faltando, versaoInstalada: gravada };
  if (gravada !== null && c.versao && gravada !== c.versao) {
    return { chave, estado: 'desatualizado', faltando: [], versaoInstalada: gravada };
  }
  return { chave, estado: 'ok', faltando: [], versaoInstalada: gravada };
}

/** O diagnóstico de todos, na ordem do catálogo. */
export function diagnosticarTudo() {
  return COMPONENTES.map((c) => ({ ...diagnosticar(c.chave), essencial: c.essencial, nome: c.nome }));
}

/**
 * O catálogo com o estado de cada um, para o painel.
 *
 * `instalado` continua sendo a sentinela, que é o que o portão consulta;
 * `estado` é o diagnóstico completo, que é o que decide qual botão aparece.
 */
export function listar() {
  return COMPONENTES.map((c) => {
    const d = diagnosticar(c.chave);
    return {
      ...c,
      instalado: d.estado !== 'ausente',
      estado: d.estado,
      versaoInstalada: d.versaoInstalada,
      caminho: caminhoDaSentinela(c.chave),
    };
  });
}

/**
 * A frase que o usuário lê quando pede algo que não está instalado.
 *
 * Uma função só, porque a mesma frase precisa aparecer igual no terminal, na
 * notificação, no retorno da API e no que a Aurora Intelligence recebe. Frases
 * diferentes para a mesma causa é o que faz um usuário achar que são problemas
 * diferentes.
 */
export function mensagemDeAusencia(chave: string): string {
  const c = PORCHAVE.get(chave);
  const nome = c ? c.nome : chave;
  // O numero citado e o do download, nao o do disco: neste momento a pessoa
  // quer saber quanto vai esperar, nao quanto vai ceder.
  return `${nome} não está instalado. Abra Configurações, Componentes, e baixe ${nome}`
    + `${c ? ` (${c.downloadMB} MB)` : ''} para usar este recurso.`;
}

