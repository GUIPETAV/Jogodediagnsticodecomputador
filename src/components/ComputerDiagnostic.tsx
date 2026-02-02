import { useState, useEffect } from 'react';
import { Cpu, HardDrive, MemoryStick, Zap, Monitor, Fan, CircuitBoard, AlertCircle, CheckCircle2, XCircle } from 'lucide-react';

interface Component {
  id: string;
  name: string;
  icon: any;
  isFaulty: boolean;
  symptoms: string[];
  tests: Test[];
}

interface Test {
  id: string;
  name: string;
  description: string;
  revealsComponent: string;
}

interface Props {
  onGameComplete: (score: number) => void;
}

const scenarios = [
  {
    problem: "O computador não liga",
    components: [
      { id: 'psu', name: 'Fonte de Alimentação', icon: Zap, isFaulty: true, symptoms: ['Nenhum LED acende', 'Ventoinha não gira', 'Sem sinais de energia'] },
      { id: 'motherboard', name: 'Placa-mãe', icon: CircuitBoard, isFaulty: false, symptoms: [] },
      { id: 'ram', name: 'Memória RAM', icon: MemoryStick, isFaulty: false, symptoms: [] },
    ]
  },
  {
    problem: "Tela azul frequente (BSOD)",
    components: [
      { id: 'ram', name: 'Memória RAM', icon: MemoryStick, isFaulty: true, symptoms: ['Erros de memória', 'Travamentos aleatórios', 'MEMORY_MANAGEMENT error'] },
      { id: 'cpu', name: 'Processador (CPU)', icon: Cpu, isFaulty: false, symptoms: [] },
      { id: 'hdd', name: 'Disco Rígido', icon: HardDrive, isFaulty: false, symptoms: [] },
    ]
  },
  {
    problem: "Superaquecimento e desligamentos",
    components: [
      { id: 'cpu-fan', name: 'Cooler da CPU', icon: Fan, isFaulty: true, symptoms: ['CPU em 90°C+', 'Ventoinha lenta ou parada', 'Desliga sob carga'] },
      { id: 'cpu', name: 'Processador (CPU)', icon: Cpu, isFaulty: false, symptoms: [] },
      { id: 'gpu', name: 'Placa de Vídeo', icon: Monitor, isFaulty: false, symptoms: [] },
    ]
  },
  {
    problem: "Sistema muito lento para iniciar",
    components: [
      { id: 'hdd', name: 'Disco Rígido (HDD)', icon: HardDrive, isFaulty: true, symptoms: ['100% de uso do disco', 'Ruídos estranhos', 'Setores defeituosos'] },
      { id: 'ram', name: 'Memória RAM', icon: MemoryStick, isFaulty: false, symptoms: [] },
      { id: 'motherboard', name: 'Placa-mãe', icon: CircuitBoard, isFaulty: false, symptoms: [] },
    ]
  },
  {
    problem: "Sem imagem no monitor",
    components: [
      { id: 'gpu', name: 'Placa de Vídeo', icon: Monitor, isFaulty: true, symptoms: ['Sem sinal de vídeo', 'Artifacts na tela', 'LEDs indicam problema'] },
      { id: 'ram', name: 'Memória RAM', icon: MemoryStick, isFaulty: false, symptoms: [] },
      { id: 'motherboard', name: 'Placa-mãe', icon: CircuitBoard, isFaulty: false, symptoms: [] },
    ]
  }
];

const tests: Test[] = [
  { id: 'visual', name: 'Inspeção Visual', description: 'Verificar componentes fisicamente', revealsComponent: 'all' },
  { id: 'power', name: 'Teste de Energia', description: 'Verificar se há energia chegando', revealsComponent: 'psu' },
  { id: 'beep', name: 'Códigos de Beep', description: 'Ouvir sinais sonoros da placa-mãe', revealsComponent: 'motherboard' },
  { id: 'memtest', name: 'Teste de Memória', description: 'Executar diagnóstico de RAM', revealsComponent: 'ram' },
  { id: 'temp', name: 'Monitor de Temperatura', description: 'Verificar temperaturas dos componentes', revealsComponent: 'cpu-fan' },
  { id: 'diskcheck', name: 'Verificar Disco', description: 'S.M.A.R.T. e teste de setores', revealsComponent: 'hdd' },
  { id: 'display', name: 'Teste de Vídeo', description: 'Testar saída de vídeo', revealsComponent: 'gpu' },
  { id: 'stress', name: 'Teste de Stress', description: 'Teste sob carga máxima', revealsComponent: 'cpu' },
];

export function ComputerDiagnostic({ onGameComplete }: Props) {
  const [currentScenario, setCurrentScenario] = useState(0);
  const [selectedTests, setSelectedTests] = useState<string[]>([]);
  const [revealedSymptoms, setRevealedSymptoms] = useState<Set<string>>(new Set());
  const [diagnosis, setDiagnosis] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [attempts, setAttempts] = useState(0);

  const scenario = scenarios[currentScenario];
  const faultyComponent = scenario.components.find(c => c.isFaulty);

  const handleTestSelect = (testId: string) => {
    if (selectedTests.includes(testId)) return;

    setSelectedTests([...selectedTests, testId]);
    const test = tests.find(t => t.id === testId);
    
    if (test) {
      const newRevealed = new Set(revealedSymptoms);
      scenario.components.forEach(comp => {
        if (test.revealsComponent === 'all' || test.revealsComponent === comp.id) {
          if (comp.isFaulty) {
            comp.symptoms.forEach(symptom => newRevealed.add(symptom));
          }
        }
      });
      setRevealedSymptoms(newRevealed);
    }
  };

  const handleDiagnosis = (componentId: string) => {
    setAttempts(attempts + 1);
    
    if (componentId === faultyComponent?.id) {
      const testsUsed = selectedTests.length;
      const points = Math.max(100 - (testsUsed * 10), 20);
      setScore(score + points);
      setDiagnosis('correct');
      
      setTimeout(() => {
        if (currentScenario < scenarios.length - 1) {
          setCurrentScenario(currentScenario + 1);
          setSelectedTests([]);
          setRevealedSymptoms(new Set());
          setDiagnosis(null);
          setAttempts(0);
        } else {
          onGameComplete(score + points);
        }
      }, 2000);
    } else {
      setDiagnosis('incorrect');
      setTimeout(() => setDiagnosis(null), 1500);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-3xl font-bold">Caso {currentScenario + 1} de {scenarios.length}</h2>
          <p className="text-gray-400">Pontuação: {score}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-400">Testes realizados: {selectedTests.length}</p>
          <p className="text-sm text-gray-400">Tentativas: {attempts}</p>
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 mb-6 border border-slate-700">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-8 h-8 text-red-400 flex-shrink-0" />
          <div>
            <h3 className="text-xl font-semibold mb-2">Problema Relatado:</h3>
            <p className="text-lg text-gray-300">{scenario.problem}</p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-6">
        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <CircuitBoard className="w-6 h-6 text-cyan-400" />
            Testes Disponíveis
          </h3>
          <div className="space-y-2">
            {tests.map(test => (
              <button
                key={test.id}
                onClick={() => handleTestSelect(test.id)}
                disabled={selectedTests.includes(test.id)}
                className={`w-full text-left p-3 rounded-lg transition-all ${
                  selectedTests.includes(test.id)
                    ? 'bg-cyan-900/30 border border-cyan-600 text-gray-400'
                    : 'bg-slate-700/50 hover:bg-slate-700 border border-slate-600'
                }`}
              >
                <div className="font-semibold">{test.name}</div>
                <div className="text-sm text-gray-400">{test.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
          <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-yellow-400" />
            Sintomas Descobertos
          </h3>
          {revealedSymptoms.size === 0 ? (
            <p className="text-gray-500 italic">Realize testes para descobrir sintomas...</p>
          ) : (
            <ul className="space-y-2">
              {Array.from(revealedSymptoms).map((symptom, idx) => (
                <li key={idx} className="flex items-start gap-2 text-yellow-200">
                  <span className="text-yellow-400 mt-1">•</span>
                  <span>{symptom}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
        <h3 className="text-xl font-semibold mb-4">Qual componente está com defeito?</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {scenario.components.map(component => {
            const Icon = component.icon;
            return (
              <button
                key={component.id}
                onClick={() => handleDiagnosis(component.id)}
                className="relative p-6 bg-slate-700/50 hover:bg-slate-700 border border-slate-600 hover:border-cyan-500 rounded-lg transition-all transform hover:scale-105"
              >
                <div className="flex flex-col items-center gap-3">
                  <Icon className="w-12 h-12 text-cyan-400" />
                  <span className="font-semibold text-center">{component.name}</span>
                </div>
                {diagnosis === 'correct' && component.isFaulty && (
                  <div className="absolute inset-0 bg-green-500/20 border-2 border-green-500 rounded-lg flex items-center justify-center">
                    <CheckCircle2 className="w-16 h-16 text-green-400" />
                  </div>
                )}
                {diagnosis === 'incorrect' && !component.isFaulty && (
                  <div className="absolute inset-0 bg-red-500/20 border-2 border-red-500 rounded-lg flex items-center justify-center">
                    <XCircle className="w-16 h-16 text-red-400" />
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {selectedTests.length === 0 && (
        <div className="mt-4 text-center text-gray-400 text-sm">
          💡 Dica: Comece com uma inspeção visual, depois use testes específicos baseados no problema
        </div>
      )}
    </div>
  );
}
