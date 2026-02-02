import { Cpu, HardDrive, MemoryStick, Zap, Monitor, Fan, CircuitBoard, Thermometer } from 'lucide-react';

const components = [
  {
    icon: Cpu,
    name: 'CPU (Processador)',
    description: 'Cérebro do computador, processa todas as instruções',
    commonIssues: ['Superaquecimento', 'Travamentos', 'Baixo desempenho']
  },
  {
    icon: MemoryStick,
    name: 'RAM (Memória)',
    description: 'Armazena dados temporários para acesso rápido',
    commonIssues: ['Tela azul (BSOD)', 'Erros de memória', 'Sistema instável']
  },
  {
    icon: HardDrive,
    name: 'HD/SSD (Armazenamento)',
    description: 'Armazena permanentemente dados e sistema operacional',
    commonIssues: ['Sistema lento', 'Arquivos corrompidos', 'Ruídos estranhos']
  },
  {
    icon: Monitor,
    name: 'GPU (Placa de Vídeo)',
    description: 'Processa gráficos e imagens para o monitor',
    commonIssues: ['Sem imagem', 'Artifacts visuais', 'Baixo FPS em jogos']
  },
  {
    icon: Zap,
    name: 'Fonte de Alimentação',
    description: 'Fornece energia estável para todos os componentes',
    commonIssues: ['PC não liga', 'Resets aleatórios', 'Ruídos na fonte']
  },
  {
    icon: CircuitBoard,
    name: 'Placa-mãe',
    description: 'Conecta todos os componentes do computador',
    commonIssues: ['Beeps de erro', 'Portas USB não funcionam', 'Componentes não reconhecidos']
  },
  {
    icon: Fan,
    name: 'Sistema de Refrigeração',
    description: 'Mantém a temperatura dos componentes sob controle',
    commonIssues: ['Superaquecimento', 'Ventoinhas ruidosas', 'Desligamentos térmicos']
  },
  {
    icon: Thermometer,
    name: 'Pasta Térmica',
    description: 'Transfere calor da CPU/GPU para o cooler',
    commonIssues: ['Altas temperaturas', 'Throttling térmico', 'Desempenho reduzido']
  }
];

export function ComponentInfo() {
  return (
    <div className="bg-slate-800/50 backdrop-blur rounded-xl p-6 border border-slate-700">
      <h2 className="text-2xl font-semibold mb-6 text-center">Principais Componentes do PC</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {components.map((comp, idx) => {
          const Icon = comp.icon;
          return (
            <div key={idx} className="bg-slate-700/30 rounded-lg p-4 border border-slate-600 hover:border-cyan-500 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <Icon className="w-8 h-8 text-cyan-400 flex-shrink-0" />
                <h3 className="font-semibold">{comp.name}</h3>
              </div>
              <p className="text-sm text-gray-400 mb-3">{comp.description}</p>
              <div className="text-xs text-gray-500">
                <p className="font-semibold text-red-400 mb-1">Problemas comuns:</p>
                <ul className="space-y-1">
                  {comp.commonIssues.map((issue, i) => (
                    <li key={i}>• {issue}</li>
                  ))}
                </ul>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
