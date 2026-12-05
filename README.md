# Beaterista Class

Aprenda tocando. Plataforma independente de aulas musicais interativas.

## Estado desta versão
O repositório começa com uma demonstração funcional de treino melódico e reconhecimento monofônico. O pacote original `Beaterista_Class_GitHub.zip` contém o currículo completo, diagramas, catálogo, WAVs e protótipo original; ainda precisa ser importado integralmente. A demonstração usa sons sintetizados no navegador, não os WAVs do pacote.

## Rodar localmente
Use `python3 -m http.server 8000` na raiz e abra `http://localhost:8000`. Microfone exige HTTPS ou localhost. Para testes: `node app/test-pitch.mjs`.

## Próximas etapas
- Importar o pacote completo preservando os diretórios `app`, `dados`, `assets`, `audios` e `icons`.
- Validar microfone e digitação em instrumentos reais, especialmente iPhone.
- Integrar autenticação, progresso, controle de acesso e pagamentos antes de publicar comercialmente.
- Manter Play e Pro independentes. Não incluir chaves nem repertório comercial sem licenciamento.
