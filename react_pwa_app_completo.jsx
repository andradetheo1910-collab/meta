// =============================
// PASSO 1: instale dependência
// npm install vite-plugin-pwa
// =============================

// =============================
// vite.config.js
// =============================
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['icon-192.png', 'icon-512.png'],
      manifest: {
        name: 'Meu Objetivo - Perfume Luxury',
        short_name: 'Objetivo',
        start_url: '/',
        display: 'standalone',
        background_color: '#f8fafc',
        theme_color: '#4f46e5',
        icons: [
          {
            src: '/icon-192.png',
            sizes: '192x192',
            type: 'image/png'
          },
          {
            src: '/icon-512.png',
            sizes: '512x512',
            type: 'image/png'
          }
        ]
      }
    })
  ]
})

// =============================
// App.jsx (ATUALIZADO)
// =============================

import React, { useState, useMemo, useEffect } from 'react'; 
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area 
} from 'recharts';
import { 
  Wallet, Target, TrendingUp, Clock, CheckCircle2,
  Smartphone, Download, Share
} from 'lucide-react';

const App = () => {
  const RENDA_MENSAL = 330;
  const PRECO_PERFUME = 700;
  
  const [poupancaMensal, setPoupancaMensal] = useState(66);
  const [installPrompt, setInstallPrompt] = useState(null);
  const [showInstallTip, setShowInstallTip] = useState(false);

  const progressoAtual = 0;

  // Capturar evento de instalação
  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setInstallPrompt(e);
      setShowInstallTip(true);
    });
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    if (choice.outcome === 'accepted') {
      setInstallPrompt(null);
    }
  };

  const dadosEstrategia = useMemo(() => {
    const meses = Math.ceil(PRECO_PERFUME / poupancaMensal);
    const dados = [];
    for (let i = 0; i <= meses; i++) {
      const acumulado = Math.min(i * poupancaMensal, PRECO_PERFUME);
      dados.push({
        mes: `Mês ${i}`,
        valor: acumulado,
        meta: PRECO_PERFUME
      });
    }
    return { dados, totalMeses: meses };
  }, [poupancaMensal]);

  const percentualRenda = ((poupancaMensal / RENDA_MENSAL) * 100).toFixed(1);
  const percentualConcluido = ((progressoAtual / PRECO_PERFUME) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 pb-20">

      {showInstallTip && (
        <div className="fixed top-4 left-4 right-4 z-50 bg-indigo-600 text-white p-4 rounded-xl shadow-2xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-bold flex items-center gap-2 text-sm">
                <Smartphone size={18} /> Instalar App
              </p>
              <p className="text-xs opacity-90 mt-1">
                Adicione este app à sua tela inicial.
              </p>
            </div>
            <button onClick={handleInstall} className="bg-white text-indigo-600 px-3 py-1 rounded-lg font-bold text-xs">
              Instalar
            </button>
          </div>
        </div>
      )}

      <div className="max-w-md mx-auto p-4 space-y-4">
        
        <header className="flex justify-between items-center py-4">
          <div>
            <span className="text-xs font-bold text-indigo-600 uppercase">Meu Objetivo</span>
            <h1 className="text-xl font-black">Perfume Luxury</h1>
          </div>
        </header>

        <div className="bg-white rounded-3xl p-6">
          <p className="text-3xl font-black">R$ {(PRECO_PERFUME - progressoAtual).toFixed(2)}</p>
          <div className="w-full h-3 bg-slate-100 rounded-full mt-3">
            <div className="h-full bg-indigo-600" style={{ width: `${percentualConcluido}%` }}></div>
          </div>
        </div>

        <div className="bg-indigo-50 rounded-3xl p-6">
          <h3 className="font-bold">Poupança</h3>
          <input 
            type="range" 
            min="33" 
            max="165"
            value={poupancaMensal}
            onChange={(e) => setPoupancaMensal(Number(e.target.value))}
            className="w-full mt-4"
          />
          <p className="text-xs mt-2">{percentualRenda}% da renda</p>
        </div>

        <div className="bg-white rounded-3xl p-4 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={dadosEstrategia.dados}>
              <XAxis dataKey="mes" hide />
              <YAxis hide />
              <Tooltip />
              <Area type="monotone" dataKey="valor" stroke="#4f46e5" fill="#4f46e5" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white p-4 rounded-3xl text-center">
            <Clock className="mx-auto" />
            <p>{dadosEstrategia.totalMeses} meses</p>
          </div>
          <div className="bg-white p-4 rounded-3xl text-center">
            <TrendingUp className="mx-auto" />
            <p>R$ {(poupancaMensal/30).toFixed(2)}/dia</p>
          </div>
        </div>

        <div className="bg-slate-900 text-white p-6 rounded-3xl">
          <h3 className="font-bold flex items-center gap-2">
            <CheckCircle2 size={18} /> Dica
          </h3>
          <p className="text-sm mt-2">
            Ganhos extras aceleram muito sua meta.
          </p>
        </div>

      </div>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3">
        <Target />
        <Wallet />
        <Share />
      </nav>
    </div>
  );
};

export default App;

// =============================
// IMPORTANTE
// =============================
// 1. Coloque os ícones em /public:
// - icon-192.png
// - icon-512.png
//
// 2. Rode:
// npm run build
// npm run preview
//
// 3. Hospede na Vercel
//
// PRONTO: app instalável 🎉
