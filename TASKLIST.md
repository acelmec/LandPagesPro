# 📋 TASKLIST - Sistema de Corretora de Seguros com Afiliados

## ✅ CONCLUÍDO
- [x] Home page institucional com hero, produtos, benefícios
- [x] Página Sobre Nós com história e valores
- [x] Página Produtos com catálogo completo
- [x] Página Contato com formulário
- [x] Seguro Automóvel (landpage completa com FAQ)
- [x] Seguro Residencial (landpage completa com FAQ)
- [x] Seguro de Vida (landpage completa com FAQ)
- [x] Painel Admin - Login e Dashboard
- [x] Admin - Gerenciamento de Afiliados
- [x] Admin - Rastreamento de Visitantes
- [x] Admin - Configuração SMTP
- [x] Perfil de Afiliado Personalizado

## 🚧 EM PROGRESSO
- [ ] Landpages Faltantes dos Produtos (6 produtos)
  - [ ] Seguro Imobiliário
  - [ ] RC Profissional
  - [ ] Consórcios
  - [ ] Máquinas Agrícolas
  - [ ] Moto Elétrica
  - [ ] Saúde

- [ ] Sistema de Afiliados Funcional
  - [ ] Links de afiliados parametrizados (com slug do produtor)
  - [ ] Rastreamento automático de cliques por link
  - [ ] Sistema de ativação/desativação de páginas por afiliado
  - [ ] Dashboard do Produtor com estatísticas

- [ ] Páginas Legais
  - [ ] Política de Privacidade
  - [ ] LGPD - Lei Geral de Proteção de Dados

## 📌 PRIORIDADE ALTA (este sprint)
1. ✅ Criar as 6 landpages faltantes com conteúdo profissional + FAQ
2. ✅ Implementar links de afiliados funcionais (/produtor-nome-completo)
3. ✅ Sistema de ativação/desativação de páginas no admin
4. ✅ Página de Política de Privacidade
5. ✅ Página de LGPD

---

## 📊 ESTADO DO PROJETO

### Arquitetura
- Frontend: React + TypeScript + Wouter + Tailwind
- Modo: Mockup (localStorage para dados)
- Pronto para upgrade: Backend com Database

### Páginas Públicas
- ✅ / (Home)
- ✅ /sobre
- ✅ /produtos
- ✅ /produtos/automovel
- ✅ /produtos/residencial
- ✅ /produtos/vida
- ⏳ /produtos/imobiliario
- ⏳ /produtos/rc-profissional
- ⏳ /produtos/consorcio
- ⏳ /produtos/agricola
- ⏳ /produtos/moto
- ⏳ /produtos/saude
- ✅ /contato
- ⏳ /privacidade
- ⏳ /lgpd
- ⏳ /:produtor (página do afiliado - CRÍTICA)

### Páginas Admin
- ✅ /admin/login
- ✅ /admin/dashboard (gerenciamento)
- ✅ /admin/meu-perfil (personalização)
- ⏳ /admin/afiliado/:id/ativar-paginas (controle de visibilidade)

---

## 🎯 PRÓXIMOS PASSOS (AGORA)
1. Criar 6 landpages faltantes em paralelo
2. Criar página de Privacidade + LGPD
3. Implementar rotas de afiliados dinâmicas
4. Adicionar sistema de ativar/desativar páginas no admin
5. Testar fluxo completo de afiliado
