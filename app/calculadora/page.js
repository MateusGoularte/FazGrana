'use client';

import { useState, useMemo } from 'react';

export default function CalculadoraPage() {
  const [form, setForm] = useState({
    inicial: 500,
    mensal: 200,
    taxa: 11.75,
    anos: 10,
  });

  const set = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const exemplos = [
    { label: '🪙 Selic atual', inicial: 0, mensal: 50, taxa: 11.75, anos: 10 },
    { label: '📈 Agressivo 20a', inicial: 1000, mensal: 300, taxa: 13, anos: 20 },
    { label: '🏦 CDB conservador', inicial: 500, mensal: 100, taxa: 9.5, anos: 5 },
  ];

  const resultado = useMemo(() => {
    const { inicial, mensal, taxa, anos } = form;
    const meses = anos * 12;
    const taxaMensal = Math.pow(1 + taxa / 100, 1 / 12) - 1;
    let saldo = Number(inicial);
    const historico = [{ mes: 0, saldo: Number(inicial), aporte: 0, juros: 0 }];
    let totalAportado = Number(inicial);

    for (let i = 1; i <= meses; i++) {
      const juros = saldo * taxaMensal;
      saldo = saldo + juros + Number(mensal);
      totalAportado += Number(mensal);
      if (i % 12 === 0) {
        historico.push({ mes: i, saldo, aporte: totalAportado, juros: saldo - totalAportado });
      }
    }

    return { total: saldo, totalAportado, juros: saldo - totalAportado, historico };
  }, [form]);

  const fmt = (v) =>
    v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL', maximumFractionDigits: 0 });

  const maxSaldo = Math.max(...resultado.historico.map((h) => h.saldo));

  return (
    <div className="max-w-4xl mx-auto px-5 py-16">
      <div className="text-center mb-12">
        <span className="section-label">📊 Ferramenta gratuita</span>
        <h1 className="text-display-xl font-extrabold font-display mb-3">
          Calculadora de Juros Compostos
        </h1>
        <p className="text-muted max-w-sm mx-auto">
          Simule quanto seu dinheiro pode render ao longo do tempo com aportes regulares.
        </p>
      </div>

      {/* Exemplos rápidos */}
      <div className="flex flex-wrap gap-3 justify-center mb-10">
        {exemplos.map((ex) => (
          <button
            key={ex.label}
            onClick={() => setForm({ inicial: ex.inicial, mensal: ex.mensal, taxa: ex.taxa, anos: ex.anos })}
            className="px-4 py-2 text-sm border border-border rounded-full text-muted hover:border-accent hover:text-accent transition-colors"
          >
            {ex.label}
          </button>
        ))}
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Formulário */}
        <div className="bg-surface border border-border rounded-card p-6">
          <h2 className="font-display font-bold text-lg mb-6">Seus dados</h2>
          <div className="flex flex-col gap-5">
            {[
              { key: 'inicial', label: '💰 Valor inicial (R$)', min: 0, max: 100000, step: 100 },
              { key: 'mensal', label: '📅 Aporte mensal (R$)', min: 0, max: 10000, step: 50 },
              { key: 'taxa', label: '📈 Taxa anual (%)', min: 0.1, max: 30, step: 0.25 },
              { key: 'anos', label: '⏳ Prazo (anos)', min: 1, max: 40, step: 1 },
            ].map(({ key, label, min, max, step }) => (
              <div key={key}>
                <div className="flex justify-between mb-1">
                  <label className="text-sm font-medium text-muted">{label}</label>
                  <span className="text-sm font-bold text-accent">
                    {key === 'taxa'
                      ? `${form[key]}%`
                      : key === 'anos'
                      ? `${form[key]} anos`
                      : fmt(Number(form[key]))}
                  </span>
                </div>
                <input
                  type="range"
                  min={min}
                  max={max}
                  step={step}
                  value={form[key]}
                  onChange={(e) => set(key, parseFloat(e.target.value))}
                  className="w-full accent-accent h-2 rounded-full bg-border cursor-pointer"
                />
                <div className="flex justify-between text-xs text-muted/50 mt-0.5">
                  <span>{key === 'taxa' ? `${min}%` : key === 'anos' ? `${min}a` : `R$${min}`}</span>
                  <span>{key === 'taxa' ? `${max}%` : key === 'anos' ? `${max}a` : `R$${max.toLocaleString('pt-BR')}`}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Resultado */}
        <div className="flex flex-col gap-4">
          <div className="highlight-box text-center py-8">
            <p className="text-muted text-sm mb-2">Total acumulado em {form.anos} anos</p>
            <div className="font-display font-extrabold text-4xl text-accent">
              {fmt(resultado.total)}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-surface border border-border rounded-card p-4 text-center">
              <p className="text-muted text-xs mb-1">Valor investido</p>
              <div className="font-display font-bold text-xl">{fmt(resultado.totalAportado)}</div>
            </div>
            <div className="bg-surface border border-border rounded-card p-4 text-center">
              <p className="text-muted text-xs mb-1">Rendimento</p>
              <div className="font-display font-bold text-xl text-accent">{fmt(resultado.juros)}</div>
            </div>
          </div>

          <div className="bg-surface border border-border rounded-card p-4">
            <p className="text-xs text-muted mb-1 font-semibold">Rendimento vs. Investido</p>
            <div className="flex rounded-full overflow-hidden h-3 bg-border">
              <div
                className="bg-accent h-full transition-all duration-500"
                style={{
                  width: `${Math.min(100, (resultado.juros / resultado.total) * 100).toFixed(1)}%`,
                }}
              />
            </div>
            <div className="flex justify-between mt-1 text-xs text-muted">
              <span>Juros: {((resultado.juros / resultado.total) * 100).toFixed(1)}%</span>
              <span>Aportes: {((resultado.totalAportado / resultado.total) * 100).toFixed(1)}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Gráfico de barras (CSS puro) */}
      <div className="bg-surface border border-border rounded-card p-6 mt-8">
        <h3 className="font-display font-bold text-base mb-6">Evolução ano a ano</h3>
        <div className="flex items-end gap-2 h-40 overflow-x-auto pb-6">
          {resultado.historico.slice(1).map(({ mes, saldo, aporte }) => {
            const pctTotal = (saldo / maxSaldo) * 100;
            const pctAporte = (aporte / saldo) * 100;
            return (
              <div key={mes} className="flex flex-col items-center gap-1 min-w-[36px] flex-1 group relative">
                <div
                  className="w-full rounded-t-md overflow-hidden flex flex-col-reverse"
                  style={{ height: `${pctTotal}%` }}
                  title={`Ano ${mes / 12}: ${fmt(saldo)}`}
                >
                  <div className="bg-accent/30 w-full" style={{ height: `${pctAporte}%` }} />
                  <div className="bg-accent w-full flex-1" />
                </div>
                <span className="text-muted text-[10px]">{mes / 12}a</span>
                <div className="absolute bottom-7 left-1/2 -translate-x-1/2 bg-bg border border-border rounded px-2 py-1 text-[10px] whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-10 pointer-events-none">
                  {fmt(saldo)}
                </div>
              </div>
            );
          })}
        </div>
        <div className="flex gap-4 text-xs text-muted flex-wrap">
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-accent rounded-sm inline-block" /> Rendimento</span>
          <span className="flex items-center gap-1"><span className="w-3 h-3 bg-accent/30 rounded-sm inline-block" /> Aportes</span>
        </div>
      </div>

      <div className="disclaimer mt-8">
        <span>⚠️</span>
        <span>
          Simulação meramente educacional. Não considera inflação, impostos ou variações de taxa.
          Rentabilidade passada não garante resultados futuros.
        </span>
      </div>
    </div>
  );
}
