'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useApp } from '../../context/AppContext';
import Sidebar from '../../components/Sidebar';

export default function ClientProfile() {
  const { id } = useParams();
  const { clients, startInvestment } = useApp();
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const client = clients.find(c => c.id === id);

  if (!client) return <div>Client not found</div>;

  const handleValidate = () => {
    setLoading(true);
    setTimeout(() => {
      startInvestment(client.id);
      router.push(`/investment/${client.id}`);
    }, 3000);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <h1 className="text-3xl font-bold mb-8">Profil Client</h1>

        <div className="bg-gray-800 p-6 rounded-lg">
          <div className="flex">
            <div className="mr-6">
              {client.photo && (
                <img src={client.photo} alt={client.name} className="w-32 h-32 rounded-full" />
              )}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-semibold mb-4">{client.name}</h2>
              <p><strong>ID:</strong> {client.id}</p>
              <p><strong>Pays:</strong> {client.country}</p>
              <p><strong>Téléphone:</strong> {client.phone}</p>
              <p><strong>Email:</strong> {client.email}</p>
              <p><strong>Niveau:</strong> {client.level}</p>
              <p><strong>Investissement:</strong> ${client.investmentAmount}</p>
              <p><strong>Profit:</strong> ${client.profit}</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">QR Code</h3>
            <div className="bg-white p-4 inline-block rounded">
              <p className="text-black">{client.qrCode}</p>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-2">Code-barres</h3>
            <div className="bg-white p-4 inline-block rounded">
              <p className="text-black">{client.barcode}</p>
            </div>
          </div>

          <div className="mt-6">
            {loading ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                className="inline-block w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full"
              ></motion.div>
            ) : (
              <button onClick={handleValidate} className="btn-primary">
                Valider le numéro
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}