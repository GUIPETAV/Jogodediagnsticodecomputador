import { Trophy, Star, Award, RotateCcw } from 'lucide-react';

interface Props {
  score: number;
  onRestart: () => void;
}

export function GameResults({ score, onRestart }: Props) {
  const maxScore = 500; // 5 scenarios * 100 points max
  const percentage = (score / maxScore) * 100;

  const getRank = () => {
    if (percentage >= 90) return { title: 'Técnico Master', color: 'text-yellow-400', icon: Trophy };
    if (percentage >= 75) return { title: 'Técnico Avançado', color: 'text-purple-400', icon: Award };
    if (percentage >= 60) return { title: 'Técnico Competente', color: 'text-blue-400', icon: Star };
    return { title: 'Técnico Iniciante', color: 'text-gray-400', icon: Star };
  };

  const rank = getRank();
  const RankIcon = rank.icon;

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-slate-800/50 backdrop-blur rounded-xl p-8 border border-slate-700 text-center">
        <div className="mb-6">
          <RankIcon className={`w-24 h-24 mx-auto mb-4 ${rank.color}`} />
          <h2 className="text-4xl font-bold mb-2">Jogo Concluído!</h2>
          <p className={`text-2xl font-semibold ${rank.color}`}>{rank.title}</p>
        </div>

        <div className="bg-slate-900/50 rounded-lg p-6 mb-6">
          <div className="text-6xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            {score}
          </div>
          <div className="text-gray-400">de {maxScore} pontos</div>
          <div className="mt-4 bg-slate-700 rounded-full h-4 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-1000"
              style={{ width: `${percentage}%` }}
            />
          </div>
          <div className="text-sm text-gray-400 mt-2">{percentage.toFixed(1)}% de aproveitamento</div>
        </div>

        <div className="bg-slate-900/50 rounded-lg p-6 mb-6 text-left">
          <h3 className="font-semibold mb-3 text-center">O que você aprendeu:</h3>
          <ul className="space-y-2 text-gray-300">
            <li>✓ Identificar sintomas de problemas em componentes</li>
            <li>✓ Usar testes de diagnóstico apropriados</li>
            <li>✓ Correlacionar sintomas com componentes defeituosos</li>
            <li>✓ Conhecer os principais componentes do PC</li>
            <li>✓ Entender problemas comuns de hardware</li>
          </ul>
        </div>

        <div className="space-y-4">
          <button
            onClick={onRestart}
            className="w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 rounded-lg text-xl font-semibold transition-all transform hover:scale-105 shadow-lg flex items-center justify-center gap-2"
          >
            <RotateCcw className="w-6 h-6" />
            Jogar Novamente
          </button>
          
          <div className="text-sm text-gray-500">
            💡 Dica: Use menos testes para conseguir pontuação máxima!
          </div>
        </div>
      </div>

      <div className="mt-8 bg-slate-800/30 backdrop-blur rounded-xl p-6 border border-slate-700/50">
        <h3 className="font-semibold mb-4 text-center">Dicas para Diagnóstico Real:</h3>
        <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-300">
          <div className="bg-slate-900/30 rounded p-3">
            <p className="font-semibold text-cyan-400 mb-1">1. Sempre comece simples</p>
            <p className="text-xs">Verifique cabos, conexões e energia antes de testar componentes complexos</p>
          </div>
          <div className="bg-slate-900/30 rounded p-3">
            <p className="font-semibold text-cyan-400 mb-1">2. Ouça os beeps</p>
            <p className="text-xs">Códigos sonoros da placa-mãe indicam problemas específicos</p>
          </div>
          <div className="bg-slate-900/30 rounded p-3">
            <p className="font-semibold text-cyan-400 mb-1">3. Monitore temperaturas</p>
            <p className="text-xs">Superaquecimento é causa comum de instabilidade</p>
          </div>
          <div className="bg-slate-900/30 rounded p-3">
            <p className="font-semibold text-cyan-400 mb-1">4. Teste componentes isoladamente</p>
            <p className="text-xs">Remova ou teste peças uma por vez para isolar o problema</p>
          </div>
        </div>
      </div>
    </div>
  );
}
