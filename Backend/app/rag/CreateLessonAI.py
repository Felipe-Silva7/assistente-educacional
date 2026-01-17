#!/usr/bin/env python3
"""
CreateLessonAI.py
Sistema de geração de planos de aula usando IA via N8N
Autor: EduAI
Data: 2026-01-15
"""

import requests
import json
import sys
import time
from typing import Dict, Any, Optional, List
from datetime import datetime
from dataclasses import dataclass, asdict, field


@dataclass
class LessonRequest:
    """Estrutura de dados para requisição de aula"""
    title: str
    subject: str
    grade: str
    topic: str
    duration: str = "60"
    objectives: Optional[str] = None
    lesson_type: str = "hybrid"
    difficulty: str = "intermediate"
    students_count: int = 30
    include_activities: bool = True
    include_materials: bool = True
    include_assessment: bool = True
    custom_instructions: Optional[str] = None


class CreateLessonAI:
    """Classe para geração de planos de aula usando N8N"""
    
    def __init__(self, webhook_url: str = "http://localhost:5678/webhook-test/11d239d1-88ab-47d7-af7c-316f4e863405"):
        """
        Inicializa o gerador de aulas
        
        Args:
            webhook_url: URL do webhook N8N
        """
        self.webhook_url = webhook_url
        self.timeout = 600  # 10 minutos de timeout (aumentado de 120 para 600)
        
    def show_progress(self, message: str, duration: int = 10):
        """Mostra uma barra de progresso animada"""
        print(f"\n⏳ {message}")
        for i in range(duration):
            progress = int((i + 1) * 100 / duration)
            bar_length = 30
            filled_length = int(bar_length * progress // 100)
            bar = '█' * filled_length + '░' * (bar_length - filled_length)
            
            # Mensagens dinâmicas baseadas no tempo
            if i < duration * 0.2:
                status = "Iniciando IA..."
            elif i < duration * 0.5:
                status = "Processando dados..."
            elif i < duration * 0.8:
                status = "Gerando conteúdo..."
            else:
                status = "Finalizando..."
            
            sys.stdout.write(f'\r[{bar}] {progress}% - {status}')
            sys.stdout.flush()
            time.sleep(1)
        print()  # Nova linha após o progresso
        
    def create_payload(self, lesson_data: LessonRequest) -> Dict[str, Any]:
        """
        Cria o payload formatado para o N8N
        
        Args:
            lesson_data: Dados da aula
            
        Returns:
            Dict com payload formatado
        """
        return {
            "titulo": lesson_data.title or f"Aula sobre {lesson_data.topic}",
            "disciplina": lesson_data.subject,
            "serie": lesson_data.grade,
            "tema": lesson_data.topic,
            "duracao": f"{lesson_data.duration} minutos",
            "objetivo": lesson_data.objectives or "",
            "tipo_aula": lesson_data.lesson_type,
            "nivel_dificuldade": lesson_data.difficulty,
            "quantidade_alunos": lesson_data.students_count,
            "incluir_atividades": lesson_data.include_activities,
            "incluir_materiais": lesson_data.include_materials,
            "incluir_avaliacao": lesson_data.include_assessment,
            "instrucoes_personalizadas": lesson_data.custom_instructions or "",
            "data_solicitacao": datetime.now().isoformat(),
            "origem": "python-script",
            "timestamp": int(datetime.now().timestamp() * 1000)
        }
    
    def generate_lesson(self, lesson_data: LessonRequest) -> Dict[str, Any]:
        """
        Gera um plano de aula via N8N
        
        Args:
            lesson_data: Dados da aula
            
        Returns:
            Dict com o plano de aula gerado
            
        Raises:
            requests.RequestException: Se houver erro na comunicação
            ValueError: Se a resposta for inválida
        """
        payload = self.create_payload(lesson_data)
        
        print(f"\n🚀 INICIANDO GERAÇÃO DE AULA")
        print("=" * 50)
        print(f"📚 Disciplina: {lesson_data.subject}")
        print(f"🎯 Tema: {lesson_data.topic}")
        print(f"🎓 Série: {lesson_data.grade}")
        print(f"⏱️  Duração: {lesson_data.duration} minutos")
        print(f"📊 Dificuldade: {lesson_data.difficulty}")
        print(f"👥 Alunos: {lesson_data.students_count}")
        print("=" * 50)
        
        try:
            # Mostrar mensagem inicial
            print(f"\n📤 Conectando com a IA...")
            print(f"🔗 Endpoint: {self.webhook_url}")
            
            # Mostrar barra de progresso simulada (a IA realmente demora)
            self.show_progress("Gerando plano de aula com IA...", 60)
            
            # Enviar requisição com timeout muito maior
            print(f"\n📡 Enviando dados para a IA...")
            print("⏳ Este processo pode levar vários minutos...")
            
            response = requests.post(
                self.webhook_url,
                json=payload,
                headers={
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                    "User-Agent": "EduAI-Lesson-Generator/1.0"
                },
                timeout=self.timeout
            )
            
            print(f"📨 Status recebido: {response.status_code}")
            
            if response.status_code != 200:
                error_msg = f"Erro HTTP {response.status_code}: {response.text}"
                print(f"❌ {error_msg}")
                raise ValueError(error_msg)
            
            # Verificar se a resposta é JSON válido
            try:
                result = response.json()
            except json.JSONDecodeError as e:
                # Tentar extrair mais informações
                print(f"⚠️  Resposta bruta: {response.text[:500]}")
                raise ValueError(f"Resposta não é JSON válido: {str(e)}")
            
            # Verificar se houve sucesso
            if isinstance(result, dict) and result.get("success") is False:
                error_detail = result.get("error", "Erro desconhecido")
                print(f"❌ Erro na geração: {error_detail}")
                raise ValueError(error_detail)
            
            print(f"\n✅ AULA GERADA COM SUCESSO!")
            print(f"📅 Data: {datetime.now().strftime('%d/%m/%Y %H:%M:%S')}")
            
            return result
            
        except requests.Timeout:
            error_msg = f"⏱️  Timeout após {self.timeout}s. A IA está demorando muito para responder."
            print(f"\n❌ {error_msg}")
            print("💡 Sugestões:")
            print("   1. A IA pode estar processando um conteúdo complexo")
            print("   2. Verifique a conexão com o servidor N8N")
            print("   3. Tente novamente em alguns minutos")
            raise TimeoutError(error_msg)
            
        except requests.ConnectionError as e:
            error_msg = f"🔌 Erro de conexão: {str(e)}"
            print(f"\n❌ {error_msg}")
            print(f"🔧 Verifique se o N8N está rodando em: {self.webhook_url}")
            print(f"🔧 Execute: docker-compose up -d n8n")
            raise ConnectionError(error_msg)
            
        except requests.RequestException as e:
            error_msg = f"🌐 Erro na requisição: {str(e)}"
            print(f"\n❌ {error_msg}")
            raise
            
    def save_lesson_to_file(self, lesson_data: Dict[str, Any], filename: Optional[str] = None):
        """
        Salva o plano de aula em arquivo JSON
        
        Args:
            lesson_data: Dados da aula gerada
            filename: Nome do arquivo (opcional)
        """
        if filename is None:
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            topic = lesson_data.get("data", {}).get("metadados", {}).get("tema", "aula")
            topic_clean = "".join(c for c in topic if c.isalnum() or c in (' ', '-', '_')).strip()
            filename = f"aula_{topic_clean}_{timestamp}.json"
        
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(lesson_data, f, ensure_ascii=False, indent=2)
        
        print(f"\n💾 Aula salva em: {filename}")
        print(f"📁 Tamanho: {len(json.dumps(lesson_data, ensure_ascii=False)) / 1024:.1f} KB")
        return filename
    
    def print_lesson_summary(self, lesson_data: Dict[str, Any]):
        """
        Imprime um resumo do plano de aula
        
        Args:
            lesson_data: Dados da aula gerada
        """
        if not lesson_data.get("success", True):
            print("\n❌ Não foi possível gerar o resumo (aula não foi gerada com sucesso)")
            return
        
        data = lesson_data.get("data", {})
        if not data:
            print("\n⚠️  Dados da aula vazios ou incompletos")
            return
        
        metadados = data.get("metadados", {})
        bncc = data.get("bncc", {})
        estrutura = data.get("estrutura_pedagogica", {})
        materiais = data.get("materiais", {})
        
        print("\n" + "="*70)
        print("📚 RESUMO DO PLANO DE AULA GERADO")
        print("="*70)
        
        # Informações básicas
        print(f"\n📖 TÍTULO: {metadados.get('titulo', 'N/A')}")
        print(f"📚 DISCIPLINA: {metadados.get('disciplina', 'N/A')}")
        print(f"🎓 SÉRIE: {metadados.get('serie_ano', 'N/A')}")
        print(f"🎯 TEMA: {metadados.get('tema', 'N/A')}")
        print(f"⏱️  DURAÇÃO: {metadados.get('duracao_total', 'N/A')}")
        print(f"📊 DIFICULDADE: {metadados.get('nivel_dificuldade', 'N/A').upper()}")
        
        # Objetivos
        objetivos = data.get("objetivos", [])
        if objetivos:
            print(f"\n🎯 OBJETIVOS DE APRENDIZADO:")
            for i, obj in enumerate(objetivos[:5], 1):
                print(f"   {i}. {obj}")
        
        # BNCC
        habilidades = bncc.get("habilidades", [])
        if habilidades:
            print(f"\n🏛️  HABILIDADES BNCC:")
            for hab in habilidades[:5]:
                print(f"   • {hab}")
        
        # Estrutura da aula
        if estrutura:
            print(f"\n📋 ESTRUTURA DA AULA:")
            
            intro = estrutura.get("introducao", {})
            if intro:
                print(f"   ┌─ Introdução ({intro.get('duracao', '?')})")
                if intro.get('fala_professor'):
                    print(f"   │  {intro['fala_professor'][:80]}...")
            
            dev = estrutura.get("desenvolvimento", {})
            if dev:
                print(f"   ├─ Desenvolvimento ({dev.get('duracao', '?')})")
                conceitos = dev.get("conceitos_chave", [])
                if conceitos:
                    print(f"   │  • {conceitos[0].get('conceito', 'Conceitos')}")
            
            pratica = estrutura.get("pratica", {})
            if pratica:
                print(f"   ├─ Prática ({pratica.get('duracao', '?')})")
                atividades = pratica.get("atividades", [])
                if atividades:
                    print(f"   │  • {atividades[0].get('titulo', 'Atividades')}")
            
            conclusao = estrutura.get("conclusao", {})
            if conclusao:
                print(f"   └─ Conclusão ({conclusao.get('duracao', '?')})")
                if conclusao.get('retomada'):
                    print(f"      {conclusao['retomada'][:80]}...")
        
        # Materiais
        if materiais:
            total_materiais = 0
            print(f"\n🛠️  MATERIAIS:")
            for categoria, itens in materiais.items():
                if itens and isinstance(itens, list):
                    print(f"   {categoria.upper()}: {len(itens)} item(ns)")
                    total_materiais += len(itens)
                    for item in itens[:3]:  # Mostrar até 3 de cada
                        print(f"      • {item}")
                    if len(itens) > 3:
                        print(f"      ... e mais {len(itens) - 3}")
            print(f"   📦 TOTAL: {total_materiais} materiais listados")
        
        print("\n" + "="*70)
        print(f"✅ PLANO DE AULA COMPLETO GERADO!")
        print("="*70)


def exemplo_uso():
    """Exemplo de uso do sistema"""
    
    print("\n" + "="*70)
    print("🎓 EXEMPLOS DE GERAÇÃO DE AULAS COM IA")
    print("="*70)
    
    # Criar instância do gerador
    generator = CreateLessonAI()
    
    # Exemplo 1: Aula de Matemática
    print("\n📌 EXEMPLO 1: Aula de Matemática - Frações")
    print("-" * 50)
    
    lesson1 = LessonRequest(
        title="Introdução às Frações",
        subject="Matemática",
        grade="6º Ano",
        topic="Frações equivalentes e simplificação",
        duration="60",
        objectives="""Compreender o conceito de frações
Identificar frações equivalentes
Simplificar frações
Aplicar frações em situações do cotidiano""",
        lesson_type="hybrid",
        difficulty="intermediate",
        students_count=30,
        include_activities=True,
        include_materials=True,
        include_assessment=True,
        custom_instructions="Usar exemplos práticos com pizza e chocolate, incluir exercícios interativos"
    )
    
    try:
        result1 = generator.generate_lesson(lesson1)
        generator.print_lesson_summary(result1)
        generator.save_lesson_to_file(result1, "aula_matematica_fracoes.json")
    except Exception as e:
        print(f"\n❌ Erro ao gerar aula de Matemática: {str(e)}")
        print(f"🔧 Tipo do erro: {type(e).__name__}")
    
    # Pausa entre exemplos
    time.sleep(2)
    
    # Exemplo 2: Aula de Ciências
    print("\n\n📌 EXEMPLO 2: Aula de Ciências - Fungos")
    print("-" * 50)
    
    lesson2 = LessonRequest(
        title="O Reino Fungi",
        subject="Ciências",
        grade="1º EM",
        topic="Características e importância dos fungos",
        duration="90",
        objectives="""Compreender as características dos fungos
Identificar a importância ecológica
Conhecer aplicações na biotecnologia
Diferenciar fungos de outros reinos""",
        lesson_type="practical",
        difficulty="intermediate",
        students_count=30,
        include_activities=True,
        include_materials=True,
        include_assessment=True,
        custom_instructions="Incluir observação de fungos no microscópio, exemplos de fungos comestíveis e medicinais"
    )
    
    try:
        result2 = generator.generate_lesson(lesson2)
        generator.print_lesson_summary(result2)
        generator.save_lesson_to_file(result2, "aula_ciencias_fungos.json")
    except Exception as e:
        print(f"\n❌ Erro ao gerar aula de Ciências: {str(e)}")
        print(f"🔧 Tipo do erro: {type(e).__name__}")
    
    print("\n🎉 Exemplos concluídos!")
    print("💡 Verifique os arquivos JSON gerados para ver os planos completos")


def modo_interativo():
    """Modo interativo para criar aulas"""
    
    print("\n" + "="*70)
    print("🎓 GERADOR DE AULAS COM IA - MODO INTERATIVO")
    print("="*70)
    print("⚠️  ATENÇÃO: A geração pode levar vários minutos")
    print("="*70)
    
    # Coletar dados
    print("\n📝 PREENCHA OS DADOS DA AULA:\n")
    
    title = input("Título da aula: ").strip() or f"Aula {datetime.now().strftime('%d/%m')}"
    subject = input("Disciplina (ex: Matemática, Ciências): ").strip()
    if not subject:
        print("❌ Disciplina é obrigatória!")
        return 1
    
    grade = input("Série (ex: 6º Ano, 1º EM): ").strip() or "9º Ano"
    topic = input("Tópico principal: ").strip()
    if not topic:
        print("❌ Tópico é obrigatório!")
        return 1
    
    duration = input("Duração em minutos (45/60/90/120) [60]: ").strip() or "60"
    
    print("\n🎯 Objetivos de aprendizagem (pressione Enter duas vezes para finalizar):")
    print("(Ou pressione Enter para usar objetivos padrão)")
    objectives_lines = []
    while True:
        line = input()
        if line:
            objectives_lines.append(line)
        else:
            if not objectives_lines:
                objectives = "Compreender os conceitos fundamentais\nAplicar o conhecimento em situações práticas\nDesenvolver habilidades de análise"
            else:
                objectives = "\n".join(objectives_lines)
            break
    
    lesson_type = input("\nTipo de aula (expository/discussion/practical/project/hybrid) [hybrid]: ").strip() or "hybrid"
    difficulty = input("Dificuldade (basic/intermediate/advanced) [intermediate]: ").strip() or "intermediate"
    
    students_count_input = input("Quantidade de alunos [30]: ").strip()
    students_count = int(students_count_input) if students_count_input else 30
    
    print("\n⚙️  Configurações adicionais:")
    include_activities = input("Incluir atividades? (s/n) [s]: ").strip().lower() != 'n'
    include_materials = input("Incluir materiais? (s/n) [s]: ").strip().lower() != 'n'
    include_assessment = input("Incluir avaliação? (s/n) [s]: ").strip().lower() != 'n'
    
    custom_instructions = input("\n💡 Instruções personalizadas (opcional): ").strip() or None
    
    # Confirmar
    print("\n" + "="*70)
    print("📋 CONFIRMAÇÃO DOS DADOS:")
    print("="*70)
    print(f"📖 Título: {title}")
    print(f"📚 Disciplina: {subject}")
    print(f"🎓 Série: {grade}")
    print(f"🎯 Tópico: {topic}")
    print(f"⏱️  Duração: {duration} minutos")
    print(f"📊 Dificuldade: {difficulty}")
    print(f"👥 Alunos: {students_count}")
    print(f"🔧 Atividades: {'Sim' if include_activities else 'Não'}")
    print(f"🔧 Materiais: {'Sim' if include_materials else 'Não'}")
    print(f"🔧 Avaliação: {'Sim' if include_assessment else 'Não'}")
    if custom_instructions:
        print(f"💡 Instruções: {custom_instructions[:100]}...")
    print("="*70)
    
    confirm = input("\n✅ Confirmar e gerar aula? (s/n) [s]: ").strip().lower()
    if confirm in ['n', 'não', 'nao']:
        print("❌ Geração cancelada pelo usuário")
        return 0
    
    # Criar requisição
    lesson = LessonRequest(
        title=title,
        subject=subject,
        grade=grade,
        topic=topic,
        duration=duration,
        objectives=objectives,
        lesson_type=lesson_type,
        difficulty=difficulty,
        students_count=students_count,
        include_activities=include_activities,
        include_materials=include_materials,
        include_assessment=include_assessment,
        custom_instructions=custom_instructions
    )
    
    # Gerar aula
    print("\n⏳ INICIANDO GERAÇÃO...")
    print("⚠️  Este processo pode levar VÁRIOS MINUTOS devido ao processamento da IA")
    print("💡 Por favor, aguarde pacientemente...\n")
    
    generator = CreateLessonAI()
    
    try:
        start_time = time.time()
        result = generator.generate_lesson(lesson)
        elapsed_time = time.time() - start_time
        
        print(f"\n⏱️  TEMPO TOTAL: {elapsed_time:.1f} segundos ({elapsed_time/60:.1f} minutos)")
        
        generator.print_lesson_summary(result)
        
        # Perguntar se quer salvar
        save = input("\n💾 Deseja salvar a aula em arquivo? (s/n) [s]: ").strip().lower() != 'n'
        if save:
            filename = input("Nome do arquivo [auto]: ").strip() or None
            saved_file = generator.save_lesson_to_file(result, filename)
            print(f"📂 Arquivo salvo: {saved_file}")
        
        print("\n✅ PROCESSO CONCLUÍDO COM SUCESSO!")
        print("🎓 Aula gerada e disponível para uso!")
        
    except TimeoutError as e:
        print(f"\n⏱️  {str(e)}")
        print("💡 A IA pode estar sobrecarregada. Tente novamente mais tarde.")
        return 1
    except ConnectionError as e:
        print(f"\n🔌 {str(e)}")
        print("💡 Verifique se o N8N está rodando: docker-compose up -d n8n")
        return 1
    except Exception as e:
        print(f"\n❌ ERRO AO GERAR AULA: {str(e)}")
        print(f"🔧 Tipo do erro: {type(e).__name__}")
        print("💡 Verifique sua conexão e tente novamente.")
        return 1
    
    return 0


def main():
    """Função principal"""
    
    print("\n" + "="*70)
    print("🎓 EDUAI - GERADOR DE PLANOS DE AULA COM IA")
    print("="*70)
    print("Versão: 2.0 | Timeout: 10 minutos")
    print("="*70)
    
    if len(sys.argv) > 1 and sys.argv[1] == "--interactive":
        return modo_interativo()
    elif len(sys.argv) > 1 and sys.argv[1] == "--test":
        # Modo teste rápido
        print("\n🧪 MODO TESTE RÁPIDO")
        generator = CreateLessonAI()
        lesson = LessonRequest(
            title="Teste Rápido",
            subject="Matemática",
            grade="9º Ano",
            topic="Teste de Sistema",
            duration="45",
            objectives="Testar o sistema de geração",
            lesson_type="hybrid",
            difficulty="basic",
            students_count=25
        )
        try:
            result = generator.generate_lesson(lesson)
            generator.print_lesson_summary(result)
            return 0
        except Exception as e:
            print(f"\n❌ Teste falhou: {str(e)}")
            return 1
    else:
        exemplo_uso()
        print("\n💡 DICAS DE USO:")
        print("   python CreateLessonAI.py --interactive  (Modo interativo)")
        print("   python CreateLessonAI.py --test         (Teste rápido)")
        print("   python CreateLessonAI.py                (Exemplos)")
        print()
        return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except KeyboardInterrupt:
        print("\n\n❌ Processo interrompido pelo usuário (Ctrl+C)")
        sys.exit(130) 