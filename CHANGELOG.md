# Changelog

All notable changes to this project are documented here. The format is
loosely based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project loosely follows [Semantic Versioning](https://semver.org).

## [7.1.5](https://github.com/nipscernlab/aurora/compare/v7.1.4...v7.1.5) (2027-01-02)


### Bug Fixes

* show the missing component notice once and correct the component sizes ([#429](https://github.com/nipscernlab/aurora/issues/429)) ([2dec029](https://github.com/nipscernlab/aurora/commit/2dec0296d1a71442b529c3a611757f1bc9cbc91d))


### Documentation

* drop the paragraph about the old release token ([#431](https://github.com/nipscernlab/aurora/issues/431)) ([d9c456a](https://github.com/nipscernlab/aurora/commit/d9c456a552442a8cbd71264291c9387790b8cc4d)), refs [#277](https://github.com/nipscernlab/aurora/issues/277)

## [7.1.4](https://github.com/nipscernlab/aurora/compare/v7.1.3...v7.1.4) (2027-01-01)


### Bug Fixes

* correct the four defects found in release 7.1.3 ([#427](https://github.com/nipscernlab/aurora/issues/427)) ([328fe37](https://github.com/nipscernlab/aurora/commit/328fe37086951b86e84472f163b7bf20e0b6699d))

## [7.1.3](https://github.com/nipscernlab/aurora/compare/v7.1.2...v7.1.3) (2026-12-31)


### Bug Fixes

* **ai:** stop a Claude answer when the user asks ([#422](https://github.com/nipscernlab/aurora/issues/422)) ([6d8fdd1](https://github.com/nipscernlab/aurora/commit/6d8fdd1568ba80142f3d34aeb0e8448747d74b1c))
* **deps:** update Claude Code to 2.1.358, the version of its SDK ([#421](https://github.com/nipscernlab/aurora/issues/421)) ([7758aee](https://github.com/nipscernlab/aurora/commit/7758aee0acfa09e1dba36b6eba18c7ea4629d3aa))
* **deps:** update js-yaml to 4.3.3 ([#413](https://github.com/nipscernlab/aurora/issues/413)) ([74a968a](https://github.com/nipscernlab/aurora/commit/74a968a993a13907bb3e619ba6a94c64217d076b))
* **deps:** update the Codex CLI to 0.180.0, the version of its SDK ([#411](https://github.com/nipscernlab/aurora/issues/411)) ([a489449](https://github.com/nipscernlab/aurora/commit/a489449c206fba1f4bd6afc602b05b2c266f863e))

## [7.1.2](https://github.com/nipscernlab/aurora/compare/v7.1.1...v7.1.2) (2026-12-29)


### Bug Fixes

* **ai:** rename_file goes through the same path as the file tree ([#399](https://github.com/nipscernlab/aurora/issues/399)) ([65233e0](https://github.com/nipscernlab/aurora/commit/65233e0c6e114a3be43c4a57201b40ff3b05b1b9))
* **editor:** never overwrite an external change without a choice ([#398](https://github.com/nipscernlab/aurora/issues/398)) ([bce3140](https://github.com/nipscernlab/aurora/commit/bce3140be3be837cdb34dfefa2f3c8e0254b2806)), refs [#307](https://github.com/nipscernlab/aurora/issues/307)
* **editor:** o nome do arquivo entra como texto na aba do painel dividido ([#393](https://github.com/nipscernlab/aurora/issues/393)) ([7d96674](https://github.com/nipscernlab/aurora/commit/7d966747436ab6bf1e8f58228c49c0193c94f742))

## [7.1.1](https://github.com/nipscernlab/aurora/compare/v7.1.0...v7.1.1) (2026-12-26)


### Bug Fixes

* **deps:** close four security alerts within the current ranges ([#377](https://github.com/nipscernlab/aurora/issues/377)) ([e9dbe8b](https://github.com/nipscernlab/aurora/commit/e9dbe8b0d4c10b59895478762c5e31eb795d7525))
* **shell:** colar volta a funcionar no terminal Shell ([#390](https://github.com/nipscernlab/aurora/issues/390)) ([1703e7a](https://github.com/nipscernlab/aurora/commit/1703e7a83f540551c1d317557a4653d1d0dae4af))

## [7.1.0](https://github.com/nipscernlab/aurora/compare/v7.0.0...v7.1.0) (2026-11-08)


### Features

* **componentes:** verible v0.0-4296 e slang-server v0.3.1 ([67eba3e](https://github.com/nipscernlab/aurora/commit/67eba3e8895d0a279e96d43003db4f6037d9a1e6)), closes [#81](https://github.com/nipscernlab/aurora/issues/81)
* **ia:** a IA sabe montar o teclado e a tela na DE2-115, e nao inventa pino ([05822bd](https://github.com/nipscernlab/aurora/commit/05822bd29fa351ce966cc97e5da2465b51ef4d5b))
* **ia:** sem Node, a Aurora baixa o Claude Code e da o comando de login ([577253d](https://github.com/nipscernlab/aurora/commit/577253d2693e277c3fa3da12662fc96ed95b8246)), closes [#190](https://github.com/nipscernlab/aurora/issues/190)
* **yanc:** bundle yanc v9.2 ([#305](https://github.com/nipscernlab/aurora/issues/305)) ([581d568](https://github.com/nipscernlab/aurora/commit/581d568d159afda76e8ddc0688174774aca1694a))
* **yanc:** o desenvolvimento passa para o yanc v8.0 ([ec7ca80](https://github.com/nipscernlab/aurora/commit/ec7ca8049d12aef3b7e574c34392844abe30929b))
* **yanc:** o desenvolvimento passa para o yanc v9.0 ([d875e5d](https://github.com/nipscernlab/aurora/commit/d875e5d10b42d50b1150a86cfa67f559decb69cd))
* **yanc:** o desenvolvimento passa para o yanc v9.1 ([b468797](https://github.com/nipscernlab/aurora/commit/b468797e48a6fe53b1633257874db036a45f71b5))


### Bug Fixes

* 20 dos 21 alertas do CodeQL ([#276](https://github.com/nipscernlab/aurora/issues/276)) ([#289](https://github.com/nipscernlab/aurora/issues/289)) ([663e289](https://github.com/nipscernlab/aurora/commit/663e289e1cdfc14a728f65c2b1030fb4a5a8b800))
* **ai:** confine Aurora Intelligence to the open project ([97a19ed](https://github.com/nipscernlab/aurora/commit/97a19ed9293adf1346e8d7a3ab29b4c6113cd566))
* **ai:** escape the planted memory tag without a partial replace ([7be11a9](https://github.com/nipscernlab/aurora/commit/7be11a9c035e3a2caa1ecd1267e8325418de51da))
* **arvore:** o cartao de nenhum projeto nao mostra mais a chave crua ([#290](https://github.com/nipscernlab/aurora/issues/290)) ([c988518](https://github.com/nipscernlab/aurora/commit/c9885181f70dcb1599be8d330ee9fb87f4f3e327))
* **build:** keep codex-sdk's own Codex copy out of the installer ([#318](https://github.com/nipscernlab/aurora/issues/318)) ([1266864](https://github.com/nipscernlab/aurora/commit/1266864523b77d3fa9a0f87ddfbfd7872ae50c26))
* **caminho:** recusar antes de rodar a pasta que o Verilator nao aceita ([#241](https://github.com/nipscernlab/aurora/issues/241)) ([e78c32a](https://github.com/nipscernlab/aurora/commit/e78c32a16270dd213aab58fcec8805d33b066446))
* **cancelar:** cancelar entre dois passos para a execucao, e sem execucao nada morre ([#283](https://github.com/nipscernlab/aurora/issues/283)) ([9ad9047](https://github.com/nipscernlab/aurora/commit/9ad9047262aa22021656d86345d903d4132c304b)), closes [#246](https://github.com/nipscernlab/aurora/issues/246)
* **ci:** a catraca de cores e o eslint voltam a passar na main ([4837480](https://github.com/nipscernlab/aurora/commit/4837480bcb4face7a6aff69491c4bf6ced938e71))
* **ci:** os comandos do .sdc do Quartus nao contam como ferramenta da IA ([6b9313d](https://github.com/nipscernlab/aurora/commit/6b9313d9dd519ae1cb34743b7df85ae4d0aa5fb0))
* **componentes:** a atualizacao do yanc apaga o que a versao nova nao traz ([ed2398a](https://github.com/nipscernlab/aurora/commit/ed2398aa0eb2cf7dd236755c689d6b6a38b99bc4))
* **componentes:** a atualizacao do yanc apaga o que a versao nova nao traz ([0b0ee52](https://github.com/nipscernlab/aurora/commit/0b0ee52296ccf4ae6d6ae959df7ed94f1e92cb5e)), closes [#213](https://github.com/nipscernlab/aurora/issues/213)
* **componentes:** o MSYS, o yanc e o GTKWave conferem o sha256 do download ([#259](https://github.com/nipscernlab/aurora/issues/259)) ([8e9d3e1](https://github.com/nipscernlab/aurora/commit/8e9d3e14562cbd05cbf72f1d37ac4ce7562dfbdb))
* **deps:** Electron 44.10 e as dependencias com alerta aberto ([#285](https://github.com/nipscernlab/aurora/issues/285)) ([8bd9ad1](https://github.com/nipscernlab/aurora/commit/8bd9ad1c0d8b61a7df9b0fb1b5661916ec5df70c)), closes [#252](https://github.com/nipscernlab/aurora/issues/252)
* **editor:** o botao de dividir o editor some com o Surfer na frente ([5e90ab9](https://github.com/nipscernlab/aurora/commit/5e90ab96878fd64b696950fcd873fe27cd625c6f)), closes [#189](https://github.com/nipscernlab/aurora/issues/189)
* **fastsim:** ler a fiacao de I/O bit a bit do yanc 7.1 ([#238](https://github.com/nipscernlab/aurora/issues/238)) ([3f47e73](https://github.com/nipscernlab/aurora/commit/3f47e73d3c99ebfab5f4ed21b3c5a9f476a0cd25)), closes [#237](https://github.com/nipscernlab/aurora/issues/237)
* **git:** send tokens only to their forge, and disable core.fsmonitor ([0606041](https://github.com/nipscernlab/aurora/commit/0606041f8866f529c56d6485053e24f627313107))
* **hub:** a escolha entre C+- e C++ ganha o desenho do controle segmentado ([7e872d5](https://github.com/nipscernlab/aurora/commit/7e872d5e3184f775554e55fbf6de56aeb2e314a1)), closes [#188](https://github.com/nipscernlab/aurora/issues/188)
* **ia:** "All actions completed" so quando nao houve texto e tudo terminou ([5d133bc](https://github.com/nipscernlab/aurora/commit/5d133bc8d0464893f2cbe7e32221721b8ad4d11b)), closes [#184](https://github.com/nipscernlab/aurora/issues/184)
* **ia:** a palavra de pensando fica ate o fim da resposta ([75e5bc2](https://github.com/nipscernlab/aurora/commit/75e5bc2b5426e29078b769b2913c1db5522939e4)), closes [#183](https://github.com/nipscernlab/aurora/issues/183)
* **ia:** Claude em dontAsk e Codex em sandbox read-only, sem bypass ([#274](https://github.com/nipscernlab/aurora/issues/274)) ([84f39ae](https://github.com/nipscernlab/aurora/commit/84f39aef280a5f4f917bf908a2086fd444ad3040))
* **ia:** compile_step e compile_all devolvem erro quando a compilacao falha ([#282](https://github.com/nipscernlab/aurora/issues/282)) ([4881e79](https://github.com/nipscernlab/aurora/commit/4881e79ba2676746462443792b817ebac93125b3))
* **ia:** o botao de voltar o codigo mora na linha do rotulo da mensagem ([1675ccf](https://github.com/nipscernlab/aurora/commit/1675ccfe896519a5cb930d5a54816ed2fd5ada27)), closes [#182](https://github.com/nipscernlab/aurora/issues/182)
* **ia:** o cmd.exe nao le mais os argumentos do claude.cmd e do codex.cmd ([#293](https://github.com/nipscernlab/aurora/issues/293)) ([342ae33](https://github.com/nipscernlab/aurora/commit/342ae33456de5a653abbb83531cc17b860fff30d))
* **ia:** o login do Claude Code e procurado no CLAUDE_CONFIG_DIR ([4bbe162](https://github.com/nipscernlab/aurora/commit/4bbe1627694a3b084e9f2350ffa9ae35567543f6)), closes [#181](https://github.com/nipscernlab/aurora/issues/181)
* **janelas:** a toolchain so para quando a janela fechou de fato ([#284](https://github.com/nipscernlab/aurora/issues/284)) ([f7d06dd](https://github.com/nipscernlab/aurora/commit/f7d06dd0d4dacf1c2eedccc0a2f735d39b4a15d3))
* **nomes:** projeto e processador com a mesma regra de nome e o mesmo aviso ([992569b](https://github.com/nipscernlab/aurora/commit/992569b9719deaae549f3f258723c03903a6c4ab)), closes [#187](https://github.com/nipscernlab/aurora/issues/187)
* **onda:** a IA cria layout do Surfer em .surf.ron, e nao mais em .sucl ([a6de3f4](https://github.com/nipscernlab/aurora/commit/a6de3f4ac1e1e7a1727526cf52a319cee09e8d03)), closes [#185](https://github.com/nipscernlab/aurora/issues/185)
* **onda:** generate implicito nomeado conta como escopo ([#235](https://github.com/nipscernlab/aurora/issues/235)) ([5e53e20](https://github.com/nipscernlab/aurora/commit/5e53e209618c8abe1abcb2c65e8546a1799764e7))
* **onda:** o aviso de $fopen resolve o caminho de onde a simulacao roda ([0af07b9](https://github.com/nipscernlab/aurora/commit/0af07b9cc9ff3691be16deac69b3cfd1bd8a6e96)), closes [#212](https://github.com/nipscernlab/aurora/issues/212)
* **overrides:** override do .spf so vale depois de aceito, e nenhum mexe no ambiente que carrega codigo ([#260](https://github.com/nipscernlab/aurora/issues/260)) ([ee7c571](https://github.com/nipscernlab/aurora/commit/ee7c571e8bc0cbc2d3a2c2d6d2f3117ba07da142))
* **processos:** cancelar e fechar so matam o vvp e o GTKWave da propria AURORA ([#280](https://github.com/nipscernlab/aurora/issues/280)) ([711a19a](https://github.com/nipscernlab/aurora/commit/711a19a6c5b367f1176bb8c44c1d5efdbd42ef13)), closes [#243](https://github.com/nipscernlab/aurora/issues/243)
* **projeto:** a conversao manda o que o yanc antigo gerou para a Lixeira ([1bdfc62](https://github.com/nipscernlab/aurora/commit/1bdfc62ef3cc06f3089a93a22b7e508b39afd5d7)), closes [#211](https://github.com/nipscernlab/aurora/issues/211)
* **projeto:** a pergunta da conversao nao fecha por clique fora ([853f181](https://github.com/nipscernlab/aurora/commit/853f181c78a0a4545c40b7491ed4ab3bf581929a)), closes [#209](https://github.com/nipscernlab/aurora/issues/209)
* **projeto:** abrir projeto ja convertido nao deixa ENOENT no terminal ([22f1a0c](https://github.com/nipscernlab/aurora/commit/22f1a0cadeb0d0d44be7afb94415725c853229df)), closes [#218](https://github.com/nipscernlab/aurora/issues/218)
* **projeto:** fechar ou trocar de projeto salva as abas antes de soltar o .spf ([#258](https://github.com/nipscernlab/aurora/issues/258)) ([d1331ba](https://github.com/nipscernlab/aurora/commit/d1331ba615ed503e94cbbd7a5f294fbfe4b29e30)), closes [#242](https://github.com/nipscernlab/aurora/issues/242)
* **projeto:** gravar o .spf no formato do arquivo que estava no disco ([#234](https://github.com/nipscernlab/aurora/issues/234)) ([6138ca0](https://github.com/nipscernlab/aurora/commit/6138ca03e13053f17379bd1de58a5c6575798d3b))
* **projeto:** nome de projeto com espaco volta a ser recusado ([5b9f97d](https://github.com/nipscernlab/aurora/commit/5b9f97de55436a44d4af5c0d6e469ba4bdc598d1)), closes [#186](https://github.com/nipscernlab/aurora/issues/186)
* **projeto:** o .spf convertido diz que versao da AURORA o converteu ([990bcee](https://github.com/nipscernlab/aurora/commit/990bceefa2872a29ca9e9060a7592c82ae715a5e)), closes [#210](https://github.com/nipscernlab/aurora/issues/210)
* **salvar:** arquivo que nao grava para a compilacao, em vez de compilar o antigo ([#281](https://github.com/nipscernlab/aurora/issues/281)) ([8a55f2f](https://github.com/nipscernlab/aurora/commit/8a55f2f249d87f6bc6ee1b846bda7d8b415ecca8)), closes [#248](https://github.com/nipscernlab/aurora/issues/248)
* **terminal:** show cppcomp errors in Portuguese in TCMM ([#315](https://github.com/nipscernlab/aurora/issues/315)) ([51fd0f3](https://github.com/nipscernlab/aurora/commit/51fd0f3fb526d6ffcb45dc1c741d09b44f2d69fa))


### Refactor

* **ai:** convert tool_runner to TypeScript ([27be0e8](https://github.com/nipscernlab/aurora/commit/27be0e87c7e0105bfbe3c0c03b2f5efddd348195))
* **componentes:** o download do yanc vira .cts ([04edb14](https://github.com/nipscernlab/aurora/commit/04edb1441b7eff5095476dcd3609a522e2bc4db1))
* **componentes:** os downloads do verible e do slang viram .cts, e o portao do release .mts ([707a1a9](https://github.com/nipscernlab/aurora/commit/707a1a94d32ddfd9981569d095ae4287a64ca1cc))
* **git:** convert git_parse to TypeScript ([7bb9952](https://github.com/nipscernlab/aurora/commit/7bb995216edf35e2d7c1c9850352237058caf0c4))
* **ia:** claude_code vira .ts, com teste de caracterizacao ([7ae9bee](https://github.com/nipscernlab/aurora/commit/7ae9bee19c2809e7b10c4049ebe6924e600e4e7f))
* **projeto:** new_project_modal vira .ts, com teste de caracterizacao ([e5f83d0](https://github.com/nipscernlab/aurora/commit/e5f83d0e355fadd5180ccc6ed85497baa21f714b))
* **projeto:** path_rules vira .ts ([b63385e](https://github.com/nipscernlab/aurora/commit/b63385e7d58e0607c42b5b0f5a73160f0d944008))


### Documentation

* add AGENTS.md and CLAUDE.md ([26239e5](https://github.com/nipscernlab/aurora/commit/26239e5b3d9471c0a36fffbdc1fe2ed87b03d349))
* add AGENTS.md and CLAUDE.md ([5d25260](https://github.com/nipscernlab/aurora/commit/5d252608475dffd409acec7d8d50b2f1284c8c3c))
* add the one-field idea issue form ([#232](https://github.com/nipscernlab/aurora/issues/232)) ([9f4cc8c](https://github.com/nipscernlab/aurora/commit/9f4cc8c8c970ede01cb9d31e1d1aff4f655f639a))
* **agents:** regra de merge por agente, copiada do modelo do .github[#5](https://github.com/nipscernlab/aurora/issues/5) ([#233](https://github.com/nipscernlab/aurora/issues/233)) ([f9f2ad5](https://github.com/nipscernlab/aurora/commit/f9f2ad5c6405ac8b6ada98449e3bfb2ce312d4e2))
* **contributing:** quem e do laboratorio cria um ramo; fork e para quem e de fora ([c7630bf](https://github.com/nipscernlab/aurora/commit/c7630bff2e6160c8a5278abee114de3d05febd9c)), closes [#215](https://github.com/nipscernlab/aurora/issues/215)
* **governanca:** a regra de aprovacao diz o que o GitHub impoe, e o ART3121 sai dos mantenedores ([#292](https://github.com/nipscernlab/aurora/issues/292)) ([a42078c](https://github.com/nipscernlab/aurora/commit/a42078c54ae3871ed7b5d17823d7a8a97eaee202))
* **todo:** sai a implantacao no LABEL e a passagem da manutencao ([f65692b](https://github.com/nipscernlab/aurora/commit/f65692bc7b4df4efb35050626568ea5bbac5fad0))

## [7.0.0](https://github.com/nipscernlab/aurora/compare/v6.21.0...v7.0.0) (2026-10-14)


### ⚠ BREAKING CHANGES

* **onda:** tabelas, teste em hardware, links, PRISM e LSP na pasta de saida
* **processador:** o nome do processador e o nome do arquivo
* **compilacao:** a AURORA chama so o yanc, com a pasta de saida <proc>/<proc>

### Features

* **arvore:** arquivo novo entra sem papel, e a heuristica sai ([eb49f37](https://github.com/nipscernlab/aurora/commit/eb49f3762b7104e8a7295fa1975de09cf413f586))
* **arvore:** o .spf diz o papel de cada arquivo, e a arvore nao reordena ([e2bd004](https://github.com/nipscernlab/aurora/commit/e2bd0043f56e106e2f2e4ccef1668b048efd543e))
* **arvore:** o icone de cada arquivo diz o papel que ele tem ([6db245c](https://github.com/nipscernlab/aurora/commit/6db245c24895c6c05fe4d6721698432c1dffdaf3))
* **arvore:** o papel de cada arquivo se escolhe no botao direito ([1ae5516](https://github.com/nipscernlab/aurora/commit/1ae551686b925913a0d4261f91dbfa7bb8572ab3))
* **compilacao:** a AURORA chama so o yanc, com a pasta de saida &lt;proc&gt;/&lt;proc&gt; ([b016ed1](https://github.com/nipscernlab/aurora/commit/b016ed102271eabdcd79662dc129905f19101e95))
* **compilacao:** avisa quais arquivos sem papel ficaram fora ([cc42674](https://github.com/nipscernlab/aurora/commit/cc426744c3c1ba2a98c52f29f90a6dd0fcd396de))
* **compilacao:** recusa o fonte que nao tem o nome do processador ([42f25f7](https://github.com/nipscernlab/aurora/commit/42f25f733523f0937a396791451109f82dab99a2))
* **editor,ia:** toma/cade, os links entre processadores do yanc v7.1 ([306d0b1](https://github.com/nipscernlab/aurora/commit/306d0b1e2444439720cf5ca343e4f76a09f774e4))
* **exemplos:** fontes na pasta do processador e sem #PRNAME (yanc v7.1) ([ddacf2e](https://github.com/nipscernlab/aurora/commit/ddacf2ea3e8375ee7a3ea80fda16471f92bde565))
* **ia:** a Aurora Intelligence fala do yanc v7.1 ([8121951](https://github.com/nipscernlab/aurora/commit/8121951b24a55daf9efc202b078cf726bd1e76c3))
* **ia:** a IA da o papel so ao que ela criou, e diz que deu ([7b42c48](https://github.com/nipscernlab/aurora/commit/7b42c488385d00ef3daca6f183443b95a672026b))
* **ia:** a otimizacao do .asm monta numa pasta a parte, como no yanc v7.1 ([8169432](https://github.com/nipscernlab/aurora/commit/81694326531018af6e7d9df14a6808386444d3d8))
* **onda:** tabelas, teste em hardware, links, PRISM e LSP na pasta de saida ([200a533](https://github.com/nipscernlab/aurora/commit/200a533a82fb51a5d1e609c8d26a9a97ee1b9281))
* **processador:** o nome do processador e o nome do arquivo ([17bb4c9](https://github.com/nipscernlab/aurora/commit/17bb4c950b2fc5a98faf713153f35e453cc9e2a6))
* **processador:** o Processor Hub deixa de perguntar as pilhas ([b35be4b](https://github.com/nipscernlab/aurora/commit/b35be4be2c44e7d010a93e1ca2b58f3da4fb22eb))
* **processador:** o Processor Hub deixa o compilador dimensionar as pilhas ([705511d](https://github.com/nipscernlab/aurora/commit/705511d91ed87de6c6f58217095e5f83e530faaf))
* **projeto:** a conversao oferece o rename que mantem o modulo ([04044c4](https://github.com/nipscernlab/aurora/commit/04044c425d15dbf3314266b10edc1a1cf2d0257f))
* **projeto:** converte ao abrir o projeto da estrutura de pastas antiga ([c736377](https://github.com/nipscernlab/aurora/commit/c7363776eba88c607f09f634e9e0cdf3e9b24b31))
* **yanc:** a Aurora passa a usar o yanc v5.7 ([d8985fc](https://github.com/nipscernlab/aurora/commit/d8985fcdea107ca377a53b0a23b6922e923d6d88))
* **yanc:** a Aurora passa a usar o yanc v6.0 ([f6be6a7](https://github.com/nipscernlab/aurora/commit/f6be6a72192646d7c949b06076ca5578ac38ea95))
* **yanc:** a Aurora passa a usar o yanc v7.1 ([ef82edc](https://github.com/nipscernlab/aurora/commit/ef82edcf11545459d7903768bed7eaf5930a0586))


### Bug Fixes

* **abas:** fechar a janela com algo nao salvo pergunta antes ([e313e8a](https://github.com/nipscernlab/aurora/commit/e313e8a336b2bf32dbe8ff7ae84588f09b35df59))
* **api:** o schema() da AuroraAPI descreve as 14 funcoes que faltavam ([27426c0](https://github.com/nipscernlab/aurora/commit/27426c0929fff0bb04c914cc246c8836559764d9))
* **arvore:** conferir parametro num initial nao faz de RTL um testbench ([0648da1](https://github.com/nipscernlab/aurora/commit/0648da11f69cc472abd5dd4145b9898d83a1356c))
* **arvore:** o cabecalho dos importados passa pela traducao ([2d01be0](https://github.com/nipscernlab/aurora/commit/2d01be087738df94c1c5b397c11c24c44b633577))
* **arvore:** os itens de apagar arquivo e processador passam pela traducao ([f5efb93](https://github.com/nipscernlab/aurora/commit/f5efb93f0551bfdaf48975e6b0b29968319c3366))
* **build:** main/ai/tools.js gerado sai do git ([852ff75](https://github.com/nipscernlab/aurora/commit/852ff75046f09d43e36cc87e889804dd2040a376))
* **build:** o .js gerado do main/ipc/project sai do repositorio ([adf81be](https://github.com/nipscernlab/aurora/commit/adf81be3f1dd2fd1b98e28dcf85401ab925ffab2))
* **build:** os .js gerados do aurora_api e do git_ns saem do repositorio ([6566a5c](https://github.com/nipscernlab/aurora/commit/6566a5c82c29a7a4b6fd5e674888e24f9cb9c8ae))
* **capture-media:** a janela chega a 1600 px em tela com escala e o testbench sobrevive a compilacao ([e057c03](https://github.com/nipscernlab/aurora/commit/e057c034ad79917eab006446d62c99505c2a8b7b))
* **compilacao:** o aviso de override do C++ sai no terminal do C+- ([e23892d](https://github.com/nipscernlab/aurora/commit/e23892df37efef07e9e42d07e090a8ddab96ea0f))
* **componentes:** o detalhe da falha de download diz o erro, e nao a linha de progresso ([04e0b86](https://github.com/nipscernlab/aurora/commit/04e0b862050e4a532ab0f14d9b470815e1a8580f))
* **deps:** Claude Code 2.1.289 e Codex 0.160.0, as versoes dos SDKs que a AURORA usa ([fa50b0c](https://github.com/nipscernlab/aurora/commit/fa50b0caebfa175836575f3c61ee85e0e25111af))
* **deps:** simple-git 4 e as correcoes de seguranca de undici, fast-uri, ip-address e proxy-addr ([48770b1](https://github.com/nipscernlab/aurora/commit/48770b1c5cd7e13e67e5c0c72e77b975fbc785c2))
* **deps:** source-map-js, brace-expansion e smol-toml nas versoes corrigidas (so desenvolvimento) ([da5a26f](https://github.com/nipscernlab/aurora/commit/da5a26f4078024a3e1d9b0b357b9abaaf9e1fa7b))
* **ia:** o prompt para de exigir as pilhas e passa a dizer o que o yanc v5.6 faz ([e0410e9](https://github.com/nipscernlab/aurora/commit/e0410e9e0673cf420641798fdcd0c91706330267))
* **instalador:** o install.bat, o README e o example do zip do yanc ficam fora do pacote ([0034a01](https://github.com/nipscernlab/aurora/commit/0034a010b6fef90ee577364fa808df6109fb3a98))
* **interface:** o logo do PRISM nao cobre mais o botao do Verilog ([ce25ae5](https://github.com/nipscernlab/aurora/commit/ce25ae52967975a9ff83943b4f503261ac90b642))
* **projeto:** a raiz do .spf so muda quando o projeto muda de pasta ([b0a869a](https://github.com/nipscernlab/aurora/commit/b0a869a75214fb327ca71f27eb0fd826c280d732))
* **projeto:** abrir o projeto nao carimba mais metadata.lastOpened no .spf ([ce62d09](https://github.com/nipscernlab/aurora/commit/ce62d09b216b32b89049afee6b2dd215f4e82cac))
* **projeto:** o testbench e o top level do campo escalar do .spf valem na arvore ([6e29766](https://github.com/nipscernlab/aurora/commit/6e29766e6b61dfde6568494f33b116e80169b9ea))
* **spf:** a lista de processadores do .spf passa a ter um escritor so ([b2c8143](https://github.com/nipscernlab/aurora/commit/b2c8143fbf100526272b451f1ae23bbb68737be9))


### Refactor

* **api:** aurora_api e git_ns viram .ts ([e7a1982](https://github.com/nipscernlab/aurora/commit/e7a1982c93cd5af198aaec0b621dfb53d460cd3a))
* **api:** o catalogo _meta sai do aurora_api para meta_ns.ts ([7f32ab7](https://github.com/nipscernlab/aurora/commit/7f32ab7b6d5153b1f51abaff52c4c196c8970d95))
* **api:** o compile importa o fluxo de compilacao em vez de ler a global ([262b885](https://github.com/nipscernlab/aurora/commit/262b8852a11d8d58bf0e0b604eb9b52bfb7b7f4b))
* **api:** o compile sai do aurora_api para compile_ns.ts ([ec5dfd7](https://github.com/nipscernlab/aurora/commit/ec5dfd77878a32cdc6eb6cd921dda50a6dc4627f))
* **api:** o editor sai do aurora_api para editor_ns.ts ([0951db8](https://github.com/nipscernlab/aurora/commit/0951db8b9e9fe44b3a1fe2fc5d34e74cf0f79535))
* **api:** o terminal sai do aurora_api para terminal_ns.ts ([4aa8909](https://github.com/nipscernlab/aurora/commit/4aa8909e07a758fcaf81fdfcfd9e997710e6674b))
* **api:** ui, ai e settings saem do aurora_api para ui_ns.ts, ai_ns.ts e settings_ns.ts ([85587e3](https://github.com/nipscernlab/aurora/commit/85587e36600f01fe4024fe6c38bfd5c7f9be022a))
* **arvore:** file_mode e project_tree_render viram .ts ([3e96bc6](https://github.com/nipscernlab/aurora/commit/3e96bc695981b5ea2720fc799a8f83b67b14352b))
* **compilacao:** override_badges vira .ts ([c4636d4](https://github.com/nipscernlab/aurora/commit/c4636d49a546fd5c80a09e117350bfb1addda7bc))
* **editor:** as linguagens e os temas saem do monaco_editor para linguagens_do_editor.ts ([3621ba3](https://github.com/nipscernlab/aurora/commit/3621ba3f8d82e149b8e402145178bf1ea6c458f5))
* **editor:** dirac_snippets vira .ts ([c49fc00](https://github.com/nipscernlab/aurora/commit/c49fc00a815bdd323205abd0cf165459bd260b70))
* **ia:** main/ai/tools vira .ts ([69fbb89](https://github.com/nipscernlab/aurora/commit/69fbb89459c6332f4be1066d63a8b3084b9d102c))
* **project:** main/ipc/project vira .ts ([a6c3eba](https://github.com/nipscernlab/aurora/commit/a6c3eba692a821cab8dbd99f7c2fa929951332d8))
* **tabs:** o TabManager se divide em cinco modulos .ts ([0739fe6](https://github.com/nipscernlab/aurora/commit/0739fe6f46f15fb6f72293cbc578bae437cb7118))
* **tabs:** tab_drag vira .ts ([8e86536](https://github.com/nipscernlab/aurora/commit/8e86536bef03b3cfb945cb5f4b1d5dbc3ffe8251))
* **tabs:** tab_manager vira .ts, e o tab_manager.d.ts escrito a mao sai ([8aa7517](https://github.com/nipscernlab/aurora/commit/8aa751723213829ff051a9cafbb50ccafe49b6e9))
* **tabs:** tab_viewers vira .ts ([4595747](https://github.com/nipscernlab/aurora/commit/45957479d89f14e6cbc0641cb0540661d1c7282f))
* **tabs:** tab_watchers vira .ts ([b00db1a](https://github.com/nipscernlab/aurora/commit/b00db1a9cf6f5cc665df2eb2e023e4dc76ad6803))
* **tabs:** tira do TabManager o initContextPath e um bloco que nunca entra ([c1806e5](https://github.com/nipscernlab/aurora/commit/c1806e560d73e449d56f34216a4f1d0e3d7f774a))
* **tabs:** tira do TabManager o que ninguem chama ([ea97d61](https://github.com/nipscernlab/aurora/commit/ea97d610551aae3de2e0344f0d5a2fb9459163aa))
* **tabs:** untitled_docs vira .ts ([64e9a79](https://github.com/nipscernlab/aurora/commit/64e9a794b00c2bcc501a73bfd7e36bd952373c37))
* **tree:** project_tree_actions vira .ts ([086d5ca](https://github.com/nipscernlab/aurora/commit/086d5cac69110aee3dbf4a2a615808f25dac14e9))


### Documentation

* **ia:** gabarito de perguntas para conferir a IA depois de cada release ([d7a7826](https://github.com/nipscernlab/aurora/commit/d7a782650457d5420f7deda303e4d3bc7f310bd8))
* **manual-sapho:** o livro passa a descrever o yanc v7.1 ([311f17a](https://github.com/nipscernlab/aurora/commit/311f17afc487c86488d4bd81bb1c89a59d81f611))
* **manual-sapho:** papel do Verilog escolhido pela pessoa, C++ e links na nota da gramatica ([7d0ac72](https://github.com/nipscernlab/aurora/commit/7d0ac72f542de4dcad5d8c6ce4caf077c73d1c7d))
* **readme:** fotos e GIFs refeitos com o yanc v7.1 ([de2ea29](https://github.com/nipscernlab/aurora/commit/de2ea299d4879e0508fd989a8ef216bfdc7819f2))
* **referencia-tecnica:** o texto passa a descrever o yanc v7.1 ([a5acdae](https://github.com/nipscernlab/aurora/commit/a5acdae5f1fce4033017da447af6f0f901e70f3e))
* **simulacao:** os comentarios dizem em que pasta a simulacao roda ([85f2f69](https://github.com/nipscernlab/aurora/commit/85f2f6977aa56359767f7fbd823a21a2251cf16e))
* **todo:** a correcao do .spf que perde o processador, e a ordem decidida ([42d9a30](https://github.com/nipscernlab/aurora/commit/42d9a30739727f4234646e2558ecf30cb34aeef8))
* **todo:** o aurora_api fechado, de 1158 linhas .js para 125 .ts, e o ponto de retomada ([e935112](https://github.com/nipscernlab/aurora/commit/e935112afeba6ee440b334a66ecaa1ab09891582))
* **todo:** o comeco do monaco_editor e o teste vermelho de ambiente do genPrismSkins ([1329e85](https://github.com/nipscernlab/aurora/commit/1329e85802de922f547fa1fabbcb56478725c7fc))
* **todo:** o defeito do .spf corrigido, e o que sobra do main como escritor ([b4d4814](https://github.com/nipscernlab/aurora/commit/b4d481447b9e18184f0fd76a11fabe08eba9b8f7))
* **todo:** o papel de cada arquivo passa a ser escolhido pela pessoa (13b) ([301b069](https://github.com/nipscernlab/aurora/commit/301b06927a16489a83a95f855c5e17054ccfe696))
* **todo:** o tab_manager dividido e convertido, os achados e a instabilidade do modal-drag-region ([5936401](https://github.com/nipscernlab/aurora/commit/5936401bd088562dd26a8e1cca94b9cc02fb540c))
* **todo:** passo 1 do 13b feito; lista_do_spf.js gerado fora do git ([3a74aba](https://github.com/nipscernlab/aurora/commit/3a74aba1a0fb2ebcace3daf79db7446ae9aceb41))
* **yanc:** a lista de binarios e os comentarios deixam o appcomp e o cpppp ([5a06267](https://github.com/nipscernlab/aurora/commit/5a062673b3868b58e5e3c48794767a2299c13e7b))
* **yanc:** comentarios da API, do PRISM e do LSP apontam a pasta de saida ([560d8e1](https://github.com/nipscernlab/aurora/commit/560d8e1221603d1de344488e67f0c8a839792865))

## [6.21.0](https://github.com/nipscernlab/aurora/compare/v6.20.0...v6.21.0) (2026-10-01)


### Features

* **compilacao:** cppCompilation, o passo C++ irmao do cmmCompilation, e os dois passos no spec_factory ([c3019fd](https://github.com/nipscernlab/aurora/commit/c3019fd521e6dc34bebbb49893d8b5cbafa27259))
* **compilacao:** cpppp e cppcomp passam pelo portao de execucao ([1db2cb2](https://github.com/nipscernlab/aurora/commit/1db2cb2c645ba9a2ce3d2dd5efe203e5545e1bdc))
* **compilacao:** o front end e escolhido pela linguagem do fonte, e um processador C++ compila de ponta a ponta ([9c799a6](https://github.com/nipscernlab/aurora/commit/9c799a65be23a748eff4ecf188fc58999be5aad0))
* **compilacao:** os dois CommandSpec do front end C++, cpppp e cppcomp ([8901015](https://github.com/nipscernlab/aurora/commit/8901015a133fa1e07460f9b008b78a94798e9edb))
* **editor:** .cpp e fonte de processador na arvore, nos dialogos e na deteccao de tipo ([94cc3f3](https://github.com/nipscernlab/aurora/commit/94cc3f3576da18cd2049038cd09d278315d9ab94))
* **ia:** 'cpp' nos enums das ferramentas, cpp-pp e cpp nas flags protegidas, e os prompts dos CLIs em dia ([9aac16f](https://github.com/nipscernlab/aurora/commit/9aac16f29b22845fda6824335ec5783ae141d5ec))
* **interface:** o simbolo da linguagem vira C++ quando o fonte e .cpp, no botao, na aba do terminal e na arvore ([72fca5c](https://github.com/nipscernlab/aurora/commit/72fca5c8882299b7abcabb378ad8192e04cda89f))
* **prism:** os simbolos acompanham o HDL do yanc v5.5 ([0aaac8e](https://github.com/nipscernlab/aurora/commit/0aaac8e186dade87ce5093e3826571cc21f10103))
* **processador:** criar um processador em C++ pela API, com o fonte em pragmas e a linguagem no .spf ([e8355cc](https://github.com/nipscernlab/aurora/commit/e8355ccf4340e3f2957a90eb48f6a00f145275d9))
* **processador:** o Processor Hub escolhe a linguagem, e em C++ so pergunta nome e portas ([9328d64](https://github.com/nipscernlab/aurora/commit/9328d64a01334a0a05d1bbd38b03c6a841feb929))
* **regras:** o sapho_rules.json passa a descrever o ISA do yanc v5.5 ([78c41fd](https://github.com/nipscernlab/aurora/commit/78c41fd53189ba3d66e4d8cfeb4c3df404b7b2e1))
* **yanc:** a Aurora passa a usar o yanc v5.5 ([ba13cbc](https://github.com/nipscernlab/aurora/commit/ba13cbc1819384728c90bf73e5728e2fdef3acb4))
* **yanc:** a Aurora passa a usar o yanc v5.6 e a ler o processador em components/SAPHO ([766f049](https://github.com/nipscernlab/aurora/commit/766f0498392123f305940a3eaa835b05467571d6))


### Bug Fixes

* **api:** formatar um arquivo fechado volta a formatar, e achar arquivo pelo nome sai do aurora_api ([45675f9](https://github.com/nipscernlab/aurora/commit/45675f9d12bfa82c4fae01fd15f6a60beeb4abff))
* **arvore:** as mensagens de erro da visao de pastas deixam de dizer 'unknown:' antes do motivo ([d5e0fc9](https://github.com/nipscernlab/aurora/commit/d5e0fc9da873a89e6cca99214a338458f679d149))
* **ci:** o knip passa a analisar os .ts, sobre a arvore sem os .js gerados ([5b49d51](https://github.com/nipscernlab/aurora/commit/5b49d512256719f9e3a4514820cda34dba5c75a9))
* **ci:** o passo da referencia das ferramentas compila o TypeScript antes ([9287287](https://github.com/nipscernlab/aurora/commit/928728754ad3ad3dcacd13ead9cb4ceb1224c022))
* **cocotb:** dump travado nao deixa mais o ouvinte do fluxo ligado ([eb91d74](https://github.com/nipscernlab/aurora/commit/eb91d74a8daa0e9fbde42c567669dc3ec90157e8))
* **compilacao:** o botao Verilator para no fim do programa sem escrever #TOAQUI no .cmm do usuario ([2f37e8b](https://github.com/nipscernlab/aurora/commit/2f37e8bac21639df9c1d97237cc6c306ade5b1ee))
* **conversor:** o requireTarde nasce antes do primeiro uso, e import longo quebra em linhas ([99ad2a9](https://github.com/nipscernlab/aurora/commit/99ad2a9b22c7cc26e9c09151ac32befed1cb137a))
* **conversor:** o requireTarde vai depois de um import de varias linhas ([77c55c3](https://github.com/nipscernlab/aurora/commit/77c55c352f7b3961eeb63465853509b85a3f8eb7))
* **editor:** o realce deixa de depender de qual painel abriu o arquivo primeiro ([c1a68f6](https://github.com/nipscernlab/aurora/commit/c1a68f6de2530ff8fd2193621360db48fd70162e))
* **globais:** o cast (window as T).X tambem conta na catraca ([4a1ccd2](https://github.com/nipscernlab/aurora/commit/4a1ccd201e1d3db52768e80aa9ade72143303306))
* **globais:** o cast com parenteses no tipo tambem conta na catraca ([1a64878](https://github.com/nipscernlab/aurora/commit/1a648788fcbe56c8752a42148716f84eed42bd4d))
* **historico:** os dois passos do C++ ganham nome, e a tabela inteira ganha teste ([b2c6a4b](https://github.com/nipscernlab/aurora/commit/b2c6a4bf4a83d44b5eb0087749d366302adf0a1d))
* **ia:** a conversa gravada leva o uso do ultimo turno ([5a59708](https://github.com/nipscernlab/aurora/commit/5a59708b7b1a74150594997e4ddb89ff69abfe1a))
* **ia:** o bloco de regras das ferramentas para de existir quatro vezes, e para de mentir em tres pontos ([56cc8f4](https://github.com/nipscernlab/aurora/commit/56cc8f47356ca847b9743d8039ff9df08edc4b5a))
* **ia:** o Escape do renomear devolve o nome antigo e o blur seguinte nao grava o descartado ([3d52273](https://github.com/nipscernlab/aurora/commit/3d5227375d290f47d001543892c26bee8ac497a2))
* **ia:** o escape dos chips de anexo e da fila passa a cobrir aspas ([9b3c8e4](https://github.com/nipscernlab/aurora/commit/9b3c8e434721f4a0ea88c7513d98426d68be4911))
* **onda:** a aba do Surfer so trata como comandos a extensao .sucl, como a janela ([8ee0564](https://github.com/nipscernlab/aurora/commit/8ee0564146b4475fe838288091c377572a22581b))
* **onda:** a onda do PRISM na aba do Surfer nao leva os tradutores do ultimo Wave ([4cf3bf1](https://github.com/nipscernlab/aurora/commit/4cf3bf1cf8296b0fe49a4e6db41aa8422edeeeb8))
* **onda:** o Icarus confere os $fopen de leitura e aceita testbench .sv ([e61cc45](https://github.com/nipscernlab/aurora/commit/e61cc45b4b4995a4f83ee9ce636c5fe331872bb1))
* **processador:** o tempo simulado para de ter duas respostas, e a config passa a ser lida num lugar so ([784b21c](https://github.com/nipscernlab/aurora/commit/784b21c3c95d6f685dc0068be0f1540c813d388f))
* **processador:** renomear um processador C++ leva o .cpp e o pragma junto ([c8cbd4f](https://github.com/nipscernlab/aurora/commit/c8cbd4f2cf32d47b2d9c4e6f90cc6eef19850ab4))
* **processador:** renomear um processador leva o SystemVerilog junto ([68f89c4](https://github.com/nipscernlab/aurora/commit/68f89c4a1015ca74539c17a4a6f7c79114bef596))
* **relato:** o e-mail de relato passa a levar sistema e versoes, e o bug_report vira .ts ([691ddb1](https://github.com/nipscernlab/aurora/commit/691ddb187beaf29d9c45346eebc1f35e428f416b))
* **scripts:** a ajuda do bench e do capture-media manda rodar o .mts ([bb1604c](https://github.com/nipscernlab/aurora/commit/bb1604c9f0ba9855f039a316b956bfb1fba75b37))
* **scripts:** a tag fora da familia mostra a familia declarada ([38c13f3](https://github.com/nipscernlab/aurora/commit/38c13f342116b7e138c3a51821e0cb1182ea6ff6))
* **scripts:** o guarda de deriva cita os scripts pelo nome .mts ([5528cca](https://github.com/nipscernlab/aurora/commit/5528cca3fc36543f5592f66420e92915f4662e48))
* **tipos:** main.js e hierarchy_parser saem da catraca ([57ffa6a](https://github.com/nipscernlab/aurora/commit/57ffa6a4470c8a48a008c173733b63b5b8bcdf5b))
* **verilog:** o botao Verilog aceita topo .sv ([2e67588](https://github.com/nipscernlab/aurora/commit/2e67588a84f3c9edb2bfbf32d01c93d268b53204))


### Refactor

* **api:** a analise de .asm sai do aurora_api, com a parte pura em compilation/analise_asm.ts ([cef2775](https://github.com/nipscernlab/aurora/commit/cef27755ef921778dfaa8b3110df86b873ca1521))
* **api:** as memorias do projeto saem do aurora_api para memorias_ns.ts ([0208ce1](https://github.com/nipscernlab/aurora/commit/0208ce1dc22a48f28f929933e643045dbf785b2d))
* **api:** editor.openFile e formatFile importam o ProjectStore; o aurora_api deixa de ler o projeto por window ([5b1ec1b](https://github.com/nipscernlab/aurora/commit/5b1ec1b62b062eb43718e3c0ceb30ad23103127a))
* **api:** o ciclo do projeto e o renomear saem do aurora_api para ciclo_do_projeto_ns.ts e renomear_projeto_ns.ts ([6a27c16](https://github.com/nipscernlab/aurora/commit/6a27c164fec46e73a7d5ba6ce0d17469aa430809))
* **api:** o editor ativo, o piscar das linhas e a varinha saem do aurora_api para editor_ativo.ts ([be5e9a0](https://github.com/nipscernlab/aurora/commit/be5e9a041f72286fa2400916a5ee8b7c6a8f9f19))
* **api:** o namespace rules sai do aurora_api para rules_ns.ts ([5bd788b](https://github.com/nipscernlab/aurora/commit/5bd788b8117ee127f5c7e21d1893510851f9ea00))
* **api:** o namespace wave sai do aurora_api para wave_ns.ts, com os layouts numa implementacao so ([59ea3f3](https://github.com/nipscernlab/aurora/commit/59ea3f34bd2337a77d75b1a0e55666f9f911951a))
* **api:** os arquivos do projeto saem do aurora_api para arquivos_ns.ts ([ca317e4](https://github.com/nipscernlab/aurora/commit/ca317e4ef0a559930c40cce763b7b7ed26d0f89f))
* **api:** os processadores do projeto saem do aurora_api para processadores_ns.ts ([85b7ea8](https://github.com/nipscernlab/aurora/commit/85b7ea8a7c83aea18d58c0b35223ee77e0ce6ba8))
* **api:** prism, examples e manual saem do aurora_api para modulos .ts proprios ([249a53e](https://github.com/nipscernlab/aurora/commit/249a53e932da5d95f4f1b0c717419d69c7fd55f7))
* **arvore:** a raiz das operacoes da visao de pastas vem do ProjectStore, nao de window ([ea29167](https://github.com/nipscernlab/aurora/commit/ea291677fa5bb77f1d6a2fc83504e30c10ffacff))
* **arvore:** git_decorations importa o ProjectStore em vez de ler window.currentProjectPath ([5c133aa](https://github.com/nipscernlab/aurora/commit/5c133aa84bef6fb95ef652603f39e0b6e4634641))
* **arvore:** o controlador de vistas vira .ts e carrega a camada de edicao, e some o unico ciclo de import ([f042558](https://github.com/nipscernlab/aurora/commit/f0425581b4991b00ed8fd7890eea7dc1480cff3d))
* **arvore:** o file_tree_manager vira .ts, sem o TreeViewState e sem o toggleHierarchyView ([93965db](https://github.com/nipscernlab/aurora/commit/93965db63485996a4c36593e7f2ce96c3b3e2214))
* **arvore:** o standard_tree_crud se divide em cinco modulos .ts ([51f253f](https://github.com/nipscernlab/aurora/commit/51f253f1db95c8e4d99556686b8799871aa52938))
* **arvore:** o standard_tree_crud vira .ts ([e0a760c](https://github.com/nipscernlab/aurora/commit/e0a760c2be8195ae0500bb919b9374965034bc3a))
* **arvore:** tree_history, fs_name_utils, tree_selection e spf_paths viram .ts ([593d8fe](https://github.com/nipscernlab/aurora/commit/593d8fe7d98d55fc9f1fa35f3257b1038b009e85))
* **cocotb:** cocotb_runner_source vira .ts ([6ab806f](https://github.com/nipscernlab/aurora/commit/6ab806fc8b5eab7168870c60107a5ada17990c51))
* **cocotb:** o cocotb sai do compilation_module para cocotb_da_onda.ts ([7e725a9](https://github.com/nipscernlab/aurora/commit/7e725a90e02d244ff95c5aae66ed651691a6d503))
* **compilacao:** a descoberta de processadores e a pre-compilacao saem do compilation_flow para precompilacao.ts ([ec5a334](https://github.com/nipscernlab/aurora/commit/ec5a334fafe6209d20ab265d3f4341f2844b0230))
* **compilacao:** a habilitacao dos botoes da barra sai do compilation_flow para botoes_da_barra.ts ([0e70477](https://github.com/nipscernlab/aurora/commit/0e70477658ca5362bd79413bccc0b373103b69eb))
* **compilacao:** a hierarquia pelo Yosys sai para hierarquia_do_projeto.ts, e o monitor morto do GTKWave sai ([dbb1279](https://github.com/nipscernlab/aurora/commit/dbb1279bb4c21562928cbadcceda48c9c428bb6b))
* **compilacao:** compilation_module vira .ts, e o compilation_module.d.ts escrito a mao sai ([f64d1bb](https://github.com/nipscernlab/aurora/commit/f64d1bb4396689250d2b6c7b1aa86377ff113504))
* **compilacao:** o estado do cancelamento sai do compilation_flow para cancelamento.ts ([bc96de6](https://github.com/nipscernlab/aurora/commit/bc96de69ef98d690bf6bbcf61f56aeff38402d72))
* **compilacao:** o registro de execucoes sai do compilation_flow para registro_de_execucao.ts ([a1cfa89](https://github.com/nipscernlab/aurora/commit/a1cfa893aca35c641fd4290776cbb9f5cdf73fac))
* **compilacao:** os passos do processador perguntam ao resolvedor qual e o fonte ([6f752c7](https://github.com/nipscernlab/aurora/commit/6f752c7e9126f67d7010e09ab1d5d0de95cb02ae))
* **compilacao:** processor_compiler importa o cancelamento em vez de ler window ([177f463](https://github.com/nipscernlab/aurora/commit/177f463807cde16ff65a0b12e1d8da2725de7b4e))
* **compilacao:** um so lugar responde qual e o fonte de um processador e em que linguagem ([bff7016](https://github.com/nipscernlab/aurora/commit/bff7016d1e11dc7a2f281156558f6a943edee7ee))
* **compile:** main/ipc/compile vira .ts ([b0ac71d](https://github.com/nipscernlab/aurora/commit/b0ac71db33ad784e496a759e28b35f04ebfc7357))
* **hardware:** o teste de hardware no Verilator sai do compilation_module para teste_de_hardware.ts ([45eee72](https://github.com/nipscernlab/aurora/commit/45eee72a39ae14145bf23989f9553588ea16150d))
* **hierarquia:** hierarchy_parser vira .ts, com o no da arvore tipado ([cba9a09](https://github.com/nipscernlab/aurora/commit/cba9a09f3b4a5cec4f70b777611a275409661d37))
* **hierarquia:** hierarchy_view vira .ts ([28f1c5c](https://github.com/nipscernlab/aurora/commit/28f1c5c943ed8c23cdaa13fe505b69fc6fde7ba6))
* **historico:** run_history importa o ProjectStore em vez de ler window.currentProjectPath ([84f9982](https://github.com/nipscernlab/aurora/commit/84f9982dce31e99785ebd8887af099b08edc19f3))
* **ia:** a citacao do manual sai da classe, com as duas formas de resultado travadas ([aa5a831](https://github.com/nipscernlab/aurora/commit/aa5a831255b4f993675cf6afa0a6f9b15c897efa))
* **ia:** a regra de sandbox das referencias a arquivo sai da classe e ganha teste ([d227866](https://github.com/nipscernlab/aurora/commit/d227866794fa3fa635b93c107b7860c51c1e1611))
* **ia:** a rolagem do chat sai do ai_assistant_manager para rolagem_do_chat.ts ([233c387](https://github.com/nipscernlab/aurora/commit/233c387e85603d3fdc9bc7a3742aa3d23a9cb40c))
* **ia:** a tarefa em segundo plano sai do ai_assistant_manager para tarefa_em_segundo_plano.ts ([0f25807](https://github.com/nipscernlab/aurora/commit/0f25807586249a122445ba91840256a6a482a8b3))
* **ia:** ai_assistant_manager vira .ts ([ad17fc0](https://github.com/nipscernlab/aurora/commit/ad17fc0c3fb1862b75d52083cf19141181ae9ade))
* **ia:** ai_mark vira .ts ([0e47978](https://github.com/nipscernlab/aurora/commit/0e479783beebdb4c459575fa14683abf5d8d8c5f))
* **ia:** ai_metadata e provider_view viram .ts ([f0393b5](https://github.com/nipscernlab/aurora/commit/f0393b55bd967a10642df194e3cbb625d09aa6d7))
* **ia:** api_tutorial e chat_history viram .ts ([4fd6f8f](https://github.com/nipscernlab/aurora/commit/4fd6f8f98ca3e15868f8a879e333484bed7b5228))
* **ia:** as citacoes do manual saem do ai_assistant_manager para citacoes_do_chat.ts ([416a72f](https://github.com/nipscernlab/aurora/commit/416a72f0961ced361e8d0a4683019b769b8e013f))
* **ia:** chat_scroll vira .ts ([be6450b](https://github.com/nipscernlab/aurora/commit/be6450b42166790a022d02eebe773ab3581e8dfe))
* **ia:** chat_turn vira .ts ([b140ec5](https://github.com/nipscernlab/aurora/commit/b140ec50d04c6b804fefc5cbadf5774c15e53612))
* **ia:** estado da conexao, link externo e caminho citado saem do ai_assistant_manager ([acd6150](https://github.com/nipscernlab/aurora/commit/acd6150d4c8ec6b9af01164891bde4a01c56262b))
* **ia:** o attachListeners se divide pelos modulos donos de cada controle ([4ff6e6c](https://github.com/nipscernlab/aurora/commit/4ff6e6c3f03b9f7fec060b4ebb59818964e2be35))
* **ia:** o chat_attachments vira .ts ([6b50fa9](https://github.com/nipscernlab/aurora/commit/6b50fa9aadf7ba8c908541ac06efc102cbf04829))
* **ia:** o chat_render vira .ts ([6b1aedd](https://github.com/nipscernlab/aurora/commit/6b1aedde54d47a44f97aae7762b834553243c25b))
* **ia:** o ciclo da conversa sai do ai_assistant_manager para conversas_do_chat.ts ([c0bf5bb](https://github.com/nipscernlab/aurora/commit/c0bf5bbd1e121d56432b92781d640c3539530c7b))
* **ia:** o contexto do turno e a abertura de referencia saem do ai_assistant_manager ([47601d3](https://github.com/nipscernlab/aurora/commit/47601d33848b5eaec6840204f88acc2af53d101c))
* **ia:** o desenho da fila e o aviso de assinatura saem do ai_assistant_manager ([6beecf9](https://github.com/nipscernlab/aurora/commit/6beecf9ee566e248dcc59a0c2ce71d1ecb376321))
* **ia:** o desenho do stream sai do ai_assistant_manager para desenho_do_stream.ts ([b7b2849](https://github.com/nipscernlab/aurora/commit/b7b28491423e27821455f39f991feafdf9456fbf))
* **ia:** o envio e as filas de espera saem do ai_assistant_manager para envio_do_chat.ts ([f2411d3](https://github.com/nipscernlab/aurora/commit/f2411d3dbef93b5095b6fc9bd1451f32e07dcc87))
* **ia:** o layout do painel sai do ai_assistant_manager para layout_do_painel.ts ([2390766](https://github.com/nipscernlab/aurora/commit/2390766a19fc8e3d9300a5a72ff41aa72ca9b6ae))
* **ia:** o molde HTML do painel sai do initialize para molde_do_painel.ts ([9f0976a](https://github.com/nipscernlab/aurora/commit/9f0976a42981134cde3b633d517460a2c6a2025f))
* **ia:** o painel de IA le o projeto do ProjectStore, nao de window ([f88d13c](https://github.com/nipscernlab/aurora/commit/f88d13cc79fc1808094c713329d76923297cafb4))
* **ia:** o popover de provedor e modelo sai do ai_assistant_manager para provedores_do_painel.ts ([f808245](https://github.com/nipscernlab/aurora/commit/f80824535f7193dab0cc85ace5c2045e0c6189bd))
* **ia:** o system_prompt vira .ts ([631329a](https://github.com/nipscernlab/aurora/commit/631329a072b29b27c6a4c194f063d46ca26e5608))
* **ia:** o texto dos chips de ferramenta sai da classe de 4119 linhas ([bcafea1](https://github.com/nipscernlab/aurora/commit/bcafea16f6a28161fbf880d3b623a781c45cdce2))
* **ia:** o turno sai do ai_assistant_manager para turno_do_chat.ts e eventos_do_stream.ts ([93a256f](https://github.com/nipscernlab/aurora/commit/93a256f21956338d06bce319565edca08d06b65c))
* **ia:** os anexos do composer saem do ai_assistant_manager para js/ai/anexos_do_chat.ts ([8d4e182](https://github.com/nipscernlab/aurora/commit/8d4e18235a6abf22e2d8a7f5895c664580b83e47))
* **ia:** os baloes saem do ai_assistant_manager para baloes_do_chat.ts ([c5363c2](https://github.com/nipscernlab/aurora/commit/c5363c2723d3778f209fb55fc6bb3572ad891e83))
* **ia:** os cartoes de permissao e de pergunta saem do ai_assistant_manager para perguntas_inline.ts ([0dfec89](https://github.com/nipscernlab/aurora/commit/0dfec8924c975deb9a8c6e7325029db30c6fceeb))
* **ia:** os chips de ferramenta saem do ai_assistant_manager para chips_de_ferramenta.ts ([16074e3](https://github.com/nipscernlab/aurora/commit/16074e3c65986aa113049e7ac4796917e2ab9fc3))
* **ia:** os indicadores do turno saem do ai_assistant_manager para indicadores_do_turno.ts ([8c0f726](https://github.com/nipscernlab/aurora/commit/8c0f7260532361e316a451a3449d620ea59cb8ac))
* **ia:** saem startTutorial, toggleHistory e handleHistoryClick, que ficaram sem chamador ([f5de821](https://github.com/nipscernlab/aurora/commit/f5de821e84a945fe96d980c84ec4d4b1a65aaf07))
* **ia:** tool_call_text vira .ts ([8ed3c36](https://github.com/nipscernlab/aurora/commit/8ed3c36519a990e8e0924cb6696ba18fd27e1464))
* **ia:** tool_permission vira .ts ([abb1a82](https://github.com/nipscernlab/aurora/commit/abb1a822d6bb266d74e60d03ec03e677a923a955))
* **layout:** pane_size vira .ts ([77acc49](https://github.com/nipscernlab/aurora/commit/77acc4924a76d4685518d4df2a1205f51e830927))
* **main:** paths vira .ts ([4ab5eb6](https://github.com/nipscernlab/aurora/commit/4ab5eb63707c237445c722ff7e18d30b8fd7b0ac))
* **nomes:** as regras de nome de arquivo param de existir em dois lugares ([ec7d8b4](https://github.com/nipscernlab/aurora/commit/ec7d8b41a4acae5466465b4ebc7cf7518b38187b))
* **onda:** abrir o visualizador e o layout do Surfer saem do compilation_module ([be3973a](https://github.com/nipscernlab/aurora/commit/be3973ab8e70b9fd8262cb35b43cdddfc5084059))
* **onda:** dump_guard vira .ts ([413c2af](https://github.com/nipscernlab/aurora/commit/413c2aff72e2f304c92735a9a0ab0fccb187cb5b))
* **onda:** fopen_paths vira .ts ([456a493](https://github.com/nipscernlab/aurora/commit/456a49350aa42eba4c7286253a1cb0b790767ae7))
* **onda:** o .gtkw que o GTKWave abre sai para layout_do_gtkwave.ts ([568a99f](https://github.com/nipscernlab/aurora/commit/568a99f404aebad5fb1d0f2b439000cf1d93590a))
* **onda:** o cabecalho do FST sai para cabecalho_do_dump.ts, e o _stageProcessorMemoryFiles sem chamador sai ([5ef797b](https://github.com/nipscernlab/aurora/commit/5ef797bc5953c4437e6e9b8fd4e7978e61e29159))
* **onda:** o preparo do Wave e o Icarus saem do compilation_module ([606159d](https://github.com/nipscernlab/aurora/commit/606159d822cf453931da2a352a3549d4bd6ff45d))
* **onda:** o Verilator do Wave e o Fast Sim saem para verilator_da_onda.ts ([3f544cc](https://github.com/nipscernlab/aurora/commit/3f544cc4e8fadc01a28e10a67279c8ebd0364a85))
* **onda:** surfer_tab_preference e prism_wave_layout viram .ts ([9494939](https://github.com/nipscernlab/aurora/commit/94949394652398cb5357ecb601bf244d79483ec1))
* **onda:** verilator_trace_rules vira .ts ([033496f](https://github.com/nipscernlab/aurora/commit/033496fc9872bdbc7b8cbdb1f309d557b8de5798))
* **onda:** wave_config_manager vira .ts ([dd57a68](https://github.com/nipscernlab/aurora/commit/dd57a68329b98209cdce475abf811a1db9e839f6))
* **onda:** wave_signal_validator vira .ts ([0f516a4](https://github.com/nipscernlab/aurora/commit/0f516a4abd0b88a0c57633524e160edcedf711ba))
* **ponte:** sai o canal check-process-running, que ficou sem chamador ([db9d2f6](https://github.com/nipscernlab/aurora/commit/db9d2f6f6b2db29b8024cdf9c487c146112f8b12))
* **prism:** gen-prism-skins vira .mts ([6bacda7](https://github.com/nipscernlab/aurora/commit/6bacda79989e120635b6d794785078bc9d003973))
* **prism:** main/ipc/prism vira .ts ([8398f30](https://github.com/nipscernlab/aurora/commit/8398f304c59e4e83ceb397be936d44268ec07cb0))
* **prism:** prism-skin-standard vira .mts ([5996729](https://github.com/nipscernlab/aurora/commit/59967299bd741de2bc91e9b05f6dc13e0e6d636c))
* **processador:** o cabecalho de hardware passa a ser lido num lugar so, e enxerga C++ ([346420a](https://github.com/nipscernlab/aurora/commit/346420aa20868ac615fcf16c67a73248625563f6))
* **processador:** os numeros de um processador novo passam a morar num lugar so ([734a8c0](https://github.com/nipscernlab/aurora/commit/734a8c0b392d56715dbd1c3f6feedffe976ec228))
* **projeto:** fechar e excluir o projeto viram .ts, e ninguem mais le window.currentSpfPath ([1028fae](https://github.com/nipscernlab/aurora/commit/1028fae44c54e60da638145fbb6f6e4244be0849))
* **projeto:** o ProjectStore deixa de espelhar o .spf em window.currentSpfPath ([b2fb994](https://github.com/nipscernlab/aurora/commit/b2fb9945d17f74f7a4fef9f09562a4f1f7b8007a))
* **projeto:** o relatorio de arquivos faltando e a interface do projeto saem do project_manager ([076e373](https://github.com/nipscernlab/aurora/commit/076e3738fb936405ef4c3ff3ecc06db876e44a47))
* **projeto:** spec_factory e command_overrides importam o ProjectStore em vez de ler window ([e51000f](https://github.com/nipscernlab/aurora/commit/e51000fe2d7059ca8519fb82100fe9106a12886e))
* **python:** pylib_paths vira .ts ([bcc274a](https://github.com/nipscernlab/aurora/commit/bcc274ae7bf13c2ba999df23c58530b1e0c1ae79))
* **regras:** o sync-sapho-rules vira .mts ([68c3877](https://github.com/nipscernlab/aurora/commit/68c3877d180c34373be40af5802f0b3d9c0b80c0))
* **scripts:** bench vira .mts ([4437053](https://github.com/nipscernlab/aurora/commit/4437053dec65f0d2fc010008ceb622cae0ca788a))
* **scripts:** capture-media vira .mts ([45f1507](https://github.com/nipscernlab/aurora/commit/45f1507c7cf952f3c8f02e4a4a053ac3d625066e))
* **scripts:** check-component-drift vira .mts ([bc2c42a](https://github.com/nipscernlab/aurora/commit/bc2c42a88185a0d4cee3735716e3cc874c9a9a03))
* **scripts:** verify-components vira .mts ([9a9a071](https://github.com/nipscernlab/aurora/commit/9a9a071f48302a7fe549561145f322bdbfbd7a76))
* **simulacao:** o apoio comum das simulacoes sai do compilation_module ([f26784e](https://github.com/nipscernlab/aurora/commit/f26784ebaea856ebe5a42a6bbee9641b1ac00d85))
* **spf:** o processo principal e o renderer param de ler o .spf com dois parsers ([8633c86](https://github.com/nipscernlab/aurora/commit/8633c8628176d6fd9e65a426d0e91dd2247529df))
* **terminal:** o error_locations vira .ts ([4085c87](https://github.com/nipscernlab/aurora/commit/4085c8760f209087423614b57c218559c24cb527))
* **terminal:** o link de arquivo relativo resolve contra a pasta do ProjectStore, nao a de window ([6944745](https://github.com/nipscernlab/aurora/commit/6944745753f478d41d4071d9706375526a7f314a))
* **terminal:** o progress_line vira .ts ([04e9bdf](https://github.com/nipscernlab/aurora/commit/04e9bdf4383045b13e8b6a37a9009067b021a58c))
* **terminal:** o shell do TCMD nasce na pasta que o ProjectStore diz, nao na de window ([d595475](https://github.com/nipscernlab/aurora/commit/d59547501a4983195c8ff90286fff22ef107dfb4))
* **terminal:** o shell do TCMD vira .ts ([2245bf8](https://github.com/nipscernlab/aurora/commit/2245bf8367775241692fff0c92c0db04be11943c))
* **terminal:** o terminal_module se divide em quatro modulos .ts ([d873c6e](https://github.com/nipscernlab/aurora/commit/d873c6eb5abeddd70d2d655f17b74e3dd887194c))
* **terminal:** o terminal_module vira .ts ([bcaed5c](https://github.com/nipscernlab/aurora/commit/bcaed5c427cf220b81f32392ab3cbfb5ff42dfe0))
* **terminal:** os links da saida saem do terminal_module para links_do_terminal.ts ([c5b29e3](https://github.com/nipscernlab/aurora/commit/c5b29e3ce809efbb32669eb4cee01bed41cfdb6f))
* **terminal:** problems_panel, terminal_excerpt e tab_orientation viram .ts; js/terminal fica sem .js ([5d9f314](https://github.com/nipscernlab/aurora/commit/5d9f314a03f515884b21907301f6f644def2b48c))
* **terminal:** terminal e aurora-terminal viram .ts, e sai o terminal.d.ts escrito a mao ([7090921](https://github.com/nipscernlab/aurora/commit/70909217a4e0dfe2c9b78f7fde79e7bf5e169249))
* **tipos:** a vista de pastas vira .ts em strict, pelo conversor, e le o projeto do ProjectStore ([d392177](https://github.com/nipscernlab/aurora/commit/d392177ed2f4d9c009524ec7b8680b185c4cff87))
* **tipos:** active_processor vira .ts em strict, e ganha o teste que nao tinha ([0dbe328](https://github.com/nipscernlab/aurora/commit/0dbe328638d2deaffc31fc3326b2fc8d4732f89f))
* **tipos:** ai/memory vira .ts em strict, pelo conversor ([4a44cc4](https://github.com/nipscernlab/aurora/commit/4a44cc4159016d8f0704a2a1c68369b8c58e6eee))
* **tipos:** bug_report vira .ts em strict ([cf46d04](https://github.com/nipscernlab/aurora/commit/cf46d041af130ebaff26346a972f590e5e832499))
* **tipos:** callbacks done(err, val), tipos que faltavam e typedefs incompletos saem da catraca ([669bdc4](https://github.com/nipscernlab/aurora/commit/669bdc40b8360e4b245225127754a3247bc46f23))
* **tipos:** citacoes vira .ts em strict ([59bc2e9](https://github.com/nipscernlab/aurora/commit/59bc2e97761d6a59d27da5acf5a99470a9275be2))
* **tipos:** cli_manifest vira .ts com os dados num .json ao lado, e o sync deixa de reescrever codigo por regex ([da67dc0](https://github.com/nipscernlab/aurora/commit/da67dc05c1a1bc402cde69a17284bf85e5a6c905))
* **tipos:** dialog_manager, help_link e status_updater viram .ts, e a conta de .d.ts a mao cai para um ([8b07ba2](https://github.com/nipscernlab/aurora/commit/8b07ba22a86dba74f376d18d4541c8e65866e74c))
* **tipos:** git_decorations vira .ts em strict, pelo conversor ([b5f41b2](https://github.com/nipscernlab/aurora/commit/b5f41b2478b704dbcc58bb71e8919c69ba29e84f))
* **tipos:** git, historico, as duas autenticacoes e tres scripts saem da catraca ([20aaeac](https://github.com/nipscernlab/aurora/commit/20aaeacb1dd868f4755d4c3b3179b511bd0a121e))
* **tipos:** github_forget vira .ts em strict ([a36afe1](https://github.com/nipscernlab/aurora/commit/a36afe1242a247319c20f46a1c6aa9f751305f9a))
* **tipos:** grammars do tree-sitter vira .ts em strict ([3cb8a84](https://github.com/nipscernlab/aurora/commit/3cb8a845765a052d195cd9b2e5efe7f271c0c3c7))
* **tipos:** inv_filter, material_icons e tree_view viram .ts em strict, pelo conversor ([1c7cbf0](https://github.com/nipscernlab/aurora/commit/1c7cbf01ac3f31446709e6620304941050effe98))
* **tipos:** ipc/git vira .ts em strict, pelo conversor ([ef416ee](https://github.com/nipscernlab/aurora/commit/ef416ee1706ca890a6bbd260927ce4575fa723db))
* **tipos:** o PRISM vira .ts em strict, e a catraca cai de 503 para 99 ([abdca40](https://github.com/nipscernlab/aurora/commit/abdca4034385bcaa0e046c41ee97d218cb34e04b))
* **tipos:** o project_manager vira .ts em strict, pelo conversor ([5fdfe59](https://github.com/nipscernlab/aurora/commit/5fdfe59b4637fbdb48432b111e2ecdff9260576d))
* **tipos:** o que sobrou do compilation_flow vira .ts em strict, pelo conversor ([c34ed3d](https://github.com/nipscernlab/aurora/commit/c34ed3dd876d62277058da3f205a35d3c696841e))
* **tipos:** o registro de componentes vira .ts em strict ([80aeb7b](https://github.com/nipscernlab/aurora/commit/80aeb7b3d9acd18741540db8071b9833e58017cc))
* **tipos:** os 25 arquivos que so tinham parametro sem tipo saem da catraca ([7cc8bff](https://github.com/nipscernlab/aurora/commit/7cc8bff513e5d534348a16915adcf3019bb3f74a))
* **tipos:** os botoes de recolher e de backup da arvore viram .ts, e leem o projeto do ProjectStore ([2eedb60](https://github.com/nipscernlab/aurora/commit/2eedb60c48099b5ba0d7bc00faad2f026eb20fe1))
* **tipos:** os canais de componentes viram .ts em strict ([fd0b7d7](https://github.com/nipscernlab/aurora/commit/fd0b7d780104743dc0433fc719109ee28de592ec))
* **tipos:** preview vira .ts em strict ([6bdc5fc](https://github.com/nipscernlab/aurora/commit/6bdc5fcd3d79b102e7444852b1c8d970b6e0a029))
* **tipos:** prism_vcd vira .ts em strict ([56b081b](https://github.com/nipscernlab/aurora/commit/56b081b5eaecba83fe50a47c5689d5647a6e9724))
* **tipos:** process_registry vira .ts, e o spawnTracked diz quando os pipes existem ([6764335](https://github.com/nipscernlab/aurora/commit/67643353556550b1410b858e41e6f2300f9bb267))
* **tipos:** processor_compiler vira .ts em strict, com as fronteiras dele declaradas ([3b8f8ff](https://github.com/nipscernlab/aurora/commit/3b8f8ffe930a8008e51c72f70799d06d707d868f))
* **tipos:** processor_hub vira .ts em strict ([f03f048](https://github.com/nipscernlab/aurora/commit/f03f04858f9d216cb764d9ff42cb3a9b805d320b))
* **tipos:** project_paths vira .ts em strict ([8b6ee93](https://github.com/nipscernlab/aurora/commit/8b6ee9373591a1283d3b709367045080068f3dea))
* **tipos:** project_store vira .ts em strict, pelo conversor ([722446b](https://github.com/nipscernlab/aurora/commit/722446b65a967ea4d8296ad0f711b2681c558940))
* **tipos:** project_temp, api_reply e verilog_stats viram .ts, e os tres .d.ts escritos a mao somem ([f1808d3](https://github.com/nipscernlab/aurora/commit/f1808d3d5cccbba75d5c36d3e02beb2a38c23bd1))
* **tipos:** protected_flags vira .ts em strict, e ganha o teste que nao tinha ([119aa68](https://github.com/nipscernlab/aurora/commit/119aa6812a372dace07fa0fd801ccc55f5601b53))
* **tipos:** provider da IA vira .ts em strict ([226325b](https://github.com/nipscernlab/aurora/commit/226325ba7c1e349065964754291fe4238df81fe4))
* **tipos:** pylib_manager vira .ts em strict, e a catraca cai de 99 para 62 ([f5e169a](https://github.com/nipscernlab/aurora/commit/f5e169ab9b3991bc0222665f6914899ba3319164))
* **tipos:** run_history vira .ts em strict, pelo conversor ([2e5e622](https://github.com/nipscernlab/aurora/commit/2e5e6224bf493b89c1da322a10178464d14c7a28))
* **tipos:** run_log do main vira .ts em strict ([6db643d](https://github.com/nipscernlab/aurora/commit/6db643dfebab409c5ebc2aabf46aec1ac90142a0))
* **tipos:** run_log, problem_store e as preferencias de onda viram .ts em strict, pelo conversor ([88c6215](https://github.com/nipscernlab/aurora/commit/88c62158cec757d74eb69644eb28ff1006695b7a))
* **tipos:** slang_lsp vira .ts em strict, pelo conversor ([dcd8f9c](https://github.com/nipscernlab/aurora/commit/dcd8f9cd201a6e739d075b6d51fa74b0f13ba0ca))
* **tipos:** tab_utils vira .ts em strict ([3d9847f](https://github.com/nipscernlab/aurora/commit/3d9847f528dff61015d566dd0c42d12fd1b87cba))
* **tipos:** verible_lsp vira .ts em strict, pelo conversor automatico ([2c68cef](https://github.com/nipscernlab/aurora/commit/2c68cefde269baa71379761020a21396676268f4))
* **tipos:** wave_toolchain, gtkw_custom e a preferencia de janelas do Surfer viram .ts em strict, pelo conversor ([c6ca082](https://github.com/nipscernlab/aurora/commit/c6ca0823ae891b54c9c9d80169208ba6cf31d238))
* **verilog:** as duas checagens de sintaxe saem para checagem_de_sintaxe.ts ([54007cd](https://github.com/nipscernlab/aurora/commit/54007cd82c29865442679f062d2ba5a28b35593a))


### Documentation

* CODEMAP.md, o mapa do codigo para quem chega, e o ARCHITECTURE aponta para os .ts ([af7e2cf](https://github.com/nipscernlab/aurora/commit/af7e2cf20ba3c732682f1c21d380d141a9311e1e))
* **contributing:** arquivo grande tambem e convertido inteiro para TypeScript ([84a59ff](https://github.com/nipscernlab/aurora/commit/84a59ff82ae2ee680c86a66bdc74015af9d0a6ec))
* **contributing:** o que o mantenedor precisa saber de release, token e assinatura ([cb8c271](https://github.com/nipscernlab/aurora/commit/cb8c271ad2e5a6c91a9b242712eb2673108a6ecc))
* **contributing:** toda mudanca sai em TypeScript e com as linhas tocadas cobertas por teste ([f44345c](https://github.com/nipscernlab/aurora/commit/f44345c553d7070532032420d14b0b551acd63c7))
* **github-auth:** o OAuth App do login de um clique agora e da organizacao ([33e85ed](https://github.com/nipscernlab/aurora/commit/33e85ed300f774623957b8dfde9ee18e84ce813a))
* **ia:** o cabecalho do api_tutorial dizia que o bloco ia sem cache, e vai no systemFixo desde o 568cbd74 ([2b95197](https://github.com/nipscernlab/aurora/commit/2b9519720ede13f63d969ce856e736cf013422b3))
* o compilation_module dividido, no TODO, no ARCHITECTURE e no CODEMAP ([246088a](https://github.com/nipscernlab/aurora/commit/246088ae4b6d0c348c8eabe4ca2a014e15a1ce0f))
* **python:** pylib_paths cita o verify-components.mts ([44236e4](https://github.com/nipscernlab/aurora/commit/44236e49eba2f5384a09f89e2e65660a932b37e1))
* **referencia:** a referencia tecnica passa a descrever o ISA e o HDL do yanc v5.5 ([a0598c6](https://github.com/nipscernlab/aurora/commit/a0598c63298f714116aab3e4689d3ad44ce28f02))
* **referencia:** a tag do yanc e v5.6, e o ISA vale desde a v5.5 ([1ae6f63](https://github.com/nipscernlab/aurora/commit/1ae6f631af864849f2c00b711d6c9cba17a85b4b))
* TODO secao 7 e ARCHITECTURE secao 13 registram a Fase 1 do C++ e o lugar unico do fonte ([7ded6cf](https://github.com/nipscernlab/aurora/commit/7ded6cf4e8d15ad2ae17d10f165df23803f3bab4))
* **todo:** a catraca em 20 erros, os scripts que viraram .mts e o vazamento do capture-media ([6a08919](https://github.com/nipscernlab/aurora/commit/6a089190aabfbcf57756a77b2ee5ed9386432bc7))
* **todo:** a Fase 2 do C++ passa a dizer o que ja saiu ([8ac0c73](https://github.com/nipscernlab/aurora/commit/8ac0c730d228d82657d7096beeb13ecca4072529))
* **todo:** a ordem do 13.2 e do 13.3 muda para gigante por gigante, e o compilation_flow saiu ([a1f45a4](https://github.com/nipscernlab/aurora/commit/a1f45a43da7072ed3d7ddbeb6436fd3bf3e0828d))
* **todo:** a passagem da manutencao e o fim da transicao entram na secao 11 ([6b01471](https://github.com/nipscernlab/aurora/commit/6b01471eb1f8bddbfb5e7621b2e914a0c6e36d23))
* **todo:** andamento do 13.2, o que ja le do ProjectStore e o que falta ([0ba607a](https://github.com/nipscernlab/aurora/commit/0ba607a1a68870146c2dbce0c3376a7be25e5c54))
* **todo:** as duas pendencias do compilation_module fechadas ([f6be55e](https://github.com/nipscernlab/aurora/commit/f6be55e6eeb79ccaa11dde8f98310d6ef98b74ff))
* **todo:** as pendencias abertas nesta sessao entram na lista, e o estado sai de agosto ([925a7f5](https://github.com/nipscernlab/aurora/commit/925a7f535385e76a3e3720c13c4a98ee6eab547c))
* **todo:** estado do 13.2 e 13.3 em 26/09 ([1b2e3b3](https://github.com/nipscernlab/aurora/commit/1b2e3b30b899e5dbfd5370332f08aafac719b632))
* **todo:** estado do 13.2 no fim da sessao de 25/09 ([182c92b](https://github.com/nipscernlab/aurora/commit/182c92ba566a7dbe6bc5339a1fc40975c4d11475))
* **todo:** o 13.2 com 9 leituras restantes, a arvore convertida e o fim do ciclo de import ([aa05930](https://github.com/nipscernlab/aurora/commit/aa059308b8e8d4db127df7fc499435f90cf85123))
* **todo:** o ai_assistant_manager em 1477 linhas, o que sobra e as instabilidades por nome ([5c89dca](https://github.com/nipscernlab/aurora/commit/5c89dcafab5205e04d060a4f779ff04edace56cf))
* **todo:** o ai_assistant_manager em 2065 linhas e o que sobra nele ([c6ce91c](https://github.com/nipscernlab/aurora/commit/c6ce91c99d0df3903918ed06b0a25f4eaf4e8a2b))
* **todo:** o ai_assistant_manager fechado, de 3679 linhas .js para 543 .ts ([550192e](https://github.com/nipscernlab/aurora/commit/550192e22fff57087e263408ae6412d1553412a9))
* **todo:** o andamento do ai_assistant_manager no 13.3 ([69cbb9a](https://github.com/nipscernlab/aurora/commit/69cbb9ab5f780b13e0f52fc6ca258bbfac3d0899))
* **todo:** o andamento do compilation_module ([715cdb6](https://github.com/nipscernlab/aurora/commit/715cdb653aef0e5dc20bfdd12aec1bb56b420eb0))
* **todo:** o Arthur ja e dono da organizacao nipscernlab ([57b46ca](https://github.com/nipscernlab/aurora/commit/57b46cabd9e06beea5cd130611658fbb6c49dd14))
* **todo:** o aurora_api dividido, os dois defeitos de envelope e o E2E instavel ([96de2dd](https://github.com/nipscernlab/aurora/commit/96de2dd54c85a0371b38caa5c4eeea7f990c8595))
* **todo:** o certificado de producao da SignPath esta em CSR PENDING ([1426604](https://github.com/nipscernlab/aurora/commit/14266045ce446f96376108ebf9a57620fbb062ca))
* **todo:** o compilation_module em curso no 13.3 ([1b47730](https://github.com/nipscernlab/aurora/commit/1b47730b889d815f6d516e0ad25a7c13d8de39e7))
* **todo:** o painel de IA le o projeto do store; sobra a leitura do renderer.js ([7afeb09](https://github.com/nipscernlab/aurora/commit/7afeb0910a1ba19486be705cfc85b67ab389ef4b))
* **todo:** o plano de desmacarronar e o que falta da migracao para TypeScript ([869fd0b](https://github.com/nipscernlab/aurora/commit/869fd0b785705536f2f0f221b2167a13de98eb45))
* **todo:** o que saiu do painel de IA em 26/09 ([a580d69](https://github.com/nipscernlab/aurora/commit/a580d69d1e7c11b43c7c313dc90faf4fec4b295f))
* **todo:** ponto de retomada do desmacarronar, com o proximo passo e o que ficou aberto ([e9472e4](https://github.com/nipscernlab/aurora/commit/e9472e4ddcd48e478f11b76233aec795b6b31a01))
* **todo:** sai a nota do stash antigo, que era a troca HDL para SAPHO ja na main ([973c9b3](https://github.com/nipscernlab/aurora/commit/973c9b306b4110f9310ede7f68ba4cf231bce510))
* **todo:** terminal_module dividido e js/terminal sem .js ([73abac8](https://github.com/nipscernlab/aurora/commit/73abac8a37d0a90ff20860cda70879fb6ccb328b))


### Build

* o conversor de .js para .ts entra no repositorio, com a dependencia typescript-5 ([ccca1a4](https://github.com/nipscernlab/aurora/commit/ccca1a496d76c5d7688e1e8951f78dd7669e02b7))
* **ts:** tsconfig.main.json emite CommonJS para o main/, e binary_allowlist e o primeiro .ts de la ([e4cf100](https://github.com/nipscernlab/aurora/commit/e4cf100c17a891f5696de1358a82bdd444c97157))

## [6.20.0](https://github.com/nipscernlab/aurora/compare/v6.19.1...v6.20.0) (2026-09-16)


### Features

* **yanc:** o compilador sobe para a v5.4, e a IDE reconhece a diretiva #FROUND ([8120536](https://github.com/nipscernlab/aurora/commit/812053675dca084eb58ef1a5f1bfe4829b73c3e5))


### Bug Fixes

* **components:** atualiza o YANC para a v5.4 ([96fbe86](https://github.com/nipscernlab/aurora/commit/96fbe8669b41af2703f15d9928492303df07a53b))

## [6.19.1](https://github.com/nipscernlab/aurora/compare/v6.19.0...v6.19.1) (2026-09-14)


### Bug Fixes

* **projeto:** a config do projeto grava a raiz de hoje, e o estado de onda sai da pasta de fonte ([4427397](https://github.com/nipscernlab/aurora/commit/442739774c7105648325b1683f2b2e9d3b3751c0))
* **projeto:** o .gtkw escolhido sobrevive a troca de computador ([37f177d](https://github.com/nipscernlab/aurora/commit/37f177d6e762847928ff7ddd5698aa3952b7b0d5))

## [6.19.0](https://github.com/nipscernlab/aurora/compare/v6.18.0...v6.19.0) (2026-09-14)


### Features

* **ia:** a citacao do manual passa a funcionar tambem pela assinatura ([c49de72](https://github.com/nipscernlab/aurora/commit/c49de7205e1e992e17a6d1fc30ba79227933d7dc))
* **ia:** clicar na citacao abre o manual na frase, e nao no topo da pagina ([3c85903](https://github.com/nipscernlab/aurora/commit/3c8590336a6d20b99f1026d02c22f65533a63b20))


### Bug Fixes

* **ia:** a citacao verificada aparecia so pelo caminho de API ([dd93e80](https://github.com/nipscernlab/aurora/commit/dd93e80631c7d04f105dd3dd67bf681eae9d61c0))
* **ia:** o titulo do painel encolhe com reticencias em vez de quebrar e sumir ([1d9eda5](https://github.com/nipscernlab/aurora/commit/1d9eda56100cad07c4ae4a64c21f80d00bbe195d))

## [6.18.0](https://github.com/nipscernlab/aurora/compare/v6.17.1...v6.18.0) (2026-09-13)


### Features

* **ia:** a resposta sobre o manual vem com o trecho real que a sustenta ([72ffbd8](https://github.com/nipscernlab/aurora/commit/72ffbd80450da3d6f0a2f5c84947819a38319e27))
* **ia:** o cache de prompt para de ser jogado fora, e o esforco e por tarefa ([4fa7429](https://github.com/nipscernlab/aurora/commit/4fa74298662b148bdc76c92774e2a738305d0494))


### Bug Fixes

* **terminal:** as abas nao encolhem ate ficar ilegiveis, e a fileira fica centrada ([cd31522](https://github.com/nipscernlab/aurora/commit/cd31522aa67ad198b04a33038425de2864e5965e))


### Performance

* **ia:** o tutorial para de mandar as ferramentas duas vezes, e o que sobra vai para o cache ([568cbd7](https://github.com/nipscernlab/aurora/commit/568cbd74d8f559d17571f4826f60cd914b6f4d69))

## [6.17.1](https://github.com/nipscernlab/aurora/compare/v6.17.0...v6.17.1) (2026-09-13)


### Bug Fixes

* **components:** a caixa de selecao nao muda durante o download ([e42d4e7](https://github.com/nipscernlab/aurora/commit/e42d4e7d12949ee424c300872c359cce2ae8d9a3))

## [6.17.0](https://github.com/nipscernlab/aurora/compare/v6.16.0...v6.17.0) (2026-09-13)


### Features

* **editor:** a dica de arquivo vazio vale para qualquer arquivo ([51ce5e7](https://github.com/nipscernlab/aurora/commit/51ce5e71d6ccc125b3ce8b642cc10b935fbf9386))
* **editor:** erro de compilador vira marcador, e nao so texto no terminal ([e33ddc1](https://github.com/nipscernlab/aurora/commit/e33ddc1fed618ed53ac9c94f490e5855491fc432))
* **editor:** historico local por arquivo, com diff de verdade ([7e391f9](https://github.com/nipscernlab/aurora/commit/7e391f993156a0ca3cf9a765d5f4eae7f7f9c12f))
* **editor:** include clicavel, e hover com largura e driver do sinal ([6aa8fd6](https://github.com/nipscernlab/aurora/commit/6aa8fd6ba45e87542a5cb56f4912ecb97bb0c859))
* **editor:** nome da porta inline na conexao por posicao ([facbbe7](https://github.com/nipscernlab/aurora/commit/facbbe7d3396b53289458a819f6a38c31035270b))
* **editor:** quick fix do Verible na lampada do editor ([ebd7f46](https://github.com/nipscernlab/aurora/commit/ebd7f46790ba070bb296978f5deea8108ad63b8f))
* **editor:** renomear simbolo com F2, no projeto inteiro ([8220268](https://github.com/nipscernlab/aurora/commit/82202689f764af2e1d6faa32dd467969c121ff70))
* **editor:** sticky scroll, e a fonte que o responsivo desfazia ([78cc897](https://github.com/nipscernlab/aurora/commit/78cc8973a50e2df57a11f6d2c0abad78302c9b41))
* **i18n:** a paleta de comandos fala a lingua da interface ([9ea20bf](https://github.com/nipscernlab/aurora/commit/9ea20bfa98335b3fc8877062669dc34af7029f85))
* **i18n:** os textos soltos no JS passam a falar as duas linguas ([d9de305](https://github.com/nipscernlab/aurora/commit/d9de305bc0d0d5c18c18210441e94b2f0222dd4f))
* **palette:** Ctrl+T leva a qualquer modulo do projeto ([b4bc6e4](https://github.com/nipscernlab/aurora/commit/b4bc6e4786af55fb85fb42a321b6d50d62240d2c))
* **rewind:** marcar ponto e voltar viram botoes na barra ([0ce4df3](https://github.com/nipscernlab/aurora/commit/0ce4df3e4d8dd66fc0352da07886a79be44d7e34))
* **rewind:** voltar o codigo a um ponto, com confirmacao ([eb767da](https://github.com/nipscernlab/aurora/commit/eb767da95da2cd2e22dc2624216420663da3ed82))
* **search:** substituir em todos os arquivos ([c997434](https://github.com/nipscernlab/aurora/commit/c997434f6f6086bab1c8be70ef6733b4442127cc))
* **terminal:** painel de problemas, com contador na barra ([9855e3c](https://github.com/nipscernlab/aurora/commit/9855e3cb73af757a012be3f7abd4508b10d585ea))


### Bug Fixes

* **deps:** fechar os quatro alertas de seguranca, um deles alto ([5788552](https://github.com/nipscernlab/aurora/commit/57885521b3d14def1c20c17f0de6ea67b02ea8a7))
* **i18n:** travessao, ai-slop e texto na lingua errada ([1d53d0c](https://github.com/nipscernlab/aurora/commit/1d53d0c94f1d6ffe83bc1f77260cbc57878eaedb))
* **rewind:** botoes do dialogo com o contrato certo, e ponto barato ([23eea13](https://github.com/nipscernlab/aurora/commit/23eea132bd8bc99213a14c864e2766be33ecb784))
* **run-log:** historico dizia OK para compilacao que falhou ([8848542](https://github.com/nipscernlab/aurora/commit/88485420535f3d5fe376565170a16237ba77895e))

## [6.16.0](https://github.com/nipscernlab/aurora/compare/v6.15.0...v6.16.0) (2026-09-13)


### Features

* card de update minimizavel, aviso de testbench sem $finish, Temp por projeto e desfazer na arvore ([4a31dd1](https://github.com/nipscernlab/aurora/commit/4a31dd15e18c91081a2732c9a37c61cf990ae2eb))
* **dev:** feed de atualizacao local, para testar o card sem publicar release ([f993846](https://github.com/nipscernlab/aurora/commit/f99384669b3ffa74dbe676b39ac1af4878ba6219))
* **project:** excluir projeto para a Lixeira, com contagem de 5 antes de liberar ([4f52d09](https://github.com/nipscernlab/aurora/commit/4f52d09b714ff966de1f47fb1494cae24c897dab))
* **project:** perceber que a pasta do projeto sumiu, em vez de fingir que nao ([19730f4](https://github.com/nipscernlab/aurora/commit/19730f471168a08e789e88014926a18d03051e1e))
* **ui:** tres leituras da casca que pediam so coerencia ([66704da](https://github.com/nipscernlab/aurora/commit/66704dae36970bd840e552af551aeb981f28bf5b))


### Bug Fixes

* **dev:** o feed local serve tambem o .blockmap, quando houver ([e1c0711](https://github.com/nipscernlab/aurora/commit/e1c0711412d3b09d9a0ff557984106b96e4607bf))
* **main:** cada janela fala com o proprio projeto, e nao com o da vizinha ([95ca8c4](https://github.com/nipscernlab/aurora/commit/95ca8c40e50d85929c64ed84a98c2ac75c5a5369))
* **preload:** so 'electron' entra num preload em sandbox; a interface tinha travado ([6dd2a04](https://github.com/nipscernlab/aurora/commit/6dd2a048e98266704def963f7b70e65aca7fed39))
* **prism:** o afastamento do layout chega a tela, e o digito de valor para de fugir do bloco ([af59239](https://github.com/nipscernlab/aurora/commit/af592398968767f569237e23d1a3e99ce1c594aa))
* **project-temp:** recusar raiz relativa ao garantir o .gitignore da .aurora ([fe86cf3](https://github.com/nipscernlab/aurora/commit/fe86cf34155b7c6494bada06eb54ae734ac78879))
* **project:** .aurora e .slang nascem ocultas, e nao so na abertura ([46fa562](https://github.com/nipscernlab/aurora/commit/46fa562fd8bd1666f22181f7f55a80cc7504e46e))
* **security:** fechar as duas portas que a revisao encontrou ([e26a909](https://github.com/nipscernlab/aurora/commit/e26a909a3848351be2188b18bb3ca605298bd7b5))
* **security:** o binario do Verilator so vale dentro de um projeto ABERTO ([fa97a81](https://github.com/nipscernlab/aurora/commit/fa97a81ec6552fadf28b9dbff2b7dbc550802bd8))
* **tree:** botao direito repetido deixa um card de menu, nao uma pilha ([aa8d450](https://github.com/nipscernlab/aurora/commit/aa8d450e676ecbd123e5e391b57c302be8a71feb))
* **tree:** esconder a .aurora tambem na visao de pastas, e cobrir projeto antigo ([12b636e](https://github.com/nipscernlab/aurora/commit/12b636e514dc35e5b9e7723195c858771e27ec77))
* **ui:** a fonte do aplicativo chega aos controles, e a marca-dagua para de encolher no zoom ([7b1e838](https://github.com/nipscernlab/aurora/commit/7b1e83864da63d6d15bc5813f49d32d011a6d35d))
* **ui:** a tipografia volta a seguir a propria escala, e a catraca passa a vigia-la ([cde4431](https://github.com/nipscernlab/aurora/commit/cde44315993c743914f3f7b02906888ab73d593e))
* **ui:** tres padroes que decidiam o que o aluno via na primeira vez ([a94172e](https://github.com/nipscernlab/aurora/commit/a94172ef1d7bfb77fbf94afcb98f799111b8c0fb))
* **wave:** as quatro arestas que a investigacao da corrida deixou a mostra ([8b33552](https://github.com/nipscernlab/aurora/commit/8b33552acfd2457c0be65f17266c3aa1afa8e7a2))
* **wave:** salvar o editor antes de ler o testbench, e nao depois ([344bba4](https://github.com/nipscernlab/aurora/commit/344bba475f2886d5a564809408f9739730cdb99f))

## [6.15.0](https://github.com/nipscernlab/aurora/compare/v6.14.0...v6.15.0) (2026-09-04)


### Features

* **bench:** medidor de desempenho por commit e primeira medicao ([0af1a89](https://github.com/nipscernlab/aurora/commit/0af1a89c55f25f51eb579f6d053666616b1d16bc))
* **compile:** o terminal diz quantos modulos, portas e instancias a compilacao produziu ([b2db575](https://github.com/nipscernlab/aurora/commit/b2db575678c88179091625cc957fe3bfec57045f))
* **editor:** "// New Verilog file" vira dica de arquivo vazio, nao conteudo ([58849db](https://github.com/nipscernlab/aurora/commit/58849db85c249287de79eb4128f2d522320604b4))
* **git:** selecao com ctrl e descarte em lote pelo botao direito ([3896ad5](https://github.com/nipscernlab/aurora/commit/3896ad52bc4ec9b8c7945b761147d51d13fa832e))
* **tree:** lixeira no nome do processador abre a exclusao que ja existia ([b64f003](https://github.com/nipscernlab/aurora/commit/b64f00381d038649f8dd6a2a71e6511c70ef67b8))
* **welcome:** botao que abre a pasta do projeto na lista de recentes ([3b5d10e](https://github.com/nipscernlab/aurora/commit/3b5d10e7bfeb9489f64cd4b7bb26636c0dcf517d))


### Bug Fixes

* **bench:** --runs 0 vale 1, como o contrato diz ([9686f65](https://github.com/nipscernlab/aurora/commit/9686f65e25bcbde185f4618aeb7a138dfaae93d9))
* **ci:** o worker da busca e entrada declarada para o knip ([bf8d43e](https://github.com/nipscernlab/aurora/commit/bf8d43e6434a23ac78d08b6b9d4fbbeb0ab39fab))
* **compile:** mkdir vestigial na pasta ANTIGA dos componentes derrubava a pre-compilacao ([e083886](https://github.com/nipscernlab/aurora/commit/e0838862f3afe4fe9d8a7fb46b71068aa603cf6d))
* **compile:** o aviso do Smart App Control vira dialogo com o caminho e um botao para a Seguranca do Windows ([26c09ee](https://github.com/nipscernlab/aurora/commit/26c09ee5710a9d002851d9b5836e2609f3ebd2ff))
* **compile:** perl e python nao aceitam codigo pela linha de comando no exec-spec ([30c006b](https://github.com/nipscernlab/aurora/commit/30c006b070b0bea647f3a756061b43a7afc520e2))
* **csp:** script-src sem 'unsafe-inline'; os scripts inline viraram arquivos ([53dec72](https://github.com/nipscernlab/aurora/commit/53dec722bb832f9e703eb15dfd57162b9a96af80))
* **deps:** package-lock volta a bater com o package.json ([d381409](https://github.com/nipscernlab/aurora/commit/d38140983f9166acc02e5acc96de973616247628))
* **docs:** o manual offline fica fora da politica de seguranca do app ([25d6e3c](https://github.com/nipscernlab/aurora/commit/25d6e3c1a35d302d5b55aaf3646a1aa212c20319))
* **files:** escrita e remocao confinadas as areas gravaveis ([a96acb3](https://github.com/nipscernlab/aurora/commit/a96acb38068213da880da79aa527441d079482f3))
* **git:** limpar credenciais ao sair so quando a AURORA conectou uma conta ([ca5632d](https://github.com/nipscernlab/aurora/commit/ca5632d60804c9873e7f4d8fdb3fd01a1f92642c))
* **git:** selecao de varios sobrevivia mal ao redesenho da lista ([7cdba3d](https://github.com/nipscernlab/aurora/commit/7cdba3d08ea454a40c2729f9d6b4d187ab9efec7))
* **lsp:** leitor de quadros linear e backoff para servidor que morre ao subir ([d9e3a5b](https://github.com/nipscernlab/aurora/commit/d9e3a5b0b884d479c16d3759b6a1d8523b657720))
* **lsp:** processador ainda nao compilado deixa de ser erro no top level ([dd60a3f](https://github.com/nipscernlab/aurora/commit/dd60a3f205e5a039bab491a4b60135c6422b4bb7))
* **main:** projeto aberto por janela e watchers com varios assinantes ([dfb78e8](https://github.com/nipscernlab/aurora/commit/dfb78e80792f99a1f6e759dc7559bddb851ecf7a))
* **main:** saida espera a faxina, reaper de IA por janela, KaTeX antes do loader e os avulsos da secao 10 ([7e48e3f](https://github.com/nipscernlab/aurora/commit/7e48e3f2b8cbdede58db45eb8f7515dfab75fb3e))
* **main:** valida nome de processador, grava .spf atomico e fecha os avulsos da auditoria ([15d8ede](https://github.com/nipscernlab/aurora/commit/15d8ede4206828b40b7c703978f548251e7c92f0))
* **preview:** home e raiz de unidade servem so o documento, e permissao de pagina e negada por padrao ([926c44a](https://github.com/nipscernlab/aurora/commit/926c44ac656daa0efbcdb5fbc4f03c1497fc8241))
* **prism:** caminhos da sintese derivados no main e script do Yosys sem injecao ([e2a7ef9](https://github.com/nipscernlab/aurora/commit/e2a7ef97b72dba22f8037392d1081f593b4273db))
* **pylibs:** commit atomico do manifesto e verificacao que nao segura o main ([85635bc](https://github.com/nipscernlab/aurora/commit/85635bc43f2fe4efd4700ef3bb6232a2d110b28d))
* **search:** a busca no projeto roda num worker thread com prazo ([d1212b7](https://github.com/nipscernlab/aurora/commit/d1212b717742a25e1eb7352304c608f13b306d6f))
* **sec:** dependencias vulneraveis no chao corrigido, actions por SHA e publisherName na release assinada ([4094b4b](https://github.com/nipscernlab/aurora/commit/4094b4b4112cbef4ce33581381dcb7463cd9cf35))
* **settings:** caixa de selecao sobrepunha o tamanho no cartao com atualizacao ([93eb2a8](https://github.com/nipscernlab/aurora/commit/93eb2a83594c98770e8545721ddb7d1989062d1d))
* **settings:** trocar o icone do aplicativo passa a valer em todo lugar ([abbae61](https://github.com/nipscernlab/aurora/commit/abbae6116459c26f9238c60acb3740f943443fa2))
* **terminal:** as abas mudam de orientacao na hora em que o layout muda ([7eccff5](https://github.com/nipscernlab/aurora/commit/7eccff5cccc30e71485aeced7931e1369c52d473))
* **ui:** o cabecalho do modal sai da regiao de arrasto da janela ([a6d20cd](https://github.com/nipscernlab/aurora/commit/a6d20cde7ce81a4b07c6b8e57eecb4095e6e3a86))


### Documentation

* **bench:** medicao da secao 10, experimento, controle e a terceira regra ([c84de12](https://github.com/nipscernlab/aurora/commit/c84de12498bbf3c9b35e9a89e262b356eec6e4a6))
* **todo:** registra a auditoria de 02/09/2026 como secao 10 ([5ad5207](https://github.com/nipscernlab/aurora/commit/5ad52078b754e54c2ed122c03d364dd0c47f4b95))

## [6.14.0](https://github.com/nipscernlab/aurora/compare/v6.13.0...v6.14.0) (2026-09-02)


### Features

* **compile:** aviso proativo quando o Smart App Control bloqueia a toolchain ([1c8d079](https://github.com/nipscernlab/aurora/commit/1c8d0792830a7c259db645eac9cb3226d22a71d8))


### Bug Fixes

* **compile:** spawn barrado pelo Windows agora diz o que houve no terminal ([5bd9c58](https://github.com/nipscernlab/aurora/commit/5bd9c58817b273279b04ef725f7f4f9d2066040f))
* **update:** o painel de hover ficava solto ao redimensionar a janela ([b134fb7](https://github.com/nipscernlab/aurora/commit/b134fb728fc97c6b5866aca5d4cad11687807749))

## [6.13.0](https://github.com/nipscernlab/aurora/compare/v6.12.0...v6.13.0) (2026-09-02)


### Features

* **update:** atualizar vira escolha do usuario, com botao fixo na status bar ([206d58a](https://github.com/nipscernlab/aurora/commit/206d58a8afd40fa1be067fa7fb6ce34c4ee35c0f))
* **update:** estrelas roxas cintilando no fundo do botao aceso ([2f91eef](https://github.com/nipscernlab/aurora/commit/2f91eefb7051b33aefbc8dbbbbb6441a67323bde))
* **update:** painel de hover no botao, e a zona direita agrupada por assunto ([af3dbe0](https://github.com/nipscernlab/aurora/commit/af3dbe048cef66463a5b2270855033aa517efe34))


### Bug Fixes

* **editor:** a biblioteca HDL do SAPHO entra no indice do slang ([4164712](https://github.com/nipscernlab/aurora/commit/416471219474a6fc49953a680a1fcc98fb0e021a))

## [6.12.0](https://github.com/nipscernlab/aurora/compare/v6.11.1...v6.12.0) (2026-09-01)


### Features

* **wave:** apontar uma pasta lista todos os layouts, com um icone por extensao ([ef0bc14](https://github.com/nipscernlab/aurora/commit/ef0bc14220548f14bdc27fa3ed07903d76e9306e))


### Bug Fixes

* **deps:** devolve ao lock as entradas do [@emnapi](https://github.com/emnapi), sem elas o npm ci recusa ([a0273cd](https://github.com/nipscernlab/aurora/commit/a0273cd1c6ea3897073a0f3e0ba48395fcf9b2d0))
* **editor:** o slang perde o modulo do testbench, e nao havia como marcar testbench ([dc4657c](https://github.com/nipscernlab/aurora/commit/dc4657ca547d5088c8829f90845e17d0cde89914))

## [6.11.1](https://github.com/nipscernlab/aurora/compare/v6.11.0...v6.11.1) (2026-08-31)


### Chores

* a 6.11.1 sai so para o instalador trazer o manual 6.11.0.5 ([ae983e7](https://github.com/nipscernlab/aurora/commit/ae983e762860d184fc45bce28d0c6ede3da8419f))

## [6.11.0](https://github.com/nipscernlab/aurora/compare/v6.10.0...v6.11.0) (2026-08-31)


### Features

* **ajuda:** o "?" cai na secao do assunto, e chega a dez telas que nao tinham ([f0f9dc5](https://github.com/nipscernlab/aurora/commit/f0f9dc5d04df09ced526f17ef3ed711431fefbd2))
* **ajuda:** o botao que abre o manual no capitulo certo passa a sete modais ([ae31e39](https://github.com/nipscernlab/aurora/commit/ae31e39f90ec966e106b80d42f3926005885299b))
* **arvore,terminal:** os dois topos ganham icone, e o PRISM ganha terminal ([791cadc](https://github.com/nipscernlab/aurora/commit/791cadc5f02ebb40a9764b4880c72bfeb99aa309))
* **atalhos:** uma tabela so, e o teclado alcanca o que antes so o mouse alcancava ([c195130](https://github.com/nipscernlab/aurora/commit/c19513034c7e4256d8d8fa6c83abeeeca944f80e))
* **compilacao:** a tela do historico de execucoes, na barra do terminal ([23a06f2](https://github.com/nipscernlab/aurora/commit/23a06f240039370cd4ff8fa636f423a2b21fcb86))
* **compilacao:** cada clique deixa uma execucao gravada, com o retrato do projeto ([d5f1e2f](https://github.com/nipscernlab/aurora/commit/d5f1e2f0299172aab31110532733f3c5d76c8f24))
* **componentes:** a aba sobe para o segundo lugar, e a engrenagem avisa quando falta o essencial ([8f88481](https://github.com/nipscernlab/aurora/commit/8f8848133cd84c4a3ca6f5fce495806cded4e201))
* **componentes:** baixar varios de uma vez, em fila que nao para no primeiro erro ([eeb5792](https://github.com/nipscernlab/aurora/commit/eeb579273b0d7cfd7de13d5a0432e589e04ea063))
* **componentes:** de cinco selos sobram dois, e os dois dizem algo que o cartao nao dizia ([54d6239](https://github.com/nipscernlab/aurora/commit/54d62390595da5234422558c9d41355e29c1004a))
* **config:** onde o PRISM e o Surfer abrem vira preferencia nas Configuracoes ([46958a3](https://github.com/nipscernlab/aurora/commit/46958a3509e9ca6f532d85397611ff14f1b9c4d5))
* **docs:** manual pesquisavel pela IA e ajuda contextual nos modais ([#79](https://github.com/nipscernlab/aurora/issues/79)) ([1e0ed4d](https://github.com/nipscernlab/aurora/commit/1e0ed4dd795c80647e1c6d5f2c2e7b8337f86c4c))
* **git:** as duas contas no botao, uma atras da outra em meia-lua ([695865e](https://github.com/nipscernlab/aurora/commit/695865ea471938c31ea03d3678e61ec01e459661))
* **historico:** a tela de compilacoes muda enquanto a compilacao acontece ([ab432c0](https://github.com/nipscernlab/aurora/commit/ab432c0ddda9ea5a659c739158fd06839cc8719d))
* **ia:** a assistente conhece o Simular do PRISM e o opera inteiro pela API ([9335b5b](https://github.com/nipscernlab/aurora/commit/9335b5b428c0846f63eea5fce95ee0b16bc19240))
* **ia:** cache de prompt de verdade, esforco na API da Anthropic e a familia 5 ([1fe3947](https://github.com/nipscernlab/aurora/commit/1fe394761182515271e38e4fe8e89e87cf7dc051))
* **ia:** o texto da resposta flui de novo, e a fila ganha um enviar agora ([6f2ddd9](https://github.com/nipscernlab/aurora/commit/6f2ddd9bf033c20900e7166c8ff0231362203a21))
* **ia:** Sonnet 5 passa a ser o modelo padrao da Anthropic ([dfa4db1](https://github.com/nipscernlab/aurora/commit/dfa4db18b9a75cc1efcb309769d8e4b0165e977c))
* **ia:** tutorial guiado da API, com o manual instalado por tras ([809e4c1](https://github.com/nipscernlab/aurora/commit/809e4c111e8e9683db7483bfa767dc07f23ea35b))
* **paineis:** o cartao do PyLibs abre no clique e com animacao, e as tags do Components voltam ([f6dd4fc](https://github.com/nipscernlab/aurora/commit/f6dd4fc023e487df9b414e3bbb7454d9b3ef333d))
* **prism:** a onda exportada abre no visualizador ja montada ([ee4b8ec](https://github.com/nipscernlab/aurora/commit/ee4b8ec52c23e46497e62da9b2ea8beb219d4ab5))
* **prism:** o pino vira marca de encosto, a barra do Dirac encontra o angulo, e o Surfer para de ganhar marcador ([fab5dcd](https://github.com/nipscernlab/aurora/commit/fab5dcd034e6abbba6fb91e0f321dfec5dadbff4))
* **prism:** o Simular faz jus ao nome: relogio, passo, painel de E/S e formas de onda ([21da0cb](https://github.com/nipscernlab/aurora/commit/21da0cba5f858c152dee9b2aaa625fc70c7e0ebd))
* **prism:** o Simular ganha reinicio, submodulos, cursor, gatilho que avisa, VCD e memoria ([6023de7](https://github.com/nipscernlab/aurora/commit/6023de7addc5d936324945e6ab26f10b5bd73da4))
* **prism:** simula o modulo que esta na tela, e abre dentro do editor se a pessoa quiser ([3df16b7](https://github.com/nipscernlab/aurora/commit/3df16b7fe6935c7623385fe8d9987d3d1e5764d3))
* **pylibs:** a lista cabe na tela, com a prosa indo para a expansao que ja existia ([e99ec87](https://github.com/nipscernlab/aurora/commit/e99ec8725bef7072f355ade852c416998b9f3ff3))
* **splash:** a aurora sobe e ganha profundidade, e o cintilar passa a ser visto ([2457b0d](https://github.com/nipscernlab/aurora/commit/2457b0dbe41e9f284a9d98ed59502f2d573f85d0))
* **splash:** a aurora vira emissao em colunas, e o letreiro desce para o canto ([0f791fe](https://github.com/nipscernlab/aurora/commit/0f791fe4695f60ce2217916da47a8b318aafb7b3))
* **splash:** a aurora vira fitas com curva propria, e ganha escada de brilho ([fbdf435](https://github.com/nipscernlab/aurora/commit/fbdf43506bbdc5c771d7945b5b84bb1c64c0e2f3))
* **splash:** a borda fraca da aurora dissolve em vez de desenhar serra ([8f0ce43](https://github.com/nipscernlab/aurora/commit/8f0ce434ae0ddf3ec0722c961a9bb2c038d028c5))
* **splash:** o ceu da splash e o de verdade, do catalogo HYG ([809ae84](https://github.com/nipscernlab/aurora/commit/809ae843177f539ccd416e4ba780dec1b342c83f))
* **surfer:** salvar o estado de dentro da aba grava no projeto e vira o layout ativo ([#103](https://github.com/nipscernlab/aurora/issues/103)) ([53cbc8e](https://github.com/nipscernlab/aurora/commit/53cbc8e1c13238cb52e132a2ff4f6ded6ad9d2d1))
* **terminal:** a linha de erro leva ao codigo, com o formato de cada ferramenta ([9347989](https://github.com/nipscernlab/aurora/commit/93479894d03412162d3c289b7bf77494c3de9cb8))
* **topo:** onde a AURORA diz que falta o topo, ela passa a dizer como marcar ([0ea1f30](https://github.com/nipscernlab/aurora/commit/0ea1f30762d5d5eb029263b275d5f1c0dad8279c))


### Bug Fixes

* **abas:** a ronda de mudanca externa pula as abas embutidas ([81b97c1](https://github.com/nipscernlab/aurora/commit/81b97c13eddc5dead6e794d86ae1790672c0c4be))
* **abas:** Surfer e PRISM levam o logo da ferramenta, e nao o icone de arquivo ([8b8097f](https://github.com/nipscernlab/aurora/commit/8b8097fab9bfdff3acd29db670a491f0794e07f1))
* **api:** nenhuma resposta incompleta, do lado de quem responde e de quem le ([32e275b](https://github.com/nipscernlab/aurora/commit/32e275b4b15800beff0117e32105e55c84defee1))
* cinco defeitos da sessao de uso de 30/08 ([0f29097](https://github.com/nipscernlab/aurora/commit/0f29097a38243b89de2ab9c4a67cd31a269cc726))
* **ci:** o knip passa a ler TODAS as paginas, e nao so o index.html ([bbfd528](https://github.com/nipscernlab/aurora/commit/bbfd5286b2cbc12d308fe8791b6288cfc5413dcc))
* **compilacao:** cancelar escreve um aviso so, e nao um erro por caminho morto ([b1c8e76](https://github.com/nipscernlab/aurora/commit/b1c8e76d987ca588db7b3e5b69e92223ea876c7e))
* **compilacao:** duas execucoes ao mesmo tempo param de se apagar ([dee9dbc](https://github.com/nipscernlab/aurora/commit/dee9dbcd3e1dae3310ec02ce2d7feb8cd95906e8))
* **componentes:** a caixa de selecao ganha o tema escuro, e o selo do essencial para de gritar ([c256066](https://github.com/nipscernlab/aurora/commit/c2560668cf34c178f3d4cb31b6aeaa657e28c207))
* **componentes:** a caixa de selecao sai de cima do botao, e o aviso chega na aba ([a74b1a3](https://github.com/nipscernlab/aurora/commit/a74b1a30f1d9bee63cea01bbd4f501b6aba21458))
* **componentes:** a selecao sobrevive a remover outro componente ([e84cf7b](https://github.com/nipscernlab/aurora/commit/e84cf7b41cbd2fe5252462e87a7a335b9c8a827d))
* **componentes:** o selo para de montar em cima do tamanho, e a compilacao avisa no terminal ([0bf31c1](https://github.com/nipscernlab/aurora/commit/0bf31c1179d5b5a68d88dba71c2d0d8d5cd8beb8))
* **dialogo:** o Fechar deixa de sair da caixa, e a acao principal volta a parecer principal ([7f4d15c](https://github.com/nipscernlab/aurora/commit/7f4d15c7c804d8738e0c70e656b52c8ddf02f94d))
* **foco:** anel interno onde a borda recorta, e as duas medidas que faltavam ([8ede916](https://github.com/nipscernlab/aurora/commit/8ede9162417d55e18b4ebc18c38f3151d90b254c))
* **i18n:** NIPS-CERN com hifen e artigo feminino para a AURORA ([#80](https://github.com/nipscernlab/aurora/issues/80)) ([f4ea752](https://github.com/nipscernlab/aurora/commit/f4ea752d4bcf0731f66391b7f993d2e6180c624d))
* **ia:** a mensagem no meio do turno espera a assistente, e o compositor alinha ([1c5cad2](https://github.com/nipscernlab/aurora/commit/1c5cad2ab542f8924590e261d23ef5b683da75b0))
* **instalador:** o cache do atualizador sai junto na desinstalacao ([84f79a7](https://github.com/nipscernlab/aurora/commit/84f79a73c4a522a3a54b36323fd2980c46771864))
* **paineis:** as listas alinham por coluna, o letreiro fica legivel, e o X duplo sai ([3867f94](https://github.com/nipscernlab/aurora/commit/3867f94f6c822f79571744506e285bbf525eadb8))
* **prism:** a roda fica no painel, a velocidade desacelera de verdade, e uma so lista suspensa ([cb718f8](https://github.com/nipscernlab/aurora/commit/cb718f838e703674aa7f9f3103a442a05d5fee10))
* **prism:** a simulacao acha o modulo parametrizado, o Voltar sobrevive ao Temp, e os erros vao ao terminal ([ef45283](https://github.com/nipscernlab/aurora/commit/ef45283f132756b6881452b1bddebe681b84e365))
* **prism:** a simulacao no mesmo papel do esquematico, com texto em escala de celula ([7b8b203](https://github.com/nipscernlab/aurora/commit/7b8b203cc23bbe38e51ba75060c3ba448ff2ac6e))
* **prism:** o monitor mostra a onda, e a saida de 1 bit e um check ou um x ([1d1b35a](https://github.com/nipscernlab/aurora/commit/1d1b35a7a5af0c84d4368a14087cac7a57b41374))
* **prism:** o pino do pedido era a seta de porta, e agora ela e pequena e cinza ([2f34820](https://github.com/nipscernlab/aurora/commit/2f34820dffaa80126029b7ce64cb318fe0a45890))
* **prism:** os controles da simulacao dizem o que fazem ([94380b3](https://github.com/nipscernlab/aurora/commit/94380b3a7032b691f29ce1707ed1cbc1f47acb75))
* **prism:** veu de pagina inteira enquanto a simulacao monta ([58c2e68](https://github.com/nipscernlab/aurora/commit/58c2e68887de28d245419b2cb101028d1c64244b))
* **splash:** um brilho no icone, na cor dele, no lugar de tres na cor da cena ([2b1f9f1](https://github.com/nipscernlab/aurora/commit/2b1f9f16d81552c2ee8dea01a0cd501cb0142b7d))
* **terminal:** a aba do PRISM usa a marca do botao, e nao um glifo redesenhado ([daaf4fa](https://github.com/nipscernlab/aurora/commit/daaf4fa740dc5ee968a2b322326aa36d70514d4a))
* **terminal:** a confirmacao de limpeza aparece no TCMD e no PRISM, e em todos no modo todos ([f2737a3](https://github.com/nipscernlab/aurora/commit/f2737a3a1a086cf885639ca586e98aca4ea77f86))
* **terminal:** o Clear vale para todos os terminais e devolve a boas-vindas ([1c2e322](https://github.com/nipscernlab/aurora/commit/1c2e322590ba8f35bbc77bd5e345fa569a0d50ed))
* **toolbar:** o interruptor do PRISM entrou duas vezes no index.html ([3364e80](https://github.com/nipscernlab/aurora/commit/3364e80707dbefc664565de28d878dd613e721de))
* **ui:** o que o codigo esconde some de verdade, e Relatar sai para a barra lateral ([fb55ac0](https://github.com/nipscernlab/aurora/commit/fb55ac0ea8b0e5e29be423a36949b86871cee58a))
* **updater:** a instalacao sai do fechamento e vai para a abertura seguinte ([1004579](https://github.com/nipscernlab/aurora/commit/100457960899b5debc79c1c6285a33d7080945f1))


### Documentation

* o instalador tem 140 MB, e nao carrega mais a toolchain ([7263df2](https://github.com/nipscernlab/aurora/commit/7263df285c36e238927c4a7f30fe70ecfe55950f))
* **todo:** a organizacao fechou: padrao write, main so por PR, tags so do dono ([1089585](https://github.com/nipscernlab/aurora/commit/108958561f29fd89e8685d265cb11718c146cadd))
* **todo:** a rede do painel de IA existe, e a suposicao do provedor real caiu ([8d4a28d](https://github.com/nipscernlab/aurora/commit/8d4a28d8596d8448664bf125e88bd8a1e4a4ea8f))
* **todo:** a tela do historico ficou ao vivo, e a janela de 250 ms escondia a linha ([7f16b1c](https://github.com/nipscernlab/aurora/commit/7f16b1c52f67546f6e4430ac277d6a5fff00b704))
* **todo:** a tela do historico riscada, e duas armadilhas de ferramenta ([f978c96](https://github.com/nipscernlab/aurora/commit/f978c96a8bfc1512d791982786c67b3facc5662b))
* **todo:** duas licoes que o primeiro registro de execucao ensinou ([2c98d2d](https://github.com/nipscernlab/aurora/commit/2c98d2d77d7703be9914a870354f7eabf9d451eb))
* **todo:** o LABEL atualizou sozinho, e os tres caminhos de execucao estao provados ([fb9f5eb](https://github.com/nipscernlab/aurora/commit/fb9f5eb33ef63db60b0eb6abb10483ddc2c415fb))
* **todo:** o PyLibs instalou e removeu de verdade, com a AURORA de pe ([1b56b7d](https://github.com/nipscernlab/aurora/commit/1b56b7d45bf6c3dedbb7802eacec8183bd52f29c))
* **todo:** o save-state do Surfer esta na main, e o ramo vira historico ([17f198c](https://github.com/nipscernlab/aurora/commit/17f198cebf757b514ed10e3a33ef2737b193a34c))
* **todo:** o save-state do Surfer vira ramo, e a nota para de esconder duas ressalvas ([fd587f5](https://github.com/nipscernlab/aurora/commit/fd587f5fb9ae4f7045f8f2b96c0915d911ab8096))
* **todo:** os dois quadros viram uma lista so, com o que ja estava feito riscado ([d699661](https://github.com/nipscernlab/aurora/commit/d69966124fad8e7114fedf72b5a1696ffad28953))
* **todo:** os tres pedidos de 26/08 sairam, e a nota deles para de dizer o contrario ([569a25e](https://github.com/nipscernlab/aurora/commit/569a25e60f0a729da9432274bc7beae9a21bb5ef))
* **todo:** registro do fork do surfer limpo, e o recorte veio do que cada release fixa ([b75123a](https://github.com/nipscernlab/aurora/commit/b75123a9d2877b5d6ca2307f29b1ceb15ea4915a))
* **todo:** risca o cache do atualizador, que saiu no commit anterior ([19cc799](https://github.com/nipscernlab/aurora/commit/19cc7995a5fd83266637d117c7faebeef9df1711))
* **todo:** selos do painel de Componentes, e a aurora da splash sai do meio do caminho ([1176bcd](https://github.com/nipscernlab/aurora/commit/1176bcdeefaba8873f77867379e2a6dc04be3cf8))


### Build

* **deps:** bump katex from 0.18.3 to 0.18.4 ([#86](https://github.com/nipscernlab/aurora/issues/86)) ([3d8e47a](https://github.com/nipscernlab/aurora/commit/3d8e47abff0ea111f9f1c8538e29c6c537b03c13))

## [6.10.0](https://github.com/nipscernlab/aurora/compare/v6.9.0...v6.10.0) (2026-08-26)


### Features

* **editor:** o editor escreve os simbolos de Dirac, que o teclado nao tem ([1dc2a24](https://github.com/nipscernlab/aurora/commit/1dc2a24d614791c1407ff3addef6ee8f4987baa3))
* **exemplos:** cinco projetos prontos, criados por um botao so ([8f8eab1](https://github.com/nipscernlab/aurora/commit/8f8eab189e8b687bae0c5a598bdb4ccf231d2f52))
* **exemplos:** tudo numa pasta so, e os cinco entram nos recentes ([7ac525e](https://github.com/nipscernlab/aurora/commit/7ac525e0524c578e54be051ac1e5167d946c845d))
* **git:** as duas contas dividem uma fileira, e o cartao muda de forma ([fa935e0](https://github.com/nipscernlab/aurora/commit/fa935e0e92cc9f811a0555a8c88a3f106c315a94))
* **git:** conta, listar e criar no GitLab, ao lado do GitHub ([b37643e](https://github.com/nipscernlab/aurora/commit/b37643e1888b7127b253da4591bdaed17782fa64))
* **git:** liga o login de um clique no GitLab ([9e675df](https://github.com/nipscernlab/aurora/commit/9e675df9673a14e1d304e11e40da23e358387519))
* **ia:** a Aurora Intelligence conhece e cria os projetos de exemplo ([10f0bbc](https://github.com/nipscernlab/aurora/commit/10f0bbc790a041ec2caf2bdb4b9d3569c7ff8505))
* **ia:** a Aurora Intelligence procura e le o manual do SAPHO ([f3fb814](https://github.com/nipscernlab/aurora/commit/f3fb814d08c9cec8b831e8edc44b1e95978cb254))
* **media:** o script do README grava os GIFs, e degrada sem ffmpeg ([4dafe35](https://github.com/nipscernlab/aurora/commit/4dafe351ca4fc9920204570e7306b5803f02e75d))
* **onda:** criar um .gtkw sob encomenda, como ja se criava o layout do Surfer ([cd9fc8d](https://github.com/nipscernlab/aurora/commit/cd9fc8d6b2c275cd8ddbafddacc3f604512edaa1))
* **prism:** a celula inteira abre o modulo; o realce vai para Shift+clique ([4c08a1b](https://github.com/nipscernlab/aurora/commit/4c08a1bbfbbf58619ccbac96c6231ef23a5f44e9))
* **project:** botao Localizar reencontra no disco os recentes que sumiram ([6f90794](https://github.com/nipscernlab/aurora/commit/6f907947c3dbdc1a9131413aef9cd414031c939d))
* **settings:** o manual sai de dentro do Sobre e vira secao propria ([b4c5b45](https://github.com/nipscernlab/aurora/commit/b4c5b45984593d2531c5ca6e8a874812374d3ade))
* **setup:** clonar e rodar um script basta para desenvolver no Windows ([6a74e92](https://github.com/nipscernlab/aurora/commit/6a74e9285262d038366217395a4b3c2c396390a3))
* **setup:** recusa pasta sincronizada, e o vazamento de RAM nao reproduz ([f921d4a](https://github.com/nipscernlab/aurora/commit/f921d4ae3e5011110ac4975fde38d10968b42143))
* **sim:** indicador de energia na barra, e a tela nao apaga durante um passo ([e3270f0](https://github.com/nipscernlab/aurora/commit/e3270f051006877023e815824e93379acb63a545))
* **sim:** tamanho do dump ao vivo e lembrete de bateria nas simulacoes ([25cad82](https://github.com/nipscernlab/aurora/commit/25cad823dfed63e030de71bf4c9ec127d5ab178d))
* **terminal:** hover no marcador de tamanho mostra o caminho do dump ([4a9fa02](https://github.com/nipscernlab/aurora/commit/4a9fa02c3ab20c96cfab60f43bcb4a197898887a))
* **terminal:** o marcador de tamanho fica um minuto depois do fim e se despede ([7a76e6d](https://github.com/nipscernlab/aurora/commit/7a76e6d2da68a30ad944f27a1ef275784ee4030a))
* **terminal:** todo contador que sobe vira a barra de progresso ([bb29f55](https://github.com/nipscernlab/aurora/commit/bb29f55d03cb38d9584fe598635f7379dc771fcb))
* **tree:** selecao multipla, cursor preservado no renomear e .spf acompanhando ([cc6235e](https://github.com/nipscernlab/aurora/commit/cc6235e2aa272f0db8a9da59fcbf54aefa0b58c6))
* **wave:** dump bloqueado aborta com instrucao, e onda velha nunca abre como nova ([08b55dc](https://github.com/nipscernlab/aurora/commit/08b55dc9522dfd97355c442bdbb98f1774a8434a))
* **wave:** o modal de ondas avisa que, sob Verilator, a selecao nao limita o dump ([ea990db](https://github.com/nipscernlab/aurora/commit/ea990db31c2ba67a9dd51312799c3b9929a0ed86))
* **wave:** o monitor da pilha de instrucao, com o parser lendo generate nomeado ([c61ed75](https://github.com/nipscernlab/aurora/commit/c61ed75a5a94d9750b9d4c6f3e9b3496618fa5cd))
* **wave:** sob Verilator, a selecao do picker limita o dump por escopo ([a9399fa](https://github.com/nipscernlab/aurora/commit/a9399fa9118c929f25e918f3bd7a7847225a78ef))
* **wave:** sob Verilator, todo pedido de gravacao limita o dump por escopo ([cc9e246](https://github.com/nipscernlab/aurora/commit/cc9e2461058162066f35c96c9b12afb7bee3526d))
* **wave:** tres defesas contra o $fopen falhado que parecia loop de compilacao ([d6e6a39](https://github.com/nipscernlab/aurora/commit/d6e6a399fe692d8a3f7de79b3c36f508c6938848))


### Bug Fixes

* **atalhos:** Ctrl+W fecha a aba, e nao a AURORA, com o foco no Surfer ([ae5ae11](https://github.com/nipscernlab/aurora/commit/ae5ae11342a0e1719c4f98760943fe15f2b720de))
* **componentes:** extracao sobrevive a reinstalacao, e o Codex e achado onde mora ([fdc9ef0](https://github.com/nipscernlab/aurora/commit/fdc9ef06e3ad3df29b11d420d555051fb1092b31))
* **css:** as cores de hoje saem dos tokens, e a catraca volta ao verde ([c130208](https://github.com/nipscernlab/aurora/commit/c1302081ee5653041be0d64b54db54745bb7c888))
* **editor:** o balao de erro deixa de sair por baixo da barra de ferramentas ([9a74fa4](https://github.com/nipscernlab/aurora/commit/9a74fa4a4f3c792756303e4844aa5d260a83e983))
* **editor:** o sticky scroll do Monaco para de mostrar "algo deu errado" ([fc25b4f](https://github.com/nipscernlab/aurora/commit/fc25b4fd73882bfbb084d7675e89a764c4062cd1))
* **git:** o {{name}} cru no botao, e as duas forjas na barra e na limpeza ([6ef9a9b](https://github.com/nipscernlab/aurora/commit/6ef9a9b42b6b01565f5a92b943f13c293f99142f))
* **ia:** cancelar a simulacao avisa a IA em vez de parecer que terminou ([2231e86](https://github.com/nipscernlab/aurora/commit/2231e86014fe0420cc6ea4982e6c06c08d4a7fa3))
* **media:** o esquematico entra ajustado, e o Verilog da vitrine fica limpo ([c039938](https://github.com/nipscernlab/aurora/commit/c039938ffb1aeb2f2f6246b2482bdf70fbc2c387))
* **media:** o GIF sai na taxa medida, com paleta chapada, e e conferido ([765d9e7](https://github.com/nipscernlab/aurora/commit/765d9e75dabfebc00a8c32d225be6884a4d2a393))
* **media:** o projeto da captura elabora, com as portas que o yanc gera ([ba44e69](https://github.com/nipscernlab/aurora/commit/ba44e692b9092a51e61fbc5ccd7d267e41f79ad3))
* **media:** quando o GIF nao bate com a gravacao, os quadros ficam ([e7e4ca6](https://github.com/nipscernlab/aurora/commit/e7e4ca6dc7577152dd6c6f931e36735b0d327685))
* prazos, cancelamento e sinais no lugar de esperas fixas ([b74d749](https://github.com/nipscernlab/aurora/commit/b74d749b294a05e4322c3964699776e560a091ee))
* **prism:** a etiqueta do barramento deixa de pintar um retangulo no fundo ([0be95e6](https://github.com/nipscernlab/aurora/commit/0be95e6362646d5be4829644264a1f744823ecb9))
* **prism:** celulas com nome inventado pelo Yosys ganham rotulo pelo tipo ([aee2766](https://github.com/nipscernlab/aurora/commit/aee276621c5600ea9325aa7e7ab1a1c9d23ad3fc))
* **prism:** corta o fio na geometria em volta da etiqueta do barramento ([05589dd](https://github.com/nipscernlab/aurora/commit/05589dd242a1055426ecdaee8f080c183506f4f9))
* **prism:** Shift+clique acende todas as conexoes da celula, nao so o clk ([3ae5916](https://github.com/nipscernlab/aurora/commit/3ae5916f2eff26f9778699e40b27f2cede93c9ce))
* **project:** clicar num recente apagado avisa, em vez de estourar TypeError ([d48f2d8](https://github.com/nipscernlab/aurora/commit/d48f2d8c6065d0210634f3efd72e030169a9c492))
* **slang:** parar de insistir com o completar codigo que esta falhando ([8f59e32](https://github.com/nipscernlab/aurora/commit/8f59e3233979c288f209a9273c92f20548d3e4ed))
* **terminal:** a mesma falha deixa de ser impressa duas vezes ([f4768c7](https://github.com/nipscernlab/aurora/commit/f4768c7004860004800652c2eb7a4361fd1c2327))
* **terminal:** o marcador de tamanho mora no terminal, sem despedida ([e02f0d3](https://github.com/nipscernlab/aurora/commit/e02f0d32b5801fd30a3f543c5412c4b83bc4a2b1))
* **wave:** sob Verilator, o monitor do isp nao sai, porque o caminho nao elabora ([ede6bcd](https://github.com/nipscernlab/aurora/commit/ede6bcd444a04809fce10ebe38853b3f2d3187d8))
* **welcome:** a lupa nao empurra mais o x, e ganhou balao decorado ([1ee76ae](https://github.com/nipscernlab/aurora/commit/1ee76ae5bd8fbb71e726c95ef8411d5ac2a769bb))
* **welcome:** clicar num recente sumido risca a entrada em vez de apagar ([9d5f753](https://github.com/nipscernlab/aurora/commit/9d5f753f3bcc46a2761de417b5b440a3a2e39294))


### Refactor

* **ai:** o painel de uso ganha nucleo puro e treze testes ([472c6e3](https://github.com/nipscernlab/aurora/commit/472c6e3567d703f1eb9bd98bd831e076d0a67c1a))
* apara 67 exportacoes que ninguem alcancava, e some o codigo morto ([5bbd070](https://github.com/nipscernlab/aurora/commit/5bbd0707b392f9b87e01eb3bd88356082e5c5add))
* **components:** icone obrigatorio; caem o glifo e a reserva do painel ([fb519d2](https://github.com/nipscernlab/aurora/commit/fb519d2e2ff2f22bbd7f4a803fae5ed16513508f))
* **css:** as cores do desenho voltam a sair dos tokens, 162 para 57 ([b97b31d](https://github.com/nipscernlab/aurora/commit/b97b31d18573607bad4fb2cefeb3edb7589f36a9))
* **css:** as duracoes de valor identico ao papel viram token ([835a8ab](https://github.com/nipscernlab/aurora/commit/835a8ab25205658c1f000dd49fe1f073e3622b1d))
* **git:** as duas contas com o mesmo bloco, sem hierarquia entre forjas ([397e031](https://github.com/nipscernlab/aurora/commit/397e0317c754c3f7b2c13da5df2d103087995201))
* **sim:** a escolha do DUT do cocotb vira regra testavel, e o CI volta ao verde ([4bd5962](https://github.com/nipscernlab/aurora/commit/4bd5962e7670abf534a60fe8f606e43c88d398b4))


### Documentation

* NIPS-CERN com hifen, os dois enderecos, e regra de escrita para a IA ([831703a](https://github.com/nipscernlab/aurora/commit/831703abdd88c8de68ae4ebe2a17dde5a034dcd6))
* notas sobre o compilador YANC, para ler depois ([16236b9](https://github.com/nipscernlab/aurora/commit/16236b9c0e90443193cf0042f55e1abe92265858))
* o instalador sai do mesmo merge, e nao de um disparo a mao ([70e27d3](https://github.com/nipscernlab/aurora/commit/70e27d386cf27cd56003bc48a437bd5c83b728f8))
* **readme:** as tres gravacoes entram, cada uma ao lado do que mostra ([23dac2d](https://github.com/nipscernlab/aurora/commit/23dac2d90c25021c84d2675c3062117ee4e7a394))
* **readme:** o hero.png sai da interface de hoje ([b714d70](https://github.com/nipscernlab/aurora/commit/b714d704cd3ca74935a35051b0bce8ceb30a2b38))
* **referencia:** as citacoes apontam para documentos que existem ([7411b3a](https://github.com/nipscernlab/aurora/commit/7411b3a5f3c9c22151f5013e248602742d490aae))
* **signpath:** registra a regra de casamento do curinga, conferida na fonte ([4154845](https://github.com/nipscernlab/aurora/commit/4154845da188c7f4c5f4786ca4e250e8edfad2a1))
* **todo:** a politica de assinatura de codigo esta publicada ([eba504a](https://github.com/nipscernlab/aurora/commit/eba504a0b3d28ed4a1fce5675ec1c2b6db852a5a))
* **todo:** a resposta da SignPath, a frota instalada e o dono da fase 3 ([cad7372](https://github.com/nipscernlab/aurora/commit/cad73729d10e3ee920de9455ce6b2ad6c4d965c2))
* **todo:** assinar agora e esperar a licenca; a compilacao no LABEL fecha o 2.3 ([217be3a](https://github.com/nipscernlab/aurora/commit/217be3a6f8e7693cfd50463c4cfd4f0cd833a435))
* **todo:** duas notas que custaram retrabalho, o dist e o generate sob Verilator ([ef89dd0](https://github.com/nipscernlab/aurora/commit/ef89dd023db8456678ce42cc7925a5cbb83ae95f))
* **todo:** fecha o 3.7 e registra o que o ensaio ja provou do 3.8 ([9f13738](https://github.com/nipscernlab/aurora/commit/9f13738184d434f2c270bde54a35fa77e7f46790))
* **todo:** o GitLab foi conferido ao vivo, com as tres correcoes que vieram do uso ([acc6d59](https://github.com/nipscernlab/aurora/commit/acc6d59773a33a250cdc3baab13ba36b1d7577da))
* **todo:** o que a primeira corrida das capturas ensinou ([2997148](https://github.com/nipscernlab/aurora/commit/2997148bba4bed9b495e562d27e824d2400db451))
* **todo:** o que a revisao de codigo achou e ficou em aberto ([dace265](https://github.com/nipscernlab/aurora/commit/dace26505bfd49d304bbfae4f72461e4832808e2))
* **todo:** o vazamento de RAM do relato [#5](https://github.com/nipscernlab/aurora/issues/5) nao reproduziu, e o que ja foi descartado ([923fbbb](https://github.com/nipscernlab/aurora/commit/923fbbb700becfe45857f15e7ac0a34b7c0abb31))
* **todo:** os GIFs do README fecham, com o que a medicao ensinou ([f42c9f7](https://github.com/nipscernlab/aurora/commit/f42c9f7bc53d6251f495d138b3b4774fcd60d4ac))
* **todo:** pedir a emissao do certificado, e quando submeter a Microsoft ([2e27761](https://github.com/nipscernlab/aurora/commit/2e27761ec77adeadaf4c1f69d9b272b01ddc05e4))
* **todo:** registra a rodada de limpeza, com o que ficou e por que ([6f9bc44](https://github.com/nipscernlab/aurora/commit/6f9bc4431074fe8699e8e54f00382ecfea30962f))
* **todo:** registra a sessao de 23/08, cinco entradas e duas notas ([d83c5dd](https://github.com/nipscernlab/aurora/commit/d83c5dd7e1fc388f1a0949d840b854d5a70d4fc8))
* **todo:** registra as correcoes do PRISM de 22/08 e duas notas que evitam retrabalho ([b8761c0](https://github.com/nipscernlab/aurora/commit/b8761c01207fa9a25960ffee8a62dc676d4c3163))
* **todo:** registra os dois itens que sobraram da lista de 22/08 ([b8db1f4](https://github.com/nipscernlab/aurora/commit/b8db1f4aff6d95aee7de085cd64ed728c7848236))
* **todo:** relatorio da caca a valores fracos de tempo, tentativa e cancelamento ([53dece8](https://github.com/nipscernlab/aurora/commit/53dece8b55d54a8f0f55734f37a3276c05850abf))
* **todo:** risca o que os commits provam feito, e tira dois itens que eu errei ([d5f389f](https://github.com/nipscernlab/aurora/commit/d5f389f65c1e5d16d4efbf49008a40e7c12129b0))

## [6.9.0](https://github.com/nipscernlab/aurora/compare/v6.8.0...v6.9.0) (2026-08-21)


### Features

* **componentes:** as marcas de verdade dos quatro que faltavam, sem moldura ([4bfbb19](https://github.com/nipscernlab/aurora/commit/4bfbb19aa55af022a91ac9cd1043295e33b62d6c))


### Bug Fixes

* **componentes:** EISDIR na extracao, caminho do Codex e um icone para cada cartao ([545c620](https://github.com/nipscernlab/aurora/commit/545c6200e3cd1e848e265dd898a744b1194a3162))

## [6.8.0](https://github.com/nipscernlab/aurora/compare/v6.7.0...v6.8.0) (2026-08-21)


### Features

* **componentes:** versao carimbada, extracao paralela e a IA sob demanda ([6f6a92e](https://github.com/nipscernlab/aurora/commit/6f6a92e1194cea6b0dcc3915c2c5de302f24e302))


### Bug Fixes

* **componentes:** o aviso de boot nao rouba o ponteiro dos testes ([eceb768](https://github.com/nipscernlab/aurora/commit/eceb768feafd551506eaf1f3fafdccfd52837db2))
* **editor:** o realce do C+- nao quebra na notacao de Dirac ([46a44ca](https://github.com/nipscernlab/aurora/commit/46a44caa39407a454c0346ac724ce7053c055aef))
* **prism:** as skins voltam na versao instalada, e a largura perde a caixa ([8daaaa0](https://github.com/nipscernlab/aurora/commit/8daaaa007dd1ec22bb7b2fd2e1c37be1ad01de96))
* **update:** o link do commit abre no navegador, e nao dentro da janela ([aa40813](https://github.com/nipscernlab/aurora/commit/aa40813550ed9cb62074afee3aa967c006d0db10))


### Build

* o instalador cai de 500 MB para 140 MB ([815faef](https://github.com/nipscernlab/aurora/commit/815faeffd6f30b428859fec1545a2d6deab8df6a))

## [6.7.0](https://github.com/nipscernlab/aurora/compare/v6.6.1...v6.7.0) (2026-08-20)


### Features

* **ai:** duas estrelas no lugar do cerebro como simbolo da Aurora Intelligence ([89edc62](https://github.com/nipscernlab/aurora/commit/89edc62fa6d7bbe1aa3dd0118ab24b472136546f))
* **componentes:** doctor que verifica pelos arquivos-chave e conserta o que falta ([3089a46](https://github.com/nipscernlab/aurora/commit/3089a46eacf05a186796d346d3f54e36bbb258f2))
* **componentes:** MSYS sai do instalador, e o resto acompanha a decisao ([eb4d886](https://github.com/nipscernlab/aurora/commit/eb4d8861c383927f002cffa4a77af4ce6be4c2be))
* **componentes:** painel para baixar e remover, e aviso vindo do portao ([db687c7](https://github.com/nipscernlab/aurora/commit/db687c72da3a3cdd882aee19a5535c17c1cd73d0))
* **componentes:** portao unico que barra ferramenta de componente ausente ([5fd3b7c](https://github.com/nipscernlab/aurora/commit/5fd3b7ca68f7e78d5c35e48f4a4ebd321a1a2a36))
* **componentes:** remover volta com o preco na cara, e o primeiro teste real corrige dois furos ([b00353c](https://github.com/nipscernlab/aurora/commit/b00353c61eeea85a70aa914a217cf7027cf67aaf))
* **doctor:** o YANC inteiro entra no diagnostico, e a falta dos Scripts vira resposta clara ([41b497c](https://github.com/nipscernlab/aurora/commit/41b497ceb579c8f40c7aacdee9bb6922292827e4))
* **github:** limpar o acesso ao fechar passa a ser o padrao ([757cf00](https://github.com/nipscernlab/aurora/commit/757cf007637110fd447cc4a987631cc4c81ee047))
* **relato:** o terminal vai junto, recortado em volta dos erros ([707184d](https://github.com/nipscernlab/aurora/commit/707184db43961b63a913b35a53b1d8bf4cdde76a))
* **relato:** quem bate no limite le quanto falta, em vez de um HTTP 429 ([9e51dec](https://github.com/nipscernlab/aurora/commit/9e51decdb2d5e9cf335fcdac0a9c8e12b86de15b))
* **wave:** monitores de pilha e ULA de volta no layout, via espelhos no tb ([ae9659b](https://github.com/nipscernlab/aurora/commit/ae9659b1100a7d1fb19775b3b29c9635d8185612))
* **wave:** Surfer abre como aba do editor ([b989673](https://github.com/nipscernlab/aurora/commit/b989673807329187f2b8b72e0cd76b7a43f6f11b))


### Bug Fixes

* **bootstrap:** surfer nips.10, exe e bundle web baixados do registro ([5f7bd1d](https://github.com/nipscernlab/aurora/commit/5f7bd1d54c781829c50953a1cc2acd451f3c0fb7))
* **componentes:** a barra de progresso sobrevive a troca de aba e some no fim ([ab3acd5](https://github.com/nipscernlab/aurora/commit/ab3acd51a6aabcd8095a71557cd993f14b79035e))
* **componentes:** o que foi baixado sobrevive a atualizacao ([48211fd](https://github.com/nipscernlab/aurora/commit/48211fd3060d406ca39c4d1bd84fef90506f363c))
* **prism:** volta o marcador de bits do barramento, ajustado ao tema ([1af5841](https://github.com/nipscernlab/aurora/commit/1af58416ddc4ae271f563b107a86d35fd95f39db))
* **settings:** selos dos componentes alinhados em coluna propria ([7820942](https://github.com/nipscernlab/aurora/commit/7820942291a2427e8c3181f84de5e5f1d74bfbb2))


### Documentation

* **todo:** componentes e report de bug saem do backlog, com o que ainda falta ([9692046](https://github.com/nipscernlab/aurora/commit/9692046480295c79e832d0d5f8b66c4af9c1cf67))
* **todo:** estado da SignPath pos-resposta e pendencias do dia 20/08 ([12f1635](https://github.com/nipscernlab/aurora/commit/12f1635ad9b6c3632c34e0a296d30bd29aff8fc9))
* **todo:** producao muda o custo de errar; tres frentes novas e o estado da SignPath ([dd57a1f](https://github.com/nipscernlab/aurora/commit/dd57a1f6ec74116ea18ae91e6b1226a7126db483))


### Build

* **deps-dev:** bump the dev-dependencies group across 1 directory with 5 updates ([#84](https://github.com/nipscernlab/aurora/issues/84)) ([f3905a6](https://github.com/nipscernlab/aurora/commit/f3905a6e72f5c8b9d4ccbbf11d07df510974d73d))
* **deps:** bump @anthropic-ai/claude-agent-sdk from 0.3.226 to 0.3.233 ([#88](https://github.com/nipscernlab/aurora/issues/88)) ([285513d](https://github.com/nipscernlab/aurora/commit/285513dc1938d69b8b0117f7781fd5165a7860a8))
* **deps:** bump the ai-sdk group across 1 directory with 6 updates ([#85](https://github.com/nipscernlab/aurora/issues/85)) ([3c0443c](https://github.com/nipscernlab/aurora/commit/3c0443c6ef48510629967dfda31ad52b408e11f8))

## [6.6.1](https://github.com/nipscernlab/aurora/compare/v6.6.0...v6.6.1) (2026-08-18)


### Bug Fixes

* create_surfer_layout, .v novo na visao Verilog, e caminho de projeto validado ([cf4efe3](https://github.com/nipscernlab/aurora/commit/cf4efe385b9456c88afb14817952958c66f954de))
* **css:** o botao destrutivo usa o token de texto sobre fundo forte ([b29f4b2](https://github.com/nipscernlab/aurora/commit/b29f4b2b8409ba33970add3ed1de691a77c01c3f))
* **editor:** o realce do C+- caia inteiro na notacao de Dirac ([4b5add6](https://github.com/nipscernlab/aurora/commit/4b5add603f5fdd7fc908bdfdbc328ca620015256))
* **release:** fecha a cadeia entre criar a Release e construir o instalador ([4577dac](https://github.com/nipscernlab/aurora/commit/4577dac0ad3b7a98bac3be37b2e98d1c503265b9))
* **update:** janela do tamanho do conteudo, e o aviso do boot deixa de mostrar a chave ([31c66a8](https://github.com/nipscernlab/aurora/commit/31c66a89c32c5f46f95330b70dd23b8517b7d013))


### Documentation

* **ai:** regenera a referencia de ferramentas, que a CI acusou desatualizada ([2fe056d](https://github.com/nipscernlab/aurora/commit/2fe056db1e1c073b91a67c6b6aa4ccee3838d3c3))

## [6.6.0](https://github.com/nipscernlab/aurora/compare/v6.5.0...v6.6.0) (2026-08-18)


### Features

* licenca do instalador em texto puro, limpeza do GitHub, e menos travessoes ([73b49d8](https://github.com/nipscernlab/aurora/commit/73b49d89dfccba73cedb33260e1e9944b73460a0))
* oito ajustes pedidos em 09/08/2026 ([5fd85b3](https://github.com/nipscernlab/aurora/commit/5fd85b337ce53159113fe6c1d65ebe373a0d3028))

## [6.5.0](https://github.com/nipscernlab/aurora/compare/v6.4.3...v6.5.0) (2026-08-17)


### Features

* **installer:** licenca com aceite obrigatorio antes de instalar ([44a5bfb](https://github.com/nipscernlab/aurora/commit/44a5bfb9d657fe22e363274672e2456414e28932))

## [6.4.3](https://github.com/nipscernlab/aurora/compare/v6.4.2...v6.4.3) (2026-08-16)


### Bug Fixes

* **docs:** manual online muda para nipscern.com/library/sapho ([1534f43](https://github.com/nipscernlab/aurora/commit/1534f433ea0c334392514fef5be4facf048c6c50))


### Documentation

* **todo:** a atualizacao precisa do caminho do updater liberado, e o instalador nao pode rodar como admin ([52a11ac](https://github.com/nipscernlab/aurora/commit/52a11ac3c4ebb51f915abd6cb77db19837338089))
* **todo:** o disco por perfil era 1,6 GB no papel e e 2,3 GB medido ([df8a3ca](https://github.com/nipscernlab/aurora/commit/df8a3ca4a79ff9322449662fd1770a48863531ef))

## [6.4.2](https://github.com/nipscernlab/aurora/compare/v6.4.1...v6.4.2) (2026-08-14)


### Bug Fixes

* **update:** publica a limpeza da janela de atualizacao ([f9b902d](https://github.com/nipscernlab/aurora/commit/f9b902d161f4937edf73e6ea442a587ed35e756c))

## [6.4.1](https://github.com/nipscernlab/aurora/compare/v6.4.0...v6.4.1) (2026-08-14)


### Bug Fixes

* **lifecycle:** garante que fechar a AURORA mate o processo, e varre orfaos ao abrir ([401ce9b](https://github.com/nipscernlab/aurora/commit/401ce9b550bd658914271b42020c21461670a599))
* **release:** a publicacao sai das maos do electron-builder e vira um passo so ([ea2be9b](https://github.com/nipscernlab/aurora/commit/ea2be9b4a3a6d7457427714caeb9374d9e739728))
* **release:** a sentinela procurava um surfer.exe que foi renomeado ha tempo ([bd45142](https://github.com/nipscernlab/aurora/commit/bd4514230c8ec1a7e51d1ce81ef0d9b0c14c4766))
* **release:** o espelhamento das notas nunca rodou, e ninguem tinha visto ([45b1d64](https://github.com/nipscernlab/aurora/commit/45b1d64632947d61156b5e3951eb22837bf2edd1))
* **release:** o portao de integridade lia bytes e acusava um feed que estava certo ([690d5d7](https://github.com/nipscernlab/aurora/commit/690d5d7ee087f2abf092336cf1ced6cb4bce1b63))
* **updates:** "verificar agora" responde na interface, e nao num dialog modal ([6dc3b4e](https://github.com/nipscernlab/aurora/commit/6dc3b4e559f45e3dc7af5724cb35b072fe3bcaf3))


### Refactor

* remove as nove funcoes que ninguem chamava ([22421e3](https://github.com/nipscernlab/aurora/commit/22421e31ae07392fcb04b01bfca1c4f9f5bae561))


### Documentation

* **licenca:** o YANC nao e software de terceiros, e obra do laboratorio ([41845fe](https://github.com/nipscernlab/aurora/commit/41845fe7beee3b59b934723d7e84c2e51b684e4d))
* **todo:** risca a release publicada e registra codigo morto e estilos ([fbd768a](https://github.com/nipscernlab/aurora/commit/fbd768a549505fe7ca1e0c090d1e5cbec8eaf55b))
* **todo:** risca as paletas e a varredura de codigo morto, com o que sobrou de cada uma ([e4e4368](https://github.com/nipscernlab/aurora/commit/e4e43683ed5bb2c62cf7e0acc7096b90cbca468b))


### Build

* **deps:** bump @anthropic-ai/claude-code from 2.1.222 to 2.1.226 ([#69](https://github.com/nipscernlab/aurora/issues/69)) ([1a863ca](https://github.com/nipscernlab/aurora/commit/1a863ca436d35dec18c5465e9e6060424f78b2a1))
* **deps:** bump @openai/codex from 0.146.0 to 0.147.0 ([#71](https://github.com/nipscernlab/aurora/issues/71)) ([58523e0](https://github.com/nipscernlab/aurora/commit/58523e05488a4a208867c6f8bcfbee5f34657e5f))
* **deps:** bump actions/upload-artifact from 4 to 7 ([#76](https://github.com/nipscernlab/aurora/issues/76)) ([96473bd](https://github.com/nipscernlab/aurora/commit/96473bdb6adf2d2faff17dcf3b13bda05853d8ca))
* **deps:** bump katex from 0.18.2 to 0.18.3 ([#74](https://github.com/nipscernlab/aurora/issues/74)) ([afa632d](https://github.com/nipscernlab/aurora/commit/afa632db2da78c305902b6bfeeed02742ad3b872))
* **deps:** bump web-tree-sitter from 0.26.11 to 0.26.12 ([#75](https://github.com/nipscernlab/aurora/issues/75)) ([18f9781](https://github.com/nipscernlab/aurora/commit/18f97816ff947060201d4debac721364720a2683))

## [6.4.0](https://github.com/nipscernlab/aurora/compare/v6.3.2...v6.4.0) (2026-08-11)


### Features

* **a11y:** focus-trap + return-focus no aurora-modal, aria-live no aurora-toast ([d24134d](https://github.com/nipscernlab/aurora/commit/d24134df3019601b0ec2aee090e6a68a2acc2c82))
* **about:** disclosure de software de terceiros no painel About (item 25) ([3d4ac32](https://github.com/nipscernlab/aurora/commit/3d4ac32038d59a56908101d0d76f1732945ea1e5))
* **ai:** baixa Claude Code/Codex sob demanda (B12) — instalador ~457MB menor ([44f2685](https://github.com/nipscernlab/aurora/commit/44f26856e51cc3edddc8c2840d48702329a199f5))
* **ai:** brilho do painel de IA em onda — cortinas que cruzam, pulso bem suave ([4663af7](https://github.com/nipscernlab/aurora/commit/4663af72df91860cadf934c55686cd22c24387ad))
* **ai:** click an attached chat image to view it full-size (lightbox) ([09fd100](https://github.com/nipscernlab/aurora/commit/09fd10016fd873f18bee6c3c9d67d2c32ddc4eda))
* **ai:** composer attachments — UI + payload (images & files), part 1/2 ([8d7e27b](https://github.com/nipscernlab/aurora/commit/8d7e27ba8db472e376c7c6ba0cad167b62364c6f))
* **ai:** consume composer attachments in all 3 transports (images & files), part 2/2 ([494df92](https://github.com/nipscernlab/aurora/commit/494df92d914f201521ff5df336568e5c0ad6fe8f))
* **ai:** enriquece system prompt (diretivas SAPHO + tools novas) ([026c8f0](https://github.com/nipscernlab/aurora/commit/026c8f09ec63d7452b4dbdf3a61722331b9ab7ba))
* **ai:** fechar projeto e criar layout do Surfer viram ferramentas ([41d8b88](https://github.com/nipscernlab/aurora/commit/41d8b88b1facbf50a7a3af2a448fce9f77ce447c))
* **ai:** fixes de render do chat (ordem/LaTeX) + barra de uso do Claude ([b2a9b6b](https://github.com/nipscernlab/aurora/commit/b2a9b6b1d46ae49449fadd1ebc20fcc8e7aa0511))
* **ai:** G1 — APIs de git completas para a IA (namespace git + 14 tools) ([e5c9a24](https://github.com/nipscernlab/aurora/commit/e5c9a24407b04f7a50e921d5138ed2b98fa80078))
* **ai:** governança de modelos (G6) — robustez de id + tokens por conversa ([281aa4b](https://github.com/nipscernlab/aurora/commit/281aa4b414356b92427b9a0daeb5c6c6b9c6ea92))
* **ai:** injecao mid-turn — follow-up entra na sessao viva ([bdea140](https://github.com/nipscernlab/aurora/commit/bdea140491188ea0b76a148d7e039912a5fcdcfe))
* **ai:** memoria de projeto (remember/forget/list_memories) ([abfd0ce](https://github.com/nipscernlab/aurora/commit/abfd0ce48965ab11c8f233ded8ba0445fb8353c2))
* **ai:** ponte Claude Code migrada para o Claude Agent SDK (com fallback) ([1111ede](https://github.com/nipscernlab/aurora/commit/1111ede49e2818f2af41c71ae428745063bb4115))
* **ai:** ponte Codex migrada para o @openai/codex-sdk (com fallback) ([28bec3e](https://github.com/nipscernlab/aurora/commit/28bec3e511322651a137150b19ecb475130ded78))
* **ai:** registro permanente da pergunta + visual do multiSelect ([ad1388a](https://github.com/nipscernlab/aurora/commit/ad1388a8ee9c4098b9534e5f35644ccda0ec0fb5))
* **ai:** retry/backoff transitório + tabela única de timeouts (§18.5 itens 4-5) ([c8cd3fc](https://github.com/nipscernlab/aurora/commit/c8cd3fcfacc100c7e0e344195dd0469a1beec313))
* **ai:** tools run_in_terminal e open_surfer ([710857b](https://github.com/nipscernlab/aurora/commit/710857bd294671527cd59790f33fdccc8afc0fd9))
* **api:** createProcessor recusa duplicata pela file tree (pasta no disco), revive ref morta do .spf ([7f655f5](https://github.com/nipscernlab/aurora/commit/7f655f54add91eb12a8b7ae6107e83fd32f5740d))
* **api:** get/setSurferMultiWindow nas AI tools (toggle de varias janelas do Surfer) ([461129b](https://github.com/nipscernlab/aurora/commit/461129be4035087098b52d5b19bc2c53296b7d03))
* aurora-panel shell + Surfer/GTKWave procType var-tag + git badges right-align ([b2eed4e](https://github.com/nipscernlab/aurora/commit/b2eed4e255f3b41e0e5e7d341445b7fb904745b4))
* **aurora-tabs:** passo 2 — tablist ARIA acessivel (sem rewrite data-driven) ([3980617](https://github.com/nipscernlab/aurora/commit/398061792f80849429a5b1ce07c531f92239552b))
* **aurora:** cortinas de aurora em perspectiva 3D no welcome (estilo Gemini) ([0bbec6c](https://github.com/nipscernlab/aurora/commit/0bbec6cfa5d40c1e78aa89b4ae0829476d3eb85c))
* **bootstrap:** doctor de componentes com restauro e deteccao de bump ([6ee9ede](https://github.com/nipscernlab/aurora/commit/6ee9ede0d7e84ab9dfb5280819e7f909e7bbfbad))
* **dev:** jank overlay — p99 rAF, FPS, jank rate, longtask, TTI HUD (§4.4/G7) ([d4f7735](https://github.com/nipscernlab/aurora/commit/d4f7735c8cc5da506d866a749d2c3c9108c858ab))
* **docs:** manual do SAPHO online e offline no painel About ([#36](https://github.com/nipscernlab/aurora/issues/36)) ([b31b7ed](https://github.com/nipscernlab/aurora/commit/b31b7ed0c3293cc10f8e0f4c9ca91263f704f788))
* **docs:** o manual abre no navegador ou numa janela nossa, a escolha do usuario ([13b3f33](https://github.com/nipscernlab/aurora/commit/13b3f338a80159014b6ba607b550fa2e330354d9))
* **editor:** &lt;aurora-editor&gt; — shell semantico do painel do editor ([09e3cac](https://github.com/nipscernlab/aurora/commit/09e3cacfa244e1e9f8cb46493f8e4f555e238574))
* **editor:** formatação C/C++/CMM no Shift+Alt+F via clang-format ([62e31e6](https://github.com/nipscernlab/aurora/commit/62e31e6d595f2c7eb1e5f1434a799b3af5e0929a))
* **editor:** O7 — highlight preciso via tree-sitter (Verilog/SV/C/C++) ([474a0bb](https://github.com/nipscernlab/aurora/commit/474a0bb69166f6143a0ffa44ac63e741df19c1dc))
* **editor:** preview markdown/HTML em split (botão lupa) ([0f8c49d](https://github.com/nipscernlab/aurora/commit/0f8c49d5fbd43e58359a78beac5e600b04b3fbcd))
* **editor:** rolagem casada entre o codigo e o preview renderizado ([c552b11](https://github.com/nipscernlab/aurora/commit/c552b11c33b37708f9047e7a28a64a240d27ca6f))
* **editor:** syntax highlight de MATLAB/Octave (.m) ([3f6fe1f](https://github.com/nipscernlab/aurora/commit/3f6fe1f6e4ba0abe7e402c841115355a0bd69455))
* **editor:** the focused editor's tab always activates (incl. splits) ([e568161](https://github.com/nipscernlab/aurora/commit/e56816155acf0d243c69601058dc4b633e3cd546))
* **editor:** varinha de formatar ao lado do split, e a IA usa o mesmo caminho ([e389b83](https://github.com/nipscernlab/aurora/commit/e389b832e36873578e86b58f5201b2ca0d097d73))
* **file-tree:** CRUD completo estilo VS Code na view Folders + open terminal here ([711dfd4](https://github.com/nipscernlab/aurora/commit/711dfd4a953dee9374b28e662135e2a4c55f9764))
* **file-tree:** rework Folders view with library icons, gitignore muting and .inv ([3d173de](https://github.com/nipscernlab/aurora/commit/3d173dee4b00412c017dee7b8eb43bd217b9c300))
* **git+i18n:** i18n EN/PT (painel IA + painel Git) e nova experiencia de clone (workflow 4 agentes) ([9d75dcc](https://github.com/nipscernlab/aurora/commit/9d75dcc7187fe9db6dc03b55edc1027ebe2e7545))
* **git:** ativar login OAuth (Device Flow) — Client ID do OAuth App "sapho" ([082ea72](https://github.com/nipscernlab/aurora/commit/082ea72e1e86da2a66da087c5f88c82b415f3eb1))
* **git:** backend de source-control embutido (simple-git) + conexao de conta GitHub ([3c109a3](https://github.com/nipscernlab/aurora/commit/3c109a3cabd8517c129dbfc6d3e6abc6e4d0fca3))
* **git:** branches estilo GitHub Desktop — trocar, criar e merge (1/3) ([3188f58](https://github.com/nipscernlab/aurora/commit/3188f5877f235f4d6e62cfa6aa453de6b22ffb6d))
* **git:** changes com checkbox (marca staged) + linhas +/- por arquivo + commit exige titulo ([2d4dd19](https://github.com/nipscernlab/aurora/commit/2d4dd19fd2ef029b8c7c93ba2301241a754fb4ee))
* **git:** commit no diff de history + feedback no clique, amend pro, descricao auto-grow, push so com commit ([38b4820](https://github.com/nipscernlab/aurora/commit/38b48204f24ec533775432b2d4736c3a9b7584d4))
* **git:** Dagr usa a fonte Norse correta (download no bootstrap) + header redesenhado ([bc9d5cd](https://github.com/nipscernlab/aurora/commit/bc9d5cdd8592556eb026739b865a832ae022a593))
* **git:** Dagr, nome e runa Dagaz para o Source Control (G2) ([1b2c3c3](https://github.com/nipscernlab/aurora/commit/1b2c3c3043c5807b427df80c2d6eca33c29394fc))
* **git:** destacar repos seus vs de organizacao + open-in-SAPHO verificado + limpar tudo ao desconectar ([7b32acb](https://github.com/nipscernlab/aurora/commit/7b32acb0b27935eb423af812733afa054b1e4251))
* **git:** feedback ao vivo no painel + corrige barra vazia e foto de perfil ([363ef4e](https://github.com/nipscernlab/aurora/commit/363ef4e9473213b49df042fdb6b4780ef9607f8a))
* **git:** gerenciador de projetos clonados + menu de contexto + .spf tolerante ([a2ddcd7](https://github.com/nipscernlab/aurora/commit/a2ddcd716bcbbded0858c1545e61bb1a6e88abe6))
* **git:** guia "i" do token — passo-a-passo + tabela de permissoes por recurso (PT/EN) ([63b3072](https://github.com/nipscernlab/aurora/commit/63b30725373b7b008e97794122112d5fe60181ed))
* **git:** indicador do GitHub na status bar (icone -&gt; avatar ao logar) ([1cf5b8a](https://github.com/nipscernlab/aurora/commit/1cf5b8a1f661cf9d03ed9fbff0e9061a54a7e0c7))
* **git:** login OAuth (Device Flow) + criar repo com arquivos + aviso ao abrir projeto ([d849d66](https://github.com/nipscernlab/aurora/commit/d849d66ebdffe902480875eecb0c9e20986fb243))
* **git:** marca d'agua "Dagr" (rune + Norse) no fundo do painel Dagr ([a268edc](https://github.com/nipscernlab/aurora/commit/a268edc9d753d88548bf545453d359bdb122eb7a))
* **git:** menu de branches sem corte + ver historico de clone sem .spf (browse read-only) ([1a8c3ad](https://github.com/nipscernlab/aurora/commit/1a8c3adc13dc8864b1e25932ab2a8ad1fbccd06e))
* **git:** nome do repo, criar repo se nao houver, historico; brilho visivel + badge limpo ([b79a7bc](https://github.com/nipscernlab/aurora/commit/b79a7bc805a5bf102cd95bd13a0b0a08f3320500))
* **git:** overhaul visual estilo GitHub Desktop + fade do progresso + lembrar pasta de clone ([90ba38e](https://github.com/nipscernlab/aurora/commit/90ba38e6a97e140e66313962124733df76809c6c))
* **git:** painel completo estilo GitHub Desktop (abas, commit rico, undo/amend, clone) + badge ([8c97a85](https://github.com/nipscernlab/aurora/commit/8c97a85bbd08a4bc816c9514eca4babdd4ea6e07))
* **git:** painel de source-control embutido (UI) — conectar conta + gerenciar projeto ([89ce653](https://github.com/nipscernlab/aurora/commit/89ce653b2b1a3057aed90051719fc5a742e7df56))
* **git:** refaz o painel + corrige push/pull/diff/avatar; brilho vira raio arcado ([7132b8c](https://github.com/nipscernlab/aurora/commit/7132b8cbbc791c9ffcefb4f1e3c7490272caa9cc))
* **git:** repos de organizacoes na lista de clone + barra de progresso do clone ([5b3b52d](https://github.com/nipscernlab/aurora/commit/5b3b52d1d33f1b90faaba006e05a5da677b20ca4))
* **git:** stage otimista (sem recarregar tudo) + selecao por shift + changes ao vivo ([434f4b7](https://github.com/nipscernlab/aurora/commit/434f4b742751098a1b9eecc43cfa6547b41e5c96))
* **git:** stash — trocar de branch com alteracoes nao commitadas + restaurar/descartar ([32975e9](https://github.com/nipscernlab/aurora/commit/32975e963cc09ac59236c14a8d6a3e6afcd840ff))
* **i18n:** G4 — auditoria de i18n (script + guard de CI) + 5 chaves; command-palette ja pronto ([a9176d7](https://github.com/nipscernlab/aurora/commit/a9176d7d0a55a68d517329e7aa2def92984d233d))
* **lsp:** O11 — slang-server (análise semântica de SystemVerilog + autocompletar) ([96f6507](https://github.com/nipscernlab/aurora/commit/96f65076cf5c267a52953dd7b6099b5289f7620d))
* **lsp:** O2 — Verible language server (diagnostics, format, outline, hover, def/refs) ([d445088](https://github.com/nipscernlab/aurora/commit/d445088a65408d740a83874c66158b16e7a9ad62))
* **prism:** área de trabalho da simulação — rótulos limpos, fit/zoom/pan, contraste ([723f528](https://github.com/nipscernlab/aurora/commit/723f528772adac32124ba692fe7f1191316d2f60))
* **prism:** fundo uniforme + dígito 0/1 ao vivo em cada caixinha de I/O ([dd05884](https://github.com/nipscernlab/aurora/commit/dd05884e5ec4a949a2da26aab3264f1405d3096e))
* **prism:** mouse back/forward buttons walk the module click history ([9384a1a](https://github.com/nipscernlab/aurora/commit/9384a1a6a640ed4d0fdb88b688bc23feaa729df7))
* **prism:** simulação DigitalJS interativa no PRISM (O9, modo "Simular") ([dcaa6aa](https://github.com/nipscernlab/aurora/commit/dcaa6aa7a47b1ea426d2255c86d38ef2f109c616))
* **pylibs:** bibliotecas valem para qualquer .py, com isolamento por .pth ([edb1c50](https://github.com/nipscernlab/aurora/commit/edb1c50265f56642a1bd1d378b6e16e02b40bad9))
* **pylibs:** doctor de integridade, 29 bibliotecas, logos reais e toolbar em duas linhas ([9f327a2](https://github.com/nipscernlab/aurora/commit/9f327a20443a707b39cdfefbf88751592d5fbde8))
* **pylibs:** lista vem do repo publico aurora-pylibs, com copia local de reserva ([bb6c47b](https://github.com/nipscernlab/aurora/commit/bb6c47b92611179b6434d7de9570bfa7e78c74a5))
* **pylibs:** painel de bibliotecas Python com instalar, remover e reparar ([9081148](https://github.com/nipscernlab/aurora/commit/908114833673a2be4002f9b40cf27ca2f01c0fbe))
* **rename:** rename de projeto da IA vira job com progresso + verdito final ([75afc52](https://github.com/nipscernlab/aurora/commit/75afc527f393344d99d3228bb676c3fccbacf029))
* **search:** "Find in files" — busca em todo o projeto (item 32) ([f42f8ac](https://github.com/nipscernlab/aurora/commit/f42f8acddfb0d491a1f6c63e424f6fd41abe8f2c))
* **search:** persiste os toggles do find-in-files (O4) + fecha o tier facil ([0d634d0](https://github.com/nipscernlab/aurora/commit/0d634d088cf5790984a93912cee39ec2f97eac3e))
* **security:** add a Content-Security-Policy + sandbox every window (§13.G) ([13ac024](https://github.com/nipscernlab/aurora/commit/13ac02430681d085d14e2ccb819e10c9b538fa34))
* **shell:** &lt;aurora-modal&gt; base chrome (Design Lab) + defer the toolbars in §13 ([9d9f3b3](https://github.com/nipscernlab/aurora/commit/9d9f3b3de85471efc8c7bcf62a67dfe5feb581c4))
* **shell:** convert Processor Hub + Wave Config to &lt;aurora-modal&gt; (3 of 4 done) ([50f7d3d](https://github.com/nipscernlab/aurora/commit/50f7d3dde5deaa97c46ca25fc578bed68d4562a1))
* **shell:** convert the Settings modal to &lt;aurora-modal&gt; — all 4 modals done ([e796131](https://github.com/nipscernlab/aurora/commit/e7961318270b9011ee928c2e6b7783b333a9e566))
* **shell:** Lit foundation + Design Lab + first component &lt;aurora-statusbar&gt; (Lit shell Fase B) ([7e43aca](https://github.com/nipscernlab/aurora/commit/7e43aca7fedfed8466a7afacf75c46bfa3c19f26))
* **shell:** migrate command palette to &lt;aurora-command-palette&gt; (3rd live component) ([96d5e3c](https://github.com/nipscernlab/aurora/commit/96d5e3c4a9b9115a56efc780e8688fef8939f7a1))
* **shell:** migrate notifications to &lt;aurora-toast&gt; — first live Lit component (Fase C) ([2c001ce](https://github.com/nipscernlab/aurora/commit/2c001cece82d82c8f90c8eee3db16eb7ae0d3d82))
* **shell:** migrate the tooltip to &lt;aurora-tooltip&gt; (Lit shell, 2nd live component) ([a9e5111](https://github.com/nipscernlab/aurora/commit/a9e51112c76c7fb6cf1ba4e178b741f3822675e7))
* **shell:** migrate welcome screen to &lt;aurora-welcome&gt; (4th live component) ([2f3e1c4](https://github.com/nipscernlab/aurora/commit/2f3e1c46a0500a95b5bcb9dcba8d0669ad57651d))
* **shell:** wire &lt;aurora-modal&gt; as a drop-in + convert the New Project modal ([156844a](https://github.com/nipscernlab/aurora/commit/156844a09b078a12ccc0fc9157341d1a08160c36))
* **statusbar:** liga a &lt;aurora-statusbar&gt; ao vivo (thin shell) — primeiro do tier 2 ([d7d1702](https://github.com/nipscernlab/aurora/commit/d7d1702852f16fbb06e496a8f8053fa027112930))
* **surfer:** AURORA usa o fork NIPSCERN surfer-aurora.exe no lugar do upstream ([a4b39a7](https://github.com/nipscernlab/aurora/commit/a4b39a7bedee54536faae99bea2af2322d5254dd))
* **surfer:** liga o download do binario do fork (v0.7.0-nips.1 publicado) ([0aca6a7](https://github.com/nipscernlab/aurora/commit/0aca6a77d86bd1b83b606454929ceb97ec6e721b))
* **surfer:** sinais de 1 bit como onda quadrada (format 'Bit') ([19bbc02](https://github.com/nipscernlab/aurora/commit/19bbc0262505e987ee62938573abb0b1ed8dd5fe))
* **tabs:** &lt;aurora-tabs&gt; — shell semântico do tab strip (migração Lit step 1) ([fb0e943](https://github.com/nipscernlab/aurora/commit/fb0e9437804368b6c36d540642adba80f296d22f))
* **terminal:** &lt;aurora-terminal&gt; — shell semântico do painel de terminal (Lit step 1) ([67306c8](https://github.com/nipscernlab/aurora/commit/67306c837f150f90f8fa33ff143ab857f98aa3f7))
* **terminal:** as abas que nao cabem vao para uma lista, em vez de encavalar ([af9c56a](https://github.com/nipscernlab/aurora/commit/af9c56a3a53d1fd4fbbf35e18e694eb01579683a))
* **terminal:** auto-scroll suave que sempre chega no fim e segue o stream ([bb5f138](https://github.com/nipscernlab/aurora/commit/bb5f1387f891761d3d15cd974ff8922c3f4fee1a))
* **terminal:** prompt tematizado (aurora) no TCMD ([156febe](https://github.com/nipscernlab/aurora/commit/156febe8bf278c1372f3f2ffb2f45fcd7f355cc0))
* **terminal:** shell interativo embutido (TCMD) ao lado do THTEST ([0512618](https://github.com/nipscernlab/aurora/commit/05126189705fa991633587c0d315ab927b957266))
* **terminal:** terminal estreito empilha as abas numa coluna a direita ([629d98b](https://github.com/nipscernlab/aurora/commit/629d98bb087521ca98b555484eef57f6e2c49717))
* **terminal:** terminal real no TCMD (xterm.js + PTY) — input inline, autocomplete, cópia, links ([4303f14](https://github.com/nipscernlab/aurora/commit/4303f14fbfe94fbf952ad3082ad69a3e400f6a36))
* **titlebar:** liga a &lt;aurora-titlebar&gt; ao vivo (sem shadow DOM, preserva app-region) ([806fb04](https://github.com/nipscernlab/aurora/commit/806fb04bb268d5508d0f649a793f9fe949c3d26e))
* **tokens:** add the DESIGN §3 semantic layer + tokenize z-index literals (Lit shell Fase A) ([37b4094](https://github.com/nipscernlab/aurora/commit/37b409482ec5430aa26f960f203cc3143a9e0c5c))
* **tree:** &lt;aurora-tree&gt; — shell semântico do file tree (Lit step 1) ([31287b7](https://github.com/nipscernlab/aurora/commit/31287b7cb47d19e1e6289cce7a73600b51b39fbe))
* **tree:** arrastar e soltar na visao Folder, e o icone segue o que se digita ([91ff01d](https://github.com/nipscernlab/aurora/commit/91ff01d7c51e285fef2289b01fc211b5f4e4a9f6))
* **tree:** criar .gitignore pelo menu da file tree (com defaults SAPHO) ([b017b8f](https://github.com/nipscernlab/aurora/commit/b017b8f47f07cbc002882c40a33911248722259a))
* **tree:** Ctrl+Z e Ctrl+Shift+Z para criar, renomear, mover e deletar ([e8cff89](https://github.com/nipscernlab/aurora/commit/e8cff8962dad96c08338d2b0e2cc52977e4f97f0))
* **tree:** decoracoes de status git na file tree (estilo VS Code, ambas as views) ([d2aa1d8](https://github.com/nipscernlab/aurora/commit/d2aa1d8210cbca04a187a199213721fb7e2844c2))
* **ui:** command palette (Ctrl+K / Ctrl+Shift+P) ([32f1ae7](https://github.com/nipscernlab/aurora/commit/32f1ae7b1407c480409ae6b4ff5f1c6b6fc837bf))
* **ui:** ícone de colapsar da file tree → ph-minus-square (glifo do ([711dfd4](https://github.com/nipscernlab/aurora/commit/711dfd4a953dee9374b28e662135e2a4c55f9764))
* **ui:** raio de foco na arvore e gradiente no foco de input ([aa3ce9e](https://github.com/nipscernlab/aurora/commit/aa3ce9ed8e9161375bd33876e1bfd943fd297d82))
* **ui:** relatar um problema por e-mail, com o diagnostico ja preenchido ([c435265](https://github.com/nipscernlab/aurora/commit/c4352653c388c6d3367d1b01e69be25e7230b1fb))
* **ui:** sete ajustes de interface pedidos em 08/08/2026 ([b22deb9](https://github.com/nipscernlab/aurora/commit/b22deb935e40b03a298ae8dbef2ce8d725be1a48))
* **ui:** trilho de borda traz de volta a arvore e o painel de IA colapsados ([082837d](https://github.com/nipscernlab/aurora/commit/082837ddfbbaa1290a5824f9256eac6ad5c27d2e))
* **updater:** agendamento com retentativa, retomada de download e diagnostico ([36f867c](https://github.com/nipscernlab/aurora/commit/36f867cc3aab34cc88b402518b469fe72500dcbf))
* **updater:** instala ao fechar; documenta delta e implantacao no laboratorio ([4d9fcce](https://github.com/nipscernlab/aurora/commit/4d9fcce0d110aced9997061a72525a7bee3dc4c9))
* **ux:** three quality-of-life wins — .spf highlight, welcome processor hover, chat follow-up queue ([016230c](https://github.com/nipscernlab/aurora/commit/016230c0f60b68ff7bbe5049ab405711d81387ff))
* **wave:** auto-gerar layout curado do Surfer (.surf.ron) — buildSurferLayout ([115c329](https://github.com/nipscernlab/aurora/commit/115c3290081280810059d1706d136f65b2780683))
* **wave:** decode de Assembly/C± no Surfer + tracks de instrução sempre visíveis ([25d258a](https://github.com/nipscernlab/aurora/commit/25d258a8da26eaacbd486d8987ceb019386e8ff1))
* **wave:** decode de números complexos no Surfer (pre-pass via comp2gtkw) ([e037184](https://github.com/nipscernlab/aurora/commit/e03718408cc7bd8b6ed809e71919fd3cc35ea7e8))
* **wave:** grupos colapsaveis por processador no Surfer (.surf.ron) ([1b1ba48](https://github.com/nipscernlab/aurora/commit/1b1ba48b2a47a0f3cd04e6b79322d515a0e38006))
* **wave:** labels Assembly/C+- por nome do processador + dividers coloridos no Surfer ([08edb3d](https://github.com/nipscernlab/aurora/commit/08edb3da9ca0647fb39de5b9569d626ea58db0ce))
* **wave:** logos reais de GTKWave e Surfer nos botões do toggle de viewer ([21a7d67](https://github.com/nipscernlab/aurora/commit/21a7d67d37ee7e54fa6ed5d6d98c0626ecc51036))
* **wave:** markers automaticos de latencia no Surfer (entrada -&gt; saida) ([4f206ca](https://github.com/nipscernlab/aurora/commit/4f206cad4fda85a17ccd4951d2ccfc879d358ad6))
* **wave:** O3 — streamar o build do Verilator (antes ~10-60s mudo) ([63cff45](https://github.com/nipscernlab/aurora/commit/63cff4512c6e8f318ba6f0de5622feff301efffd))
* **wave:** polish do Surfer — floats como analog (curva DSP) + clk/rst meia-altura ([f8b2e5b](https://github.com/nipscernlab/aurora/commit/f8b2e5bb9efa6cdf0d0eb32e5dc785cbfa0e27eb))
* **wave:** robustez dos mappings do Surfer — anti-staleness, namespacing, escrita atomica ([d59b225](https://github.com/nipscernlab/aurora/commit/d59b2253728709541249faf17272b3d66a966d2d))
* **wave:** simulacao roda na pasta do testbench em projeto puro-HDL ([1877280](https://github.com/nipscernlab/aurora/commit/1877280c45789914ce77c307ef3c348e589b83b3))
* **wave:** Surfer como viewer opt-in ao lado do GTKWave (toggle + API da IA) ([2a343ee](https://github.com/nipscernlab/aurora/commit/2a343ee67306bab82b6dcd256536adc7492f2dfb))
* **wave:** Surfer layout files (.surf.ron/.sucl) — picker viewer-aware + 6 AI tools + janela centralizada ([a9f3337](https://github.com/nipscernlab/aurora/commit/a9f333787b9dd8b0be7965691ea7953958940a6f))
* **wave:** toggle de varias janelas do Surfer no modal Wave Configuration ([43f315b](https://github.com/nipscernlab/aurora/commit/43f315b7c39068b13e95a1fd971cd5149d331bc6))
* **wave:** trio de quick-wins do Surfer — auto-reload, folding curado, pre-checks ([7486e19](https://github.com/nipscernlab/aurora/commit/7486e19c099df606c9da4ed99d019aadedf26c2f))
* **welcome:** aurora — taller, mountain-varied heights + more visible filetes (still continuous) ([6dce182](https://github.com/nipscernlab/aurora/commit/6dce182be0fb95e136bd397b90b0520dd716280d))
* **welcome:** re-estiliza card de processadores (DESIGN.md) ([c184439](https://github.com/nipscernlab/aurora/commit/c184439afacaa62ade4e5b1782227d6e20350b18))
* **welcome:** realistic continuous aurora ribbons — green body, magenta/pink tips ([a57482a](https://github.com/nipscernlab/aurora/commit/a57482a146c9c275b5b4f151c4009158c45afc47))
* **welcome:** redesign the ambient aurora as a bottom-anchored filament landscape ([9051671](https://github.com/nipscernlab/aurora/commit/90516710168d5d65ec606149f2c5478b1755a161))


### Bug Fixes

* **ai:** brilho do painel agora lilas, mais longe e sem efeito-GIF ([5724a03](https://github.com/nipscernlab/aurora/commit/5724a03b2b2c5b16baf05be0796159dcc83f4aa5))
* **ai:** brilho vira bolha de luz no rodape — mais intenso e mais vivo ([e869c95](https://github.com/nipscernlab/aurora/commit/e869c955a8d8ab9e5d57d222b0a44ace5f3ba4b1))
* **ai:** card de AskUserQuestion em modo bypass + modelos/efforts atuais (Claude/Codex) ([538cb47](https://github.com/nipscernlab/aurora/commit/538cb470e176e71f127492dca074dedb0066a797))
* **ai:** card do AskUserQuestion nunca renderizava no caminho do SDK ([0e8d7c4](https://github.com/nipscernlab/aurora/commit/0e8d7c472cab30867f4097121f6a723daa89b7d2))
* **ai:** clean attachment temps at startup only (not on quit) + docs notes ([f0877e4](https://github.com/nipscernlab/aurora/commit/f0877e45bca088fb1a3f746c2afb67d8b8ba38e6))
* **ai:** descreve os 50 parametros mudos do manifesto, e trava isso em teste ([bcc15de](https://github.com/nipscernlab/aurora/commit/bcc15ded304b2c66866cd535e1ec1c81b68371c9))
* **ai:** fila de follow-up era inalcancavel pelo teclado ([a51b651](https://github.com/nipscernlab/aurora/commit/a51b65105efba2b41d31c72d5c204da99b1b18b2))
* **ai:** imagens voltam a chegar ao modelo + anexo persiste ao reabrir + glow na 1a msg ([3395951](https://github.com/nipscernlab/aurora/commit/33959511ebd5775f2f63ef74797a02fdc4a3b40a))
* **ai:** kill the AI-chat freeze — backend inactivity timeout + watchdog hard ceiling ([bca7b46](https://github.com/nipscernlab/aurora/commit/bca7b4620431239467230f06a9fba921689c77da))
* **ai:** LaTeX \text no chat + agente fora da pasta do projeto destrava o rename ([6a01ddb](https://github.com/nipscernlab/aurora/commit/6a01ddbaed5cb70d6c94f034d62683476aff6aae))
* **ai:** note/question do card de permissao saiam como codigo ([50d9dbb](https://github.com/nipscernlab/aurora/commit/50d9dbbfd9ec4c8891b8930d28b892d3d0f951e3))
* **ai:** o painel de IA discordava de si mesmo sobre estar aberto ([082837d](https://github.com/nipscernlab/aurora/commit/082837ddfbbaa1290a5824f9256eac6ad5c27d2e))
* **ai:** o system prompt continuava dizendo slang-server 0.2.7 ([af43d0d](https://github.com/nipscernlab/aurora/commit/af43d0d8542712c6a71cd70dd85466fe91271357))
* **ai:** o system prompt sabia coisa errada sobre o yanc e nao sabia o que vem no pacote ([4e1b46c](https://github.com/nipscernlab/aurora/commit/4e1b46c06a7fe7a7925fe6e579f210d3a9bd618e))
* **ai:** rename de projeto/processador volta a ser mecanico (sem card que trava) ([1d3210e](https://github.com/nipscernlab/aurora/commit/1d3210e34a28cd3b2577d6e805248df4dc7cf99c))
* **ai:** stop AI image-attachment temp files from leaking ([2800cb5](https://github.com/nipscernlab/aurora/commit/2800cb5aa6f4028b4951b9ecb561468b4901a15c))
* **ai:** superficie de tools nativas vira allowlist (23 -&gt; 7) ([08be96d](https://github.com/nipscernlab/aurora/commit/08be96d87ca226d270896220c26350818cf0d5ce))
* **ai:** tornar o brilho do painel visivel — banda acima do composer + mais presenca ([604f567](https://github.com/nipscernlab/aurora/commit/604f56785aa96baf2c7b42d9a0cd8744c25bbfe0))
* **aurora:** legibilidade do texto + menos aliasing dos filamentos no welcome ([f3bd52c](https://github.com/nipscernlab/aurora/commit/f3bd52c9e702ffe663df1fa432c511fbf00e85d0))
* **build:** codex-sdk voltava a faltar no pacote; -241MB de binario morto ([33de346](https://github.com/nipscernlab/aurora/commit/33de3462c70ba72605f5b04b16d4f2e45cffb5f9))
* **ci:** check-i18n nao falha no proprio exemplo (…) + handoff p/ migracao de maquina ([5fcab41](https://github.com/nipscernlab/aurora/commit/5fcab41b1f308b0c9f10962cb409e545ae9e80da))
* **ci:** conserta a main apos os merges sem verificacao e tira o manual do lint ([8985a78](https://github.com/nipscernlab/aurora/commit/8985a78da7728c56dc8430a4cabcc7b1a21169cd))
* **cocotb:** testbench reprovado era reportado como simulacao bem-sucedida ([1e9607a](https://github.com/nipscernlab/aurora/commit/1e9607ac1e094f2d8f3c68e3487282ede79dd53d))
* **compile:** cancelar vira autoridade sobre o fluxo; barra suave; scroll livre ([dfcad0f](https://github.com/nipscernlab/aurora/commit/dfcad0fd2037a14e175b64d1dd51668c8ea76189))
* corrige acronimo SAPHO para 'Scalable Architecture Processor for Hardware Optimization' ([cef955c](https://github.com/nipscernlab/aurora/commit/cef955c187fb3fb92dcf673e7f42e3e66bdeb0c6))
* **css:** corrige meu erro anterior sobre o arrasto, e troca sombra por luz ([f51b36f](https://github.com/nipscernlab/aurora/commit/f51b36fcee4b4fba7fa121bc357671dabe673a4f))
* **deps:** js-yaml 4.3.1 e declara a dependencia que o patch-latest-yml usava ([fb80467](https://github.com/nipscernlab/aurora/commit/fb80467e2e7a95b2ed4325a397b4b86a34ee8a78))
* **deps:** pin Claude Code/Codex exatos — npm re-resolvia e travava o npm start ([b8fedce](https://github.com/nipscernlab/aurora/commit/b8fedceca0e93d71bebbdd21e31ef004924be68e))
* **deps:** restaura o package-lock que eu dessincronizei ([f6691ec](https://github.com/nipscernlab/aurora/commit/f6691ec331fd1714a835079b258e72a1217c123b))
* **dev:** spawn Vite directly so the dev server stays up (fixes PRISM/Monaco/close) ([b180961](https://github.com/nipscernlab/aurora/commit/b180961b2d7b4579ebdf510df28c1ca31bbfb095))
* **e2e:** o teste de layout media a tela da maquina, e nao o comportamento ([4d36bb1](https://github.com/nipscernlab/aurora/commit/4d36bb1ea82fe8ae253af92a9f749a8ba03bc69a))
* **editor:** A5 — the four real mapping bugs (find-state, PDF snapshot, dead code) ([7fd8df6](https://github.com/nipscernlab/aurora/commit/7fd8df6f739491550f35500359ddd2387bbad434))
* **editor:** anchor Monaco's vs path to an absolute URL (file:// worker load) ([37fb696](https://github.com/nipscernlab/aurora/commit/37fb696d20ca82323dbc85848bd05c6230ac6b62))
* **editor:** drop editor.blur() — not a Monaco method (P1) ([da53b7b](https://github.com/nipscernlab/aurora/commit/da53b7b286fada4c36bad8f1f511a79d596a5115))
* **errors:** anexa a causa ao relancar erro dentro de catch ([d4a2c14](https://github.com/nipscernlab/aurora/commit/d4a2c1432285ab4b87c3240793e3c2cc431a2ba5))
* **fonts:** real bold/medium — use the variable fonts with a font-weight range ([663b9e3](https://github.com/nipscernlab/aurora/commit/663b9e3fa888378c9da4ca1de859338ceb455f02))
* **fonts:** troca a Norse por Metamorphous e Noto Sans Runic, as duas sob OFL ([50bdc10](https://github.com/nipscernlab/aurora/commit/50bdc10ecf883f1167217856cf1549a78c93beea))
* **git/ui:** diff sem travar (file-list lazy, multi-arquivo, sem binarios) + ESC + i18n dinamico ([7282956](https://github.com/nipscernlab/aurora/commit/72829568128db5d22c4ee82306343a1edcbda29b))
* **git+ai:** feedback no painel (sem toasts), commit travado sem mudancas; brilho calmo ([70d7ecc](https://github.com/nipscernlab/aurora/commit/70d7ecc6cb21718944872b4a8df9cf649415985b))
* **git:** abrir projeto via loadProject (processadores voltam) + todas as branches ([0001d24](https://github.com/nipscernlab/aurora/commit/0001d2476963cb368bae43bb13826fda86862e21))
* **git:** checkout de branch remota (--track) + restaurar stash com conflito + alinhar i ([0d09af0](https://github.com/nipscernlab/aurora/commit/0d09af0008f3a876ec7fbc9e846203d9bb25f9ad))
* **git:** diff nunca trava (gate por nº de linhas + cap rígido) + libera memória ao fechar + UI do code ([bbd519a](https://github.com/nipscernlab/aurora/commit/bbd519a9d46808c5bef3a501b33c243b79001342))
* **git:** foco da Aurora apos autorizar OAuth + code box/painel "i" alinhados ([d4f24f8](https://github.com/nipscernlab/aurora/commit/d4f24f8602fd2fe1138c2071d7e1b040f15b465f))
* **git:** foto de perfil de volta, toggle privado/publico, erro de token claro ([b1070de](https://github.com/nipscernlab/aurora/commit/b1070de468b9b81e73d7c331a4883b363c98ec5c))
* **git:** menu de branches (body-portal), painel rolavel, pull&push e mais ([8bac558](https://github.com/nipscernlab/aurora/commit/8bac55896a957e2f6ed619b6c15355e8c4bd5680))
* **git:** mostrar o codigo do device flow (listener no objeto certo) + cancelar/tentar de novo ([f3e0df9](https://github.com/nipscernlab/aurora/commit/f3e0df9b047580594c255c238b57e6a777b7ac56))
* **git:** pull --autostash, status nao redimensiona o modal, badge menor + auto-update, tooltips ([0866888](https://github.com/nipscernlab/aurora/commit/086688812d255fa64a1fb23a6e9e005ee0a5bbc2))
* **i18n:** os dois botoes do trilho de borda apontavam para chaves que nao existiam ([3a97f62](https://github.com/nipscernlab/aurora/commit/3a97f626d173968426ac443e889be6edfb77156e))
* **jumplist:** para de tentar a categoria "Recent Projects" quando o Windows recusa ([e73b032](https://github.com/nipscernlab/aurora/commit/e73b032f64524ae6bb2500ceebd19b2ca98da61e))
* **layout:** a largura permitida vale nos tres caminhos, e nao so no arrasto ([d30f734](https://github.com/nipscernlab/aurora/commit/d30f734a51284b55f2ae0900be82d9053acdfc6f))
* **layout:** o divisor do canto tinha a propria copia da regra, com o bug antigo ([9368d79](https://github.com/nipscernlab/aurora/commit/9368d79f9fc6f8247f6d979365f50703815694ea))
* **log:** para de registrar como erro o que e condicao esperada ([58f367d](https://github.com/nipscernlab/aurora/commit/58f367d30e7aa932c871fce5482dda6b23700fdd))
* **notification:** reposicionar o stack de toasts (estavam full-width no rodape) ([7f2a57b](https://github.com/nipscernlab/aurora/commit/7f2a57b2af61349892bac3febff49c83e7431936))
* padroniza acrônimo SAPHO com hífen (Scalable-Architecture Processor for Hardware Optimization) ([0aec485](https://github.com/nipscernlab/aurora/commit/0aec4857bbeaf8e770852e8ccfb663961aee5a86))
* **preview:** estilos ausentes do preview md/html (lupa, respiro, iframe) ([4affdf7](https://github.com/nipscernlab/aurora/commit/4affdf710e772d59ea0ec8120c5c5056ddd6801b))
* **preview:** HTML renderizado abria branco (CSP herdada pelo blob:) ([ec839b3](https://github.com/nipscernlab/aurora/commit/ec839b35e09df2328901f65b16202aebfce74c38))
* **prism:** "Simular" travava em designs grandes (sem timeout/guard de tamanho) ([f64b515](https://github.com/nipscernlab/aurora/commit/f64b51581e2067bfe3fdea5e9faa646ef8699ce8))
* **prism:** carrega jquery-ui no jQuery global antes do digitaljs ("e.widget") ([52696d9](https://github.com/nipscernlab/aurora/commit/52696d9cefb1677d11622c0034e3e3ee4f298e9d))
* **prism:** dígito 0/1 legível e alinhado à caixinha (era branco/deslocado) ([32d7ac8](https://github.com/nipscernlab/aurora/commit/32d7ac89f3ef14907a22a152f36995aa510d7c3d))
* **prism:** PRISM não carregava — digitaljs (jquery-ui) quebrava no module-load ([e3905f8](https://github.com/nipscernlab/aurora/commit/e3905f87f18bcb38ccb980d5c5af470fb24c1d07))
* **project:** file tree clicavel apos rename (remove setProject redundante) ([a366ac3](https://github.com/nipscernlab/aurora/commit/a366ac31c497285e8cf934a19a8622c50b6ae541))
* **project:** project:getInfo tolerates a folder path (was crashing EISDIR) ([7f49d78](https://github.com/nipscernlab/aurora/commit/7f49d7872ca4d28e6b3db2b94ad6a4dca87b3266))
* **resize:** a suspensao da transicao no arrasto nao existia ([54430f0](https://github.com/nipscernlab/aurora/commit/54430f082709b73aba609a34a2bd4ab86ec4f76b))
* **resize:** colapso ao forcar e teto que respeita os vizinhos ([b705c41](https://github.com/nipscernlab/aurora/commit/b705c41476bf4992a69f62874fbdffd149befa58))
* **resize:** place corner handles via ResizeObserver so they work on first hover ([4566fe5](https://github.com/nipscernlab/aurora/commit/4566fe52550d1dfa745da6dfa5f4d5a578ae279a))
* **shell:** command palette — kill the click-wall when closed; panel like the modals ([5043ec2](https://github.com/nipscernlab/aurora/commit/5043ec2ac647b38df2235a1f3be129e672f44624))
* **slang:** atalho dedicado Ctrl+Alt+S pro toggle (Ctrl+Shift+P é do command palette) ([e1902fc](https://github.com/nipscernlab/aurora/commit/e1902fc58c8eed47680be1c05a45f8322f467539))
* **surfer:** emite os 3 campos obrigatorios do WaveData no .surf.ron ([ca78ab6](https://github.com/nipscernlab/aurora/commit/ca78ab6e929192060d43e30d105aca016571562d))
* **tabs:** Ctrl+W fecha UMA aba (remove o handler de atalho duplicado) ([54ee29b](https://github.com/nipscernlab/aurora/commit/54ee29b3f3bb919c4331b6d151b0ae4d8ba8bdc4))
* **tabs:** Ctrl+W no longer closes every tab (+ no null-layout crash) ([d05bebc](https://github.com/nipscernlab/aurora/commit/d05bebcf0842b878e2256b304626e3afcab8cce8))
* **temp:** tambem limpa components/Temp no startup (rede contra crash) ([6f78fe7](https://github.com/nipscernlab/aurora/commit/6f78fe7a6e2bded7f78bef7ed2290c88eec9a05f))
* **terminal:** a lista de abas se instala sozinha, sem depender do onload ([5499fab](https://github.com/nipscernlab/aurora/commit/5499fab5056c51682d91caa62dff8922e01f0c46))
* **terminal:** as abas encolhem em vez de serem cortadas na borda do painel ([917eb5f](https://github.com/nipscernlab/aurora/commit/917eb5fc2023cfc7131e987f46e5d25bb7840dac))
* **terminal:** auto-scroll robusto + barra de progresso interpolada ([47f6784](https://github.com/nipscernlab/aurora/commit/47f67845e5db903f16c5751b9ff6d50b11896e95))
* **terminal:** Ctrl+C/V duplicado no TCMD — attachCustomKeyEventHandler ([711dfd4](https://github.com/nipscernlab/aurora/commit/711dfd4a953dee9374b28e662135e2a4c55f9764))
* **terminal:** entrar num terminal sempre rola pro fim ([5ec3a42](https://github.com/nipscernlab/aurora/commit/5ec3a428bb4f1595cf1d2268b6ca08921ad4acb8))
* **terminal:** follow com teto de velocidade + gruda no fim ao trocar de aba ([fb2a8c5](https://github.com/nipscernlab/aurora/commit/fb2a8c52c23e4fa4dea81594937c0ff3e54a8fa7))
* **terminal:** o vao acima do terminal era o CSS discordando do JS ([442eff6](https://github.com/nipscernlab/aurora/commit/442eff6617cbd6b80f340a08d07aec2b642bc4f0))
* **terminal:** scrollbar visivel e agarravel + follow suave; teardown re-armavel ([f1d6f69](https://github.com/nipscernlab/aurora/commit/f1d6f69b8d9ca6979387b8a7dbc9e2aa35d88081))
* **tree:** atualiza o aviso de arquivos faltantes ao re-importar (refreshTree sempre) ([85959e7](https://github.com/nipscernlab/aurora/commit/85959e7894034f70892a970741b356cd1decb285))
* **tree:** highlight de arquivo aberto distinto do top-level + muted ao perder foco (estilo VSCode) ([9826561](https://github.com/nipscernlab/aurora/commit/9826561b34631c2f678409df0a97f733fd405000))
* **ui:** anel de foco deixa de riscar a borda do terminal e do chat ([442eff6](https://github.com/nipscernlab/aurora/commit/442eff6617cbd6b80f340a08d07aec2b642bc4f0))
* **ui:** command palette no longer blocks the IDE after closing ([99ec95a](https://github.com/nipscernlab/aurora/commit/99ec95a25832c05b9fd087c7b3d3d2ea9443b56c))
* **ui:** command palette on Ctrl+Shift+K (Ctrl+K is reserved for the AI panel) ([d82c034](https://github.com/nipscernlab/aurora/commit/d82c034ca98fa412e4b2cb22e24c8815cc24425b))
* **ui:** error boundary ignora cancelamento benigno do Monaco (rename nao alarma) ([e4aea07](https://github.com/nipscernlab/aurora/commit/e4aea072cad23ab45c8bf27a9a98dc435f63faef))
* **viewer:** pan the image by transform, not scroll, so zoomed edges are reachable ([2348cf2](https://github.com/nipscernlab/aurora/commit/2348cf2fe82df86d42d75ff8ad45c7e7d4344724))
* **wave:** a janela de Markers do Surfer abria vazia porque o marcador nunca era emitido inteiro ([e52995a](https://github.com/nipscernlab/aurora/commit/e52995a57b534fb3924d84ef0da58f770c13f3cc))
* **wave:** clk/rst no Surfer 0.5-&gt;0.8 de altura (0.5 encavalava o rotulo) ([41f5d9b](https://github.com/nipscernlab/aurora/commit/41f5d9b181917e34d72f465b1afeb64acba6e754))
* **wave:** signal rows use a sine-wave icon, not the ECG-style pulse ([912325e](https://github.com/nipscernlab/aurora/commit/912325e12b4b4e467b9a447ebe60915c20b0d5fb))
* **wave:** Surfer abre UMA janela por simulacao + label correto; auto-reload nao funciona no Windows ([a67002e](https://github.com/nipscernlab/aurora/commit/a67002ead9f345656b3189661502b62ccd8032bd))
* **welcome:** aurora — fuller spectrum, dimmer, a touch sparser (final polish) ([58903d1](https://github.com/nipscernlab/aurora/commit/58903d1c3b0bafd00fe7a8b1ad114936296112a2))
* **welcome:** aurora — nudge the morph speed up a touch (0.16 -&gt; 0.21) ([7fd9e7a](https://github.com/nipscernlab/aurora/commit/7fd9e7a38177b58c469dad16e8afb48491e296f9))
* **welcome:** aurora filetes — ragged varied heights + denser, fill the bottom edge ([963d32c](https://github.com/nipscernlab/aurora/commit/963d32ceb11c31c65e10c8179ce49cd8d4a5e95b))
* **welcome:** aurora movement — kill the linear pan, slow the morph way down ([837cc3a](https://github.com/nipscernlab/aurora/commit/837cc3add129cce7652ea6dbe0d3b3e91bc29522))
* **welcome:** aurora resolution-independent (no resize squish), reaches the bottom, fills holes ([9b567bf](https://github.com/nipscernlab/aurora/commit/9b567bfbc38bdba9c9e1117a5e0a17e1063647ee))
* **welcome:** aurora was incoherent — drop the competing layers, keep one coherent skyline ([23ec10d](https://github.com/nipscernlab/aurora/commit/23ec10d1daf67f124cd3c9e388c9a88b0da7aa1b))
* **welcome:** aurora was too masked — brighten the curtains + relax the top fade ([ec71bf4](https://github.com/nipscernlab/aurora/commit/ec71bf4e382275cff0efb0207d803d8dd768d383))
* **welcome:** drop the aurora to a thin bottom band ("filete") ([1242d39](https://github.com/nipscernlab/aurora/commit/1242d39c386247c89745c3ff93353811912370e1))
* **welcome:** redo the aurora as a faithful nimitz "Auroras" port (the from-scratch one read as fog) ([7fb46a4](https://github.com/nipscernlab/aurora/commit/7fb46a4b1f85c38068835ec00ff4fb0d27d70a0b))
* **welcome:** render the processor-hover popover at body level (AI-panel position bug) ([3953117](https://github.com/nipscernlab/aurora/commit/3953117b4cc8baa24bc69f3c573d7e0e3f832f31))
* **welcome:** show the processor-hover popover to the LEFT of the row ([a920fe5](https://github.com/nipscernlab/aurora/commit/a920fe5f1d6cfed172832583ac835630398cba64))


### Performance

* **ai:** higiene de memória — strip base64 dataUrl após captura (§D item) ([64b3ae7](https://github.com/nipscernlab/aurora/commit/64b3ae7927aead967d08ba61e6e820afd4bae756))
* **aurora:** limita fps e resolucao do fundo aurora (trava na welcome) ([380d1f6](https://github.com/nipscernlab/aurora/commit/380d1f6b5104f10ec981558812d3b115aac094a6))
* **aurora:** qualidade cheia ou nada - gate remove o efeito em GPU fraca ([47ab73d](https://github.com/nipscernlab/aurora/commit/47ab73d54d541168d56307bd8438d3885adaa579))
* **aurora:** usa GPU dedicada (high-performance) no fundo aurora ([8313b62](https://github.com/nipscernlab/aurora/commit/8313b620113bbf9546d7eba0821ed046edbd2f26))
* **css:** drop wasted backdrop-blur on tooltip + context menu (P8b) ([e71eca3](https://github.com/nipscernlab/aurora/commit/e71eca3cbe99faa01c31de90308696a01d3edeff))
* **editor:** decorate only the visible range; drop per-keystroke find query (P11) ([17ff32e](https://github.com/nipscernlab/aurora/commit/17ff32e179baf584403d0f1e9a5fc4a63f8b4950))
* **editor:** one Monaco editor for the main pane, switch files via setModel (P1) ([a5ae761](https://github.com/nipscernlab/aurora/commit/a5ae761aef25b11e7b721e2be261dd1ea8c9caba))
* **gpu:** forca a GPU dedicada no app inteiro (force_high_performance_gpu) ([497f035](https://github.com/nipscernlab/aurora/commit/497f035f383c265dc9781b9d42721919b64dbfb3))
* **init:** make Monaco + TabManager init idempotent; dedupe refresh (P5) ([a4ff60c](https://github.com/nipscernlab/aurora/commit/a4ff60c5908ea507b29f906e6b6aef54bc478f27))
* **main:** one idle-aware watcher health check, unref'd (P16) ([af66c1d](https://github.com/nipscernlab/aurora/commit/af66c1d17c4838e22717c27b10593de27208a2b6))
* **paineis:** o arranque animava a largura salva, e ninguem tinha pedido animacao ([25a43f3](https://github.com/nipscernlab/aurora/commit/25a43f3ad4f517842d859db0ab5298fb3a65bf6b))
* **shutdown:** stop the expensive process sweeps on every clean close ([64d6536](https://github.com/nipscernlab/aurora/commit/64d6536712f77a63a7ed07330ee8a8e6736e6fe3))
* **tabs:** poll open files for external changes only while focused (P15) ([7595c7b](https://github.com/nipscernlab/aurora/commit/7595c7b4d31ecf55af500378131be176638a7182))
* **terminal:** aurora-terminal passo 2 — cap por card + content-visibility ([5aa64cf](https://github.com/nipscernlab/aurora/commit/5aa64cf935dcb12ab60ab38305cc80956e058b4c))
* **terminal:** contain:layout on the streaming log body (P7) ([b7a3b03](https://github.com/nipscernlab/aurora/commit/b7a3b0329227ab487d927f868c92194960e6b55c))
* **terminal:** throttle recount + filter off the per-frame path (P10) ([c64c3c4](https://github.com/nipscernlab/aurora/commit/c64c3c445de55a7eb6def886555d22211f7556bd))
* **tree:** aurora-tree passo 2 — endurecimento (sem virtual scroll) ([5f7255d](https://github.com/nipscernlab/aurora/commit/5f7255ddc60482eced8105a4f7646d57a894de91))
* **tree:** batch standard-tree DOM into a fragment — no expand freeze (P9) ([af375da](https://github.com/nipscernlab/aurora/commit/af375da3c71a6c4629862145060c7f7934863db6))
* **tree:** cache verilog classification by mtime (P3) ([32aee2a](https://github.com/nipscernlab/aurora/commit/32aee2a6d069be3307a3a7f713a887f483330206))
* **tree:** render coalescido sem perder mudanca, e estudo medido ([987b2f9](https://github.com/nipscernlab/aurora/commit/987b2f93909072de97257e08080f55522eab1cd3))


### Refactor

* **a2:** extrai ai_metadata do ai_assistant_manager (AI-3) + testes ([df357d0](https://github.com/nipscernlab/aurora/commit/df357d0e1bf8a815ad2d00e28ce48167cd40d5b4))
* **a2:** extrai chat_render do ai_assistant_manager (AI-2, absorve AI-4) + testes ([54722b2](https://github.com/nipscernlab/aurora/commit/54722b213abcd53ecc68a177cd4496b5da13feba))
* **a2:** extrai file-type/icone do tab_manager (TM-2) + testes ([c9c08c8](https://github.com/nipscernlab/aurora/commit/c9c08c8c69e7df96f0b7177425e93cddb2a5089b))
* **a2:** extrai hierarchy_parser do compilation_module ([#1](https://github.com/nipscernlab/aurora/issues/1)/5) + testes ([eb14e3f](https://github.com/nipscernlab/aurora/commit/eb14e3fc8a2f304347c19e2b7c3f2ea25751ea01))
* **a2:** extrai hierarchy_view do compilation_module ([#2](https://github.com/nipscernlab/aurora/issues/2)/5) ([4eecdf7](https://github.com/nipscernlab/aurora/commit/4eecdf7dcd0612b4309895be4ecb88cb0263bd10))
* **a2:** extrai history (lista + serializacao) do ai_assistant (AI-10) + testes ([b8345e1](https://github.com/nipscernlab/aurora/commit/b8345e19075478af2b4492e067aad3e5aa10731f))
* **a2:** extrai logica do permission-gate do ai_assistant (AI-8) + testes ([c04f843](https://github.com/nipscernlab/aurora/commit/c04f843bcf7994f9d7c83904a86f192c4923a7ea))
* **a2:** extrai markup de anexos do ai_assistant (AI-6) + testes ([55d8051](https://github.com/nipscernlab/aurora/commit/55d8051df96e88726f4d54df85a4fa7a850aa150))
* **a2:** extrai matematica de scroll do ai_assistant (AI-5) + testes ([cc4f347](https://github.com/nipscernlab/aurora/commit/cc4f347abb83b694cbf912756c36f1bb226d4404))
* **a2:** extrai processor_compiler do compilation_module ([#5](https://github.com/nipscernlab/aurora/issues/5)/5) + testes ([3c2f459](https://github.com/nipscernlab/aurora/commit/3c2f459677c9b102c4fb05fbdba7ab03ab0ce4e6))
* **a2:** extrai provider/model view do ai_assistant (AI-9) + testes ([1eb1fed](https://github.com/nipscernlab/aurora/commit/1eb1fed119b1d43bec4614dc3f09a10d5d207c9f))
* **a2:** extrai save-name helpers do tab_manager (TM-3) + testes ([6bd6528](https://github.com/nipscernlab/aurora/commit/6bd652839b4c8ef631b04ad80f1d4ca036883eaa))
* **a2:** extrai shaping do turn do ai_assistant (AI-11) + testes ([3fad47a](https://github.com/nipscernlab/aurora/commit/3fad47a670567a9662fc8d7c49c41dbbb7092292))
* **a2:** extrai strip de tool-call inline do ai_assistant (AI-7) + testes ([bd1e05d](https://github.com/nipscernlab/aurora/commit/bd1e05db68d3de2398659bc5e92cb801c8daa88d))
* **a2:** extrai system_prompt do ai_assistant_manager (AI-1) + smoke test ([b654b4d](https://github.com/nipscernlab/aurora/commit/b654b4d296242eea5ba447b2c9d189ecdee1711a))
* **a2:** extrai tab_utils do tab_manager (TM-1) + testes ([0b2eb53](https://github.com/nipscernlab/aurora/commit/0b2eb530e76e8bf0655537a522bc8df3622ae62b))
* **a2:** extrai untitled metadata puro do tab_manager (TM-4) + testes ([12d7a74](https://github.com/nipscernlab/aurora/commit/12d7a747d0a1a3d4db8fa3c78ff76de4d34e95b3))
* **a2:** extrai wave_signal_validator do compilation_module ([#4](https://github.com/nipscernlab/aurora/issues/4)/5) + testes ([2a57e47](https://github.com/nipscernlab/aurora/commit/2a57e4750198f7100b5873cd5a70d9185e0736e3))
* **a2:** extrai wave_toolchain do compilation_module ([#3](https://github.com/nipscernlab/aurora/issues/3)/5) + testes ([e03c07e](https://github.com/nipscernlab/aurora/commit/e03c07ecfe9664f53f772437e3ca94db8e416ecc))
* **a3:** electron_api vira handle LIVE (Proxy) + .d.ts ([5502105](https://github.com/nipscernlab/aurora/commit/5502105440ff86470a97409ae84ca41c613d9025))
* **a3:** migra window.electronAPI -&gt; import em 22 modulos .js ([fb3728b](https://github.com/nipscernlab/aurora/commit/fb3728b4133f590db90d6761d0a61f2ebd55173a))
* **a3:** migra window.electronAPI -&gt; import nos 4 modulos .ts ([44610af](https://github.com/nipscernlab/aurora/commit/44610aff4182f19b685853788659540458c57258))
* **a3:** migrar globais electronAPI -&gt; import (parcial: modulo + 15 arquivos) ([6bc67d4](https://github.com/nipscernlab/aurora/commit/6bc67d4a32777e1e2a2fcdbb3676be91b49bea91))
* **ai:** refresh the SAPHO prompt + rules to YANC v5.2 (facts + dedup) ([1e5a8c4](https://github.com/nipscernlab/aurora/commit/1e5a8c45d6a27d0b19f96b77d53185054235f45a))
* **api:** extrai o nucleo da AuroraAPI para um modulo sem imports ([647107f](https://github.com/nipscernlab/aurora/commit/647107f7739ae14fcc32835848273cf4f3fab11b))
* **B5:** testes importam .ts direto; .js gerados saem do git ([29ebbab](https://github.com/nipscernlab/aurora/commit/29ebbaba840d512be018947b3626f0f74447636f))
* **cocotb:** test_dir da simulacao segue a regra uniforme (pasta do .spf) ([6be8673](https://github.com/nipscernlab/aurora/commit/6be86735c7a35f2cfbbe652f1d222789fc389952))
* **css:** base compartilhada dos botoes, sem tocar em marcacao ([7bf99ff](https://github.com/nipscernlab/aurora/commit/7bf99ff75b88aa790f0da0d24c2273641ae0d4ad))
* **css:** prune dead CSS from the Lit migrations (~685 lines) ([a41985a](https://github.com/nipscernlab/aurora/commit/a41985a5a4828f681693215b8ce61cc873697be5))
* **css:** tokeniza os 46 literais que realmente eram espacamento ([fa103ce](https://github.com/nipscernlab/aurora/commit/fa103ce42a30b6cf68d6954db706ab1f15f7b3a9))
* **editor:** track dirty on the model, not the editor (P1 ckpt 1) ([9adf8cb](https://github.com/nipscernlab/aurora/commit/9adf8cbe3ed38c9bd6f03fa8a916cd2521ee5f99))
* **g9:** spawnTracked como unico ponto de spawn + G8 politica documentada ([14b7d08](https://github.com/nipscernlab/aurora/commit/14b7d08f94ae1e5df502db31345c8d60543031c2))
* **git:** Clone e Projetos mutuamente exclusivos (melhor distribuicao) ([19d17e4](https://github.com/nipscernlab/aurora/commit/19d17e48cc7da971e0970809b9acab8eafd989d3))
* **main:** Wave D — A4 fonte unica de projeto, de-flake e2e, bound de chat ([a9f440b](https://github.com/nipscernlab/aurora/commit/a9f440bf6ca505a6669a7b82a45f6bd28127c89a))
* **modals:** one modal system — relocate the inline opener into modal_system.js ([75d84a8](https://github.com/nipscernlab/aurora/commit/75d84a870ddd562d4bcec859158248aa37d1a58f))
* **terminal:** remove a lista de excedente, que a coluna tornou desnecessaria ([4010f14](https://github.com/nipscernlab/aurora/commit/4010f1414ab2fbcf6feb68a6376baa660e874530))
* **theme:** normalize z-index onto the token scale ([7f9c4aa](https://github.com/nipscernlab/aurora/commit/7f9c4aa899072f929c3a7fd701b6af4d397f5102))
* **theme:** one brand palette; splash/update go offline + on-palette ([9f7cbfd](https://github.com/nipscernlab/aurora/commit/9f7cbfde2dcf6562149a7993114d781a473d71e8))
* **theme:** prune ~40 legacy token aliases (one vocabulary) ([ea319ee](https://github.com/nipscernlab/aurora/commit/ea319eeaad24086a07b9edd1f4f022ee7a3f49cf))
* **theme:** tokenize the chat code-syntax palette ([9432b75](https://github.com/nipscernlab/aurora/commit/9432b75d1bbe13bab859c7aac38dc9418b79f5ba))
* **tokens:** remove --accent-veil, alias identico e sem uso ([a67d435](https://github.com/nipscernlab/aurora/commit/a67d43597015673d5d508e1cfc1721564c47ece9))
* **wave:** achatar a hierarquia volta para o lado de quem a constroi ([485d658](https://github.com/nipscernlab/aurora/commit/485d658976453c0b2fc3de1450205ffffc2b5fb3))
* **wave:** cwd da simulacao e SEMPRE a pasta do projeto (.spf) ([adb8cbf](https://github.com/nipscernlab/aurora/commit/adb8cbfe475b816205b40a3266afb11b7d157b0f))


### Documentation

* §13.C — track the benign Vite non-module warning + the accumulated dead-CSS prune ([e4f9463](https://github.com/nipscernlab/aurora/commit/e4f9463871ae39e8a72e3e2da4c5caa266d9f50f))
* §13.K — note temp-file leak fixed + refinement options (--add-dir / MCP image content) ([fd2c708](https://github.com/nipscernlab/aurora/commit/fd2c708eff399af91f10c7640207ad780c23bd49))
* §14.31 (saga do O9 ao vivo + polish do "Simular") + backlog O9 validado ([e674e3b](https://github.com/nipscernlab/aurora/commit/e674e3b366f3ef65df98baf6ecf96fe17d3a04fc))
* §18 no ESTUDO — estudo completo do sistema de IA (arquitetura real ([538cb47](https://github.com/nipscernlab/aurora/commit/538cb470e176e71f127492dca074dedb0066a797))
* **a2:** §14.43 RESTANTE — handoff Wave 2/3 (classe ai + estado estatico tab) ([1ca1562](https://github.com/nipscernlab/aurora/commit/1ca1562e7543cf49594410f031c0e1a96e371390))
* **a2:** checkpoint Wave 1 (ai_assistant helpers + tab_utils) no BACKLOG ([c071ffa](https://github.com/nipscernlab/aurora/commit/c071ffa2c44e19870335d1c1411077f9dbe06fc8))
* **a2:** fecha tab_manager Wave 2 (save_flow fica na classe por decisao) ([6203ff9](https://github.com/nipscernlab/aurora/commit/6203ff947d2b4ce3483a334aa3e8ddb1888cbed6))
* **a2:** handoff do A2 (compilation_module 2/5) + plano [#3](https://github.com/nipscernlab/aurora/issues/3)-[#5](https://github.com/nipscernlab/aurora/issues/5) pro proximo chat ([3df7c42](https://github.com/nipscernlab/aurora/commit/3df7c4224d513ff428281726ae018eb1270fa8ac))
* **a3:** marca A3 CONCLUIDO 100% (§14.39 + BACKLOG) ([c4a2b68](https://github.com/nipscernlab/aurora/commit/c4a2b68352e35a019b6a9e7fc966cfab98e9503b))
* add section 13 — official remaining-work backlog (the checklist we follow) ([16402bb](https://github.com/nipscernlab/aurora/commit/16402bbaa8a7ae63892859cc4596c2099c7a5efd))
* **ai:** referencia das ferramentas passa a ser gerada do codigo ([70e2e61](https://github.com/nipscernlab/aurora/commit/70e2e61869129dc74060600a48088b3bed55a6a9))
* **architecture:** reescrito em prosa, contratos conferidos no codigo ([62bed4a](https://github.com/nipscernlab/aurora/commit/62bed4af61a13854499f96cb06781115c41c41ca))
* arquiva o estudo do Surfer e corrige a dica que mentia na interface ([297c119](https://github.com/nipscernlab/aurora/commit/297c119ef36de37b43ecedbfec6460b42b346e92))
* **b2:** code-signing runbook (SignPath OSS free) + latest.yml re-hash script ([aaffaa5](https://github.com/nipscernlab/aurora/commit/aaffaa58ec91d054fe901f0d94e0b7833741208d))
* backlog §13.D — memory hygiene (bound retained memory in key surfaces) ([0a555c0](https://github.com/nipscernlab/aurora/commit/0a555c0c638e184246ffa3f64953663483c97450))
* backlog §13.K — allow images + files in the AI chats (multimodal attachments) ([76ace10](https://github.com/nipscernlab/aurora/commit/76ace104ba3717b025b4b9b83279acd2ab65478e))
* backlog §13.K — review/condense the AI prompt injection to save tokens ([2981c2a](https://github.com/nipscernlab/aurora/commit/2981c2a74ffd623831fdd0fbb0ef000532a50744))
* **backlog:** add .spf syntax-highlight + AI-chat follow-up-queue items (§13.K) ([2e69b5a](https://github.com/nipscernlab/aurora/commit/2e69b5a8bd54cc12b566da713f59d4a5a1e2f542))
* **backlog:** atualizacao 17/06 — sessao + main=feature (A2 reabre, B10/G1/B4 feitos) ([4cc8754](https://github.com/nipscernlab/aurora/commit/4cc87546d0e555811961427b6d1d813ac6d9cfa0))
* **backlog:** itens 25/32/33/35 concluidos + disposicao final dos deferidos ([4c6dcf2](https://github.com/nipscernlab/aurora/commit/4c6dcf2c4ee154bc5c3fa4bf2b5021f2aed9e24a))
* **backlog:** marcar Waves A-E concluidas + deferrals com justificativa ([71cba68](https://github.com/nipscernlab/aurora/commit/71cba6803680d80624e3b65b1c52218f626ac417))
* consolida todo o planejamento num TODO.md unico e apaga o resto ([02e4d14](https://github.com/nipscernlab/aurora/commit/02e4d1455ccb67256bef8126422d57dc5411a270))
* consolidate §12 with the session's IA/security/fixes work (done vs left) ([1fbebe3](https://github.com/nipscernlab/aurora/commit/1fbebe33e277dcdd6decae44794e0c2d1110bee8))
* consolidate session "parte 3" + the DESIGN audit (done vs left) ([721c1a8](https://github.com/nipscernlab/aurora/commit/721c1a889f50557ae63564b5c838e79a5fdb2837))
* consolidate the full session into §12 (live checklist) — Lit shell, aurora, modals, quick-wins ([ee6809f](https://github.com/nipscernlab/aurora/commit/ee6809f26c95b450d0f470033079ddc6c434247d))
* corrige a leitura do DESIGN e abre o item 2 em decisoes concretas ([638e67a](https://github.com/nipscernlab/aurora/commit/638e67a42d0b5aa82b39cdb1fc665242569708cb))
* corrige a secao de ondas; eram duas escolhas, nao uma ([5728288](https://github.com/nipscernlab/aurora/commit/5728288c8c48f326726c9af3a28e95b8a4cb788d))
* corrige o SECURITY e o THIRD_PARTY_NOTICES contra o codigo ([0bef4f7](https://github.com/nipscernlab/aurora/commit/0bef4f799dd898743a5ba089f1d01aad7a55a1c0))
* **cpp:** estudo de processadores SAPHO em C++ no pipeline atual ([f3a6b8d](https://github.com/nipscernlab/aurora/commit/f3a6b8dee550979769dc76aa39f85f60e36eafb1))
* **design:** reenquadrado como proposta, depois de conferido contra o CSS ([cf57bec](https://github.com/nipscernlab/aurora/commit/cf57bec174ec8d0c8fa15c0c3c4dcfb554a57434))
* **e2e:** "PRISM open-at-line" NAO e bug (feature verificada) — flake so do CI headless ([4a87449](https://github.com/nipscernlab/aurora/commit/4a87449425bc39c740af50f310f8b52c986249c6))
* encolhe o estudo guarda-chuva de 3420 para 363 linhas ([700fde6](https://github.com/nipscernlab/aurora/commit/700fde6c4c9b24f21a8113d6ee24f41fb0634084))
* estado do Codecov (bloqueado em permissao de org) + CI vermelho no E2E (§14.19) ([2a2f390](https://github.com/nipscernlab/aurora/commit/2a2f390099b35a4c7ac5c9a557a644935a4b59be))
* ESTUDO §18.5 itens 4-5 → FEITO + estado do roadmap + §14.52; ([c8cd3fc](https://github.com/nipscernlab/aurora/commit/c8cd3fcfacc100c7e0e344195dd0469a1beec313))
* estudo do codigo, lido do codigo e nao da documentacao ([33678ed](https://github.com/nipscernlab/aurora/commit/33678edb704467cdcf3a6024de60199fde8e8480))
* **estudo:** §14 — Source Control embutido + polish da IDE (sessao 16-17/06) ([7856b9a](https://github.com/nipscernlab/aurora/commit/7856b9a5757edf25deb6646b8332760e5e23b099))
* **estudo:** §14.1.1 — stage otimista, selecao por shift, changes ao vivo, polish ([b8a3634](https://github.com/nipscernlab/aurora/commit/b8a36340d50a6fa382edba51fda4d89c52aa6c82))
* **estudo:** §14.17 — fechamento da sessao (feito/adiado/bloqueado) + estado do merge para main ([3363217](https://github.com/nipscernlab/aurora/commit/3363217bc5aaefff2759380d594118e96778e5f5))
* **estudo:** registrar trabalho da sessao 15/06 (§4.4, §12, §13) ([696fe4f](https://github.com/nipscernlab/aurora/commit/696fe4f76ea10feb42b7708b5720a4bc1e42d795))
* **estudo:** sessao 16/07 — preview de HTML branco (CSP herdada pelo blob:) ([77b6f93](https://github.com/nipscernlab/aurora/commit/77b6f936250139d8a28cc8c13469728e3d15d1bf))
* **estudo:** troca a nota generica pela conferencia real dos numeros ([3dc781f](https://github.com/nipscernlab/aurora/commit/3dc781ff258493860b6ccca8704b8a7dbd3bd1da))
* funde ROADMAP no PENDENCIAS e RELEASE no CONTRIBUTING ([ca58f7c](https://github.com/nipscernlab/aurora/commit/ca58f7c0db9344149341aafbcf6be2cd759f7925))
* fusão dos estudos num doc único — ESTUDO_COMPLETO_AURORA.md ganha ([711dfd4](https://github.com/nipscernlab/aurora/commit/711dfd4a953dee9374b28e662135e2a4c55f9764))
* **licenca:** o anexo dizia que o YANC e nosso e que ja assinamos; nem um nem outro ([80c174f](https://github.com/nipscernlab/aurora/commit/80c174fe60fedb57000eecd273ee3cc9123bec70))
* **licenca:** o repositorio dizia MIT em quatro lugares depois da troca ([63a6bd5](https://github.com/nipscernlab/aurora/commit/63a6bd53b32537949f5a628bfabdcd948a8028e8))
* **licenciamento:** a analise que falta para decidir, e o e-mail pronto para mandar ([10c1c6c](https://github.com/nipscernlab/aurora/commit/10c1c6cd61d185ab9afbaa15eebb0c4ba1570fa5))
* **license:** AURORA e SAPHO passam para a Licenca NIPS-CERN 1.1 ([58529a6](https://github.com/nipscernlab/aurora/commit/58529a621cfc74abf644a817ff5225e02a7e2fb9))
* link README to NIPS-CERN and UFJF institutional context ([bb63b37](https://github.com/nipscernlab/aurora/commit/bb63b37bcb492b63535892319d6e8d25c1804752))
* **manual:** manual do usuario SAPHO completo em LaTeX (livro, 98 pgs) ([92eeb33](https://github.com/nipscernlab/aurora/commit/92eeb334a5df7b9380d0dc238be723c2e0ee7c95))
* **manual:** redesenho completo do manual SAPHO (livro classico, 109 pgs) ([c3c53d6](https://github.com/nipscernlab/aurora/commit/c3c53d687c75466f227ad8bae572a547842595da))
* mark A6 done (exec-command already removed) + flag A8 as risky ([c43b33f](https://github.com/nipscernlab/aurora/commit/c43b33fd6f58d409a233b51ff51211f65cc44f7d))
* **o1:** marca O1 como due-diligence-feita/bloqueado-no-dev no BACKLOG ([911d7c1](https://github.com/nipscernlab/aurora/commit/911d7c1b4b5d3b169709688aa455d04a3c273b0e))
* **o1:** registra due diligence do embed Surfer (WASM/WCP bloqueados no dev) §16 ([e10ee13](https://github.com/nipscernlab/aurora/commit/e10ee137d1db494713df6e989c2849036786805a))
* PENDENCIAS.md — o backlog honesto do que ainda nao foi feito ([64eecc3](https://github.com/nipscernlab/aurora/commit/64eecc3d023409fece84119a18d8a89b346c565f))
* **pendencias:** a fonte Norse vai dentro do instalador, e isso e distribuicao ([9e71473](https://github.com/nipscernlab/aurora/commit/9e71473030524e536d007e2daebe1575e884038a))
* **pendencias:** item 2 registra a interface feita e o que sobrou ([88f87fe](https://github.com/nipscernlab/aurora/commit/88f87fef70e9355133e293c373ef4bc6e27fc6a9))
* **pendencias:** item 7 vira o que da e o que nao da para dividir ([a574454](https://github.com/nipscernlab/aurora/commit/a574454caa4663aecebbd3a5d42760c0806dde57))
* **pendencias:** item 8 vira "AI SDK na geracao 7, sem prova ao vivo" ([e642e3d](https://github.com/nipscernlab/aurora/commit/e642e3d5f4901fa9c066c90702e209774228afbb))
* **pendencias:** o plano, em duas trilhas ([a356766](https://github.com/nipscernlab/aurora/commit/a356766ba9b2e0b8d589cb2ea98130e48e82836a))
* **pendencias:** registra a cacada de bugs e o que ela descartou ([44e4def](https://github.com/nipscernlab/aurora/commit/44e4def7f2b34d56445408369fc0fdd35e434a53))
* **pendencias:** registra o split dos god files como item 7 ([270390c](https://github.com/nipscernlab/aurora/commit/270390cee0364b090e68c7a00348ea5ddd3bc44f))
* **pendencias:** registra os oito pedidos de 08/08/2026 ([3124367](https://github.com/nipscernlab/aurora/commit/312436777db70b825219e93c93d12e448649fc2f))
* **pendencias:** registra que a lista de abas nao dispara na maquina do usuario ([325a7aa](https://github.com/nipscernlab/aurora/commit/325a7aab5eb6aed26007cbe440b818923cdbf792))
* **pendencias:** sai o que foi feito, entra o que ficou pela metade ([8ac10d4](https://github.com/nipscernlab/aurora/commit/8ac10d4c08e811f01bb2c15b1881f4de10f64c4b))
* **plano:** instantaneo da sessao de 10/08 para retomar de outra maquina ([0de4109](https://github.com/nipscernlab/aurora/commit/0de4109d40af10b1b3aa13f7f94521647f2ab57f))
* **prism:** funde STANDARD no README das skins ([b3186c9](https://github.com/nipscernlab/aurora/commit/b3186c92fa02578965dd5938b079cd75da7989e2))
* **python:** documento LaTeX da infra de Python da AURORA ([48bdbf2](https://github.com/nipscernlab/aurora/commit/48bdbf2a568cceafc5508ebb79ada4dacdf6fb2f))
* **readme:** o hero deixa de ser promessa e passa a sair do aplicativo ([30047d5](https://github.com/nipscernlab/aurora/commit/30047d53d4623fad7c44e1d0d3a2e81083f81993))
* **readme:** reescrito a partir do codigo, com os fatos conferidos ([6914bb2](https://github.com/nipscernlab/aurora/commit/6914bb2afb8a3e39681085743bb6d55d99a766eb))
* referência técnica do núcleo SAPHO (compacta ≤20p + estudo extenso) ([947c1b9](https://github.com/nipscernlab/aurora/commit/947c1b9668b3a403a3ddd7a15307cddddb295bba))
* register the Surfer-vs-GTKWave feasibility study (O1) ([514a48d](https://github.com/nipscernlab/aurora/commit/514a48d369afe2af7587232192e0ee307f174e45))
* registra a sessao de preparacao do laboratorio e os invariantes achados ([426c15f](https://github.com/nipscernlab/aurora/commit/426c15f2353c00b026c61c8e0f70c386053407d0))
* remove obsolete interlude + git-history-rewrite plans ([931a9ea](https://github.com/nipscernlab/aurora/commit/931a9ea800f67785f05ad1e1a3d6ef5a17c355eb))
* remove os dois .tex de infraestrutura, apagados pelo autor ([726cb8c](https://github.com/nipscernlab/aurora/commit/726cb8cf00cd523dc75016b5a3bfc25cbb16eb7b))
* remove os emojis dos documentos sem perder o que eles classificavam ([27055ac](https://github.com/nipscernlab/aurora/commit/27055aca48bb18d31ff1b9231d96cd4eda4851ca))
* **signing:** corrige a premissa de EV/SmartScreen e registra os termos da Foundation ([946566c](https://github.com/nipscernlab/aurora/commit/946566ce73e3ea7316a73ca7e935edbae6e2a418))
* **signing:** leitura dos Termos de Servico e as duas decisoes que ela muda ([a30340c](https://github.com/nipscernlab/aurora/commit/a30340cac55e75c5d0443c68ac941d581bddae70))
* snapshot 18/06 do backlog (feito checado + aberto ordenado) + §14.20 (status bar = medio) ([caedb6f](https://github.com/nipscernlab/aurora/commit/caedb6f3e734c8fc4697c641b17020fa09af2ee9))
* **surfer:** §12 — ponto de retomada (estado, v2 próximo, descobertas) ([92f208c](https://github.com/nipscernlab/aurora/commit/92f208cf6be5e6e51a9dd7596759d1c4e2261522))
* **surfer:** §13 — translators, complexo, labels por-proc, dividers, grupos ([d075bde](https://github.com/nipscernlab/aurora/commit/d075bde916cdd67a83913b3765addf24c06d82fe))
* **surfer:** §14 — trio de quick-wins (auto-reload, folding, pre-checks) ([21f3958](https://github.com/nipscernlab/aurora/commit/21f39586f78809e952459ef2682cbca9fdae8c95))
* **surfer:** §15 lote autonomo (toggle, analog, bundle, e2e complexo) + CHANGELOG ([a0070d2](https://github.com/nipscernlab/aurora/commit/a0070d20a13bd9bea38a20aceaf714ac7376f4bd))
* **surfer:** corrigir registro do auto-reload (nao funciona no Windows) + uma-janela + label ([7d20f52](https://github.com/nipscernlab/aurora/commit/7d20f5251a06aa99a9bcca5fb1d9450840e7f1c8))
* **surfer:** documento LaTeX da infra do Surfer/Surfer-Aurora ([18fc24f](https://github.com/nipscernlab/aurora/commit/18fc24f5127667cff921985e12e382270feee97e))
* **surfer:** NIPS-CERN, sem overflow, blocos indivisiveis, sem sumario ([4be729e](https://github.com/nipscernlab/aurora/commit/4be729ece644124359fb69372129b1d611e2d94a))
* **surfer:** registrar batch de robustez (anti-staleness, namespacing, escrita atomica) ([558931a](https://github.com/nipscernlab/aurora/commit/558931a30d09b46a3e51c3d037882667dc15a462))
* **todo:** add user-facing third-party-software disclosure to the backlog (§13 J) ([fbd3d4a](https://github.com/nipscernlab/aurora/commit/fbd3d4addeaf48c9d8c84b4290e405300fe89ed6))
* **todo:** o backlog vira um TODO.md unico na raiz, ordenado pelo deploy ([bba09c6](https://github.com/nipscernlab/aurora/commit/bba09c6bdeb7b4bf516f12eb1b464de21c451941))
* update §12 checklist — perf/visual tracks done, P1 reverted ([d85d1c1](https://github.com/nipscernlab/aurora/commit/d85d1c16d2cb8b0eb7e63b6fd7ece6be27795733))


### Build

* **ai:** auto-sync do manifesto de CLIs com package.json + lock ([cee4922](https://github.com/nipscernlab/aurora/commit/cee4922189e746b83e0198fd998ed50646f18371))
* alinha a versao de Node entre engines, CI e README ([3193c5a](https://github.com/nipscernlab/aurora/commit/3193c5a56c66a0baad228138319d5bd7ef58411e))
* **deps-dev:** bump @commitlint/cli from 19.8.1 to 21.2.1 ([#47](https://github.com/nipscernlab/aurora/issues/47)) ([67d7255](https://github.com/nipscernlab/aurora/commit/67d72553f91c136f43b54eaff5d9b616352d21f0))
* **deps-dev:** bump @commitlint/config-conventional ([#59](https://github.com/nipscernlab/aurora/issues/59)) ([a5e18ed](https://github.com/nipscernlab/aurora/commit/a5e18edcd9b42dd36c536c8787c7648a5ca5ebc0))
* **deps-dev:** bump @eslint/js from 9.39.1 to 10.0.1 ([#5](https://github.com/nipscernlab/aurora/issues/5)) ([9d18f6b](https://github.com/nipscernlab/aurora/commit/9d18f6b27b5cd8f49922db8b519f1d306070cf21))
* **deps-dev:** bump @types/node from 25.9.3 to 26.1.2 ([#48](https://github.com/nipscernlab/aurora/issues/48)) ([69b5e90](https://github.com/nipscernlab/aurora/commit/69b5e90879746f900a91ffd6239e4297df27cbaf))
* **deps-dev:** bump electron from 39.8.10 to 43.3.0 ([#42](https://github.com/nipscernlab/aurora/issues/42)) ([ec89255](https://github.com/nipscernlab/aurora/commit/ec892555ebac69b891f58762baafdfbe58e27266))
* **deps-dev:** bump eslint from 9.39.1 to 10.8.0 ([#46](https://github.com/nipscernlab/aurora/issues/46)) ([d9aa6c2](https://github.com/nipscernlab/aurora/commit/d9aa6c2166ea3589d4e99cb5c66d3735cbdeb302))
* **deps-dev:** bump globals from 16.5.0 to 17.9.0 ([#44](https://github.com/nipscernlab/aurora/issues/44)) ([a84a5bb](https://github.com/nipscernlab/aurora/commit/a84a5bb05321b959576b8c26cdf02679c5ee0412))
* **deps-dev:** bump happy-dom in the dev-dependencies group ([#21](https://github.com/nipscernlab/aurora/issues/21)) ([cc07f29](https://github.com/nipscernlab/aurora/commit/cc07f29b53ba63002a4c66b8ff8c218db9dd4861))
* **deps-dev:** bump lint-staged from 16.4.0 to 17.3.0 ([#57](https://github.com/nipscernlab/aurora/issues/57)) ([84cf4c2](https://github.com/nipscernlab/aurora/commit/84cf4c2c9b0073968101805c0b55f6041c2e7363))
* **deps-dev:** bump the dev-dependencies group across 1 directory with 6 updates ([#18](https://github.com/nipscernlab/aurora/issues/18)) ([01568af](https://github.com/nipscernlab/aurora/commit/01568affa7a3869bf719ac6353ea33ce1312fd9d))
* **deps-dev:** bump the dev-dependencies group with 3 updates ([#30](https://github.com/nipscernlab/aurora/issues/30)) ([a4c3e54](https://github.com/nipscernlab/aurora/commit/a4c3e546c6816d6785eb74c7f77242d34ed4b37e))
* **deps-dev:** bump the dev-dependencies group with 5 updates ([#65](https://github.com/nipscernlab/aurora/issues/65)) ([e8cb476](https://github.com/nipscernlab/aurora/commit/e8cb476e0a28da2eaae220264a0f936022130a01))
* **deps-dev:** bump the dev-dependencies group with 6 updates ([#39](https://github.com/nipscernlab/aurora/issues/39)) ([ff39600](https://github.com/nipscernlab/aurora/commit/ff39600c796b14cb688091c09423d8dc97598757))
* **deps-dev:** bump typescript from 6.0.3 to 7.0.2 ([#61](https://github.com/nipscernlab/aurora/issues/61)) ([f111d2c](https://github.com/nipscernlab/aurora/commit/f111d2cc678b8184342158aada6cce20f925e02b))
* **deps:** agrupa a familia do AI SDK e registra a migracao para a geracao 7 ([350ab5d](https://github.com/nipscernlab/aurora/commit/350ab5dfb8e1a86ad24f455892f83ddc42da7503))
* **deps:** bloqueia a major do jQuery e registra a decisao sobre release ([c253b45](https://github.com/nipscernlab/aurora/commit/c253b45260f97ce1303da920d83d95a0b3c12264))
* **deps:** bump @ai-sdk/anthropic from 3.0.78 to 3.0.85 ([#24](https://github.com/nipscernlab/aurora/issues/24)) ([c4ea22a](https://github.com/nipscernlab/aurora/commit/c4ea22a13ac6409d4a162eaaba14c30707bf4fa6))
* **deps:** bump @ai-sdk/anthropic from 3.0.85 to 3.0.86 ([#31](https://github.com/nipscernlab/aurora/issues/31)) ([7481340](https://github.com/nipscernlab/aurora/commit/748134056614be3017ff6f53980db5797fc0ea3e))
* **deps:** bump @ai-sdk/deepseek from 2.0.35 to 2.0.39 ([#25](https://github.com/nipscernlab/aurora/issues/25)) ([c8c3ab5](https://github.com/nipscernlab/aurora/commit/c8c3ab540a8d6a0a21ce5adb685b9a698f4c96ee))
* **deps:** bump @ai-sdk/google from 3.0.75 to 3.0.83 ([#23](https://github.com/nipscernlab/aurora/issues/23)) ([6b78771](https://github.com/nipscernlab/aurora/commit/6b7877149ba2fc953f9c6583fd5de10b7030cb85))
* **deps:** bump @anthropic-ai/claude-agent-sdk from 0.3.210 to 0.3.222 ([#60](https://github.com/nipscernlab/aurora/issues/60)) ([7e38c32](https://github.com/nipscernlab/aurora/commit/7e38c3212842afcc2e4d066321b562a0344ee8d0))
* **deps:** bump @anthropic-ai/claude-agent-sdk from 0.3.222 to 0.3.226 ([#70](https://github.com/nipscernlab/aurora/issues/70)) ([ec425e6](https://github.com/nipscernlab/aurora/commit/ec425e62c659204f714c683494a70380ab20e1e2))
* **deps:** bump @anthropic-ai/claude-code from 2.1.202 to 2.1.222 ([#49](https://github.com/nipscernlab/aurora/issues/49)) ([ec766d0](https://github.com/nipscernlab/aurora/commit/ec766d0bccf60262d414c056c11447289f5c54a5))
* **deps:** bump @lydell/node-pty from 1.2.0-beta.12 to 1.2.0-beta.14 ([#62](https://github.com/nipscernlab/aurora/issues/62)) ([7a85587](https://github.com/nipscernlab/aurora/commit/7a855876f0fe92cf85ff4d509efad536e3bc4d84))
* **deps:** bump @lydell/node-pty from 1.2.0-beta.14 to 1.2.0-beta.15 ([#72](https://github.com/nipscernlab/aurora/issues/72)) ([85a88ca](https://github.com/nipscernlab/aurora/commit/85a88cafb5204647cf2652ff9ec0d340ad54338e))
* **deps:** bump @openai/codex-sdk from 0.144.3 to 0.146.0 ([#45](https://github.com/nipscernlab/aurora/issues/45)) ([87cfc95](https://github.com/nipscernlab/aurora/commit/87cfc9508f896e9c6dd4863a04e505462c1a8ee1))
* **deps:** bump @openai/codex-sdk from 0.146.0 to 0.147.0 ([#68](https://github.com/nipscernlab/aurora/issues/68)) ([d959e09](https://github.com/nipscernlab/aurora/commit/d959e097565499df169c07247b92182c1ee0ace8))
* **deps:** bump @phosphor-icons/web from 2.1.1 to 2.1.2 ([#22](https://github.com/nipscernlab/aurora/issues/22)) ([d04d26c](https://github.com/nipscernlab/aurora/commit/d04d26ccd407f5253d5f36c7794f15401cced7f4))
* **deps:** bump actions/checkout from 5 to 7 ([#37](https://github.com/nipscernlab/aurora/issues/37)) ([f2c3d68](https://github.com/nipscernlab/aurora/commit/f2c3d683de6963313edba9f08c7a497c823f32b3))
* **deps:** bump actions/setup-node from 5 to 7 ([#38](https://github.com/nipscernlab/aurora/issues/38)) ([692aa64](https://github.com/nipscernlab/aurora/commit/692aa645fddef5eecc87e81ca0429c82a03f41ae))
* **deps:** bump chokidar from 4.0.3 to 5.0.0 ([#14](https://github.com/nipscernlab/aurora/issues/14)) ([a6445c9](https://github.com/nipscernlab/aurora/commit/a6445c9b3da15db99e8cef978bea8e5bd46a1568))
* **deps:** bump codecov/codecov-action from 5 to 7 ([#51](https://github.com/nipscernlab/aurora/issues/51)) ([5897873](https://github.com/nipscernlab/aurora/commit/5897873c9daf4b0af9702a9cebe221de64817109))
* **deps:** bump electron-log from 5.4.3 to 5.4.4 ([#56](https://github.com/nipscernlab/aurora/issues/56)) ([e735182](https://github.com/nipscernlab/aurora/commit/e7351827a41474c8afed2262c22afefec247b22c))
* **deps:** bump electron-updater from 6.6.2 to 6.8.9 ([#26](https://github.com/nipscernlab/aurora/issues/26)) ([99f9369](https://github.com/nipscernlab/aurora/commit/99f9369ac8959b5cda20a5ca92382b946b7bd7c9))
* **deps:** bump fs-extra from 11.3.2 to 11.4.0 ([#15](https://github.com/nipscernlab/aurora/issues/15)) ([bc9d59a](https://github.com/nipscernlab/aurora/commit/bc9d59adc391ca52d3f986365a7e60f31ccfe000))
* **deps:** bump github/codeql-action from 3 to 4 ([#19](https://github.com/nipscernlab/aurora/issues/19)) ([659dd38](https://github.com/nipscernlab/aurora/commit/659dd38944a3db60ec8977f2e65474ad7c5fbc6f))
* **deps:** bump googleapis/release-please-action from 4 to 5 ([#13](https://github.com/nipscernlab/aurora/issues/13)) ([70a76e6](https://github.com/nipscernlab/aurora/commit/70a76e6216783dd05664889bb1c4af21e4cc1b43))
* **deps:** bump katex from 0.17.0 to 0.18.1 ([#58](https://github.com/nipscernlab/aurora/issues/58)) ([d5e29fb](https://github.com/nipscernlab/aurora/commit/d5e29fb6829c346cdfef3caafd713a3164ad63bb))
* **deps:** bump katex from 0.18.1 to 0.18.2 ([#67](https://github.com/nipscernlab/aurora/issues/67)) ([e5f5a46](https://github.com/nipscernlab/aurora/commit/e5f5a46244d7538d8a6c953f387e9df5d85ff3a3))
* **deps:** bump material-icon-theme from 5.36.1 to 5.37.0 ([#40](https://github.com/nipscernlab/aurora/issues/40)) ([85515ed](https://github.com/nipscernlab/aurora/commit/85515ed0fdec710d69c1ec30549e4d7a3b36f3df))
* **deps:** bump the ai-sdk group across 1 directory with 6 updates ([#52](https://github.com/nipscernlab/aurora/issues/52)) ([2d8d90d](https://github.com/nipscernlab/aurora/commit/2d8d90d9fb82aadd339e2a90d255dbb93add7603))
* **deps:** bump the ai-sdk group across 1 directory with 6 updates ([#66](https://github.com/nipscernlab/aurora/issues/66)) ([f5fc3a3](https://github.com/nipscernlab/aurora/commit/f5fc3a3f9b661f0cf7473b070af0a5a6ddcb78ce))
* **deps:** bump web-tree-sitter from 0.26.9 to 0.26.11 ([#53](https://github.com/nipscernlab/aurora/issues/53)) ([a42a72c](https://github.com/nipscernlab/aurora/commit/a42a72c58986f4460600e806a97c923b324d3585))
* **deps:** ignora monaco-editor no Dependabot antes de ligar o auto-merge ([d5359de](https://github.com/nipscernlab/aurora/commit/d5359de7ed17a324648b8344375a94cb200097da))
* **deps:** sobe @openai/codex para 0.146.0 com o manifesto junto ([fd50f8a](https://github.com/nipscernlab/aurora/commit/fd50f8a734b82593674db9294b772412f779a0f3))
* **icons:** remove exclusões mortas do [@fortawesome](https://github.com/fortawesome) (F1) + F2 fonts local verificado ([ea64df9](https://github.com/nipscernlab/aurora/commit/ea64df916c15c59dd33cd0b3318d33d7a0ee5c98))
* **identity:** aplicativo instalado passa a se chamar SAPHO; alinha o appId ([c6dfaef](https://github.com/nipscernlab/aurora/commit/c6dfaefc7d977c4e964e06ed536145b4f4ee7ca0))
* limpa o log do build, consertando o que era real e calando o que e desenho ([9f7f15a](https://github.com/nipscernlab/aurora/commit/9f7f15a12c093253bcdd23f9fe41656a44172156))
* **lsp:** sobe o Verible e o slang-server, que o guarda achou atrasados ([50929f5](https://github.com/nipscernlab/aurora/commit/50929f5a41a604f40e5b222a87fbf1613a6fb8c3))
* **release:** a versao e a data do CITATION saem da mao e passam a ser do release-please ([e4d0886](https://github.com/nipscernlab/aurora/commit/e4d08865b36239f5b4d9857ba393a46bcf7d5a8a))
* **surfer:** bundlar surfer.exe v0.7.0 no instalador (download no bootstrap) ([ab87463](https://github.com/nipscernlab/aurora/commit/ab874637c6b8568a0154e3a2b97849169f159770))
* **surfer:** o fork estava cinco tags a frente do que a AURORA instalava ([3519b27](https://github.com/nipscernlab/aurora/commit/3519b270460cbcecae42a55ae5295275b7ead8c6))
* **vite:** adopt Vite as the renderer bundler (A1, renderer-only, flag-gated) ([de3315f](https://github.com/nipscernlab/aurora/commit/de3315f6aaf277feb94ebcf69f4f84a1979e809a))
* **vite:** flip default to bundled renderer + all windows through Vite (A1 Stage 3+4) ([348f694](https://github.com/nipscernlab/aurora/commit/348f6949ebc5be157ba7c3926588070be3b0b82e))

## [Unreleased]

### Added
- LICENSE (MIT) with a third-party attributions section.
- Refreshed README, CONTRIBUTING, CODE_OF_CONDUCT, SECURITY.
- `.editorconfig`, `.gitattributes`, `.github/` workflows and templates.
- `js/editor/shared_models.js`: reference-counted Monaco model registry
  so split panes of the same file edit, undo, and save in sync.
- `SplitEditorManager.getFocusedFile()` and `TabManager.getEditingFilePath()`
  so Ctrl+S saves whichever pane has focus.
- `aurora-editor-focused` event: cursor in any editor now activates the
  corresponding tab automatically.
- `RELEASE.md`: bootstrap process for end users; toolchain binaries no
  longer live in the source tree.
- Surfer waveform viewer — curated `.surf.ron` layout now decodes the
  Assembly (`valr2`) and source-line (`linetabs`) instruction tracks via
  Surfer mapping translators (built from the YANC `trad_opcode.txt` /
  `trad_cmm.txt`), and decodes complex numbers (`comp_me3_*` /
  `comp_arr_me3_*`) through a `comp2gtkw.exe` pre-pass. Instruction tracks
  are always shown whenever a processor is present.
- Surfer layout — per-processor labels on the Assembly/C+- tracks (e.g.
  `Assembly (cnn_features)`), red-coloured section dividers (kept italic),
  and a real collapsible `Group` per processor so multi-processor designs
  fold cleanly. Per-processor instruction labels also applied to GTKWave.
- Surfer quick-wins — each section (I/O, Instructions, Variables, Flags,
  arrays, Stack/ULA) is now a nested collapsible group (arrays/Flags closed
  by default); the complex-decode path pre-checks `comp2gtkw.exe`/`fst2vcd.exe`
  and warns once in the terminal instead of degrading to raw binary silently;
  re-simulating reuses a single Surfer window (the previous one is closed
  before the new launch) instead of stacking windows; and the launch terminal
  messages now say "Surfer" instead of "GTKWave". (Surfer's own file-watch
  auto-reload does not fire on Windows v0.7.0, so it is not used.)
- Surfer is now bundled in the installer — `download-surfer.js` fetches
  `surfer.exe` v0.7.0 during bootstrap (the `extraResources` step ships it),
  so the Surfer viewer works out of the box instead of falling back to GTKWave.
  Listed under EUPL-1.2 in the third-party attributions.
- Surfer: a "keep windows open to compare runs" toggle in the Wave Configuration
  modal — off by default (one window, the previous is closed on each launch),
  on to keep multiple Surfer windows for side-by-side comparison.
- Surfer: automatic latency markers — the first `req_in_sim_*` (input arrives)
  and first `out_en_sim_*` (output ready) get markers, and the cursor/delta
  window opens, so input→output latency reads off directly. A bounded pre-pass
  streams `fst2vcd` and stops as soon as both events are found (gated on the
  project actually having I/O signals).
- Surfer: clk/rst/itr render at half height so data signals stand out.
  (Float variables stay as readable numbers — an analog curve was tried and
  reverted, since a float constant would just be a useless flat line.)
- Surfer mapping robustness — translator files are now namespaced per project
  (FNV-1a tag of the project path) so two open projects with the same testbench
  top no longer overwrite each other in the shared global mappings dir; written
  atomically (temp + rename) so the viewer never reads a half-written file; and
  the renderer warns when the decode tables are newer than the dump (recompiled
  without re-simulating → the Assembly/source decode would be stale).

### Changed
- All file trees (standard, hierarchy, Verilog) now share a single
  typography — same row height, font size, weight, and colour.
- Project loading now seeds `window.availableProcessors` from the SPF
  payload so processor folders get their per-processor colour on the
  first paint, not after the user opens Settings.
- Per-processor colour assignment is positional (16 distinct slots,
  wrapping after 16) instead of hash-based.
- Backups produce a real `.zip` via PowerShell `Compress-Archive` and
  always clean up the staging folder, even on failure.
- Verilog-only GTKWave run now stages `fix.vcd` and uses
  `gtk_almost_proj.tcl` so the fix tab opens like in the other modes.
- Pen (`vericomp`) and square-wave (`wavecomp`) icons redrawn in toolbar
  and terminal tabs.

### Fixed
- Collapse-All actually collapses (the previous handler only refreshed
  because `FileTreeState` wasn't exported).
- "No project open" label no longer sticks after a successful auto-load
  with sparse `.spf` metadata.
