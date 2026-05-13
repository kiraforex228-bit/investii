'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useApp } from '../context/AppContext';
import Sidebar from '../components/Sidebar';

export default function Clients() {
  const { clients, addClient } = useApp();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    country: '',
    phone: '',
    email: '',
    photo: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setFormData({ ...formData, photo: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addClient(formData);
    setFormData({ name: '', country: '', phone: '', email: '', photo: '' });
    setShowForm(false);
  };

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Clients</h1>
          <button onClick={() => setShowForm(!showForm)} className="btn-primary">
            {showForm ? 'Annuler' : 'Ajouter Client'}
          </button>
        </div>

        {showForm && (
          <div className="bg-gray-800 p-6 rounded-lg mb-8">
            <h2 className="text-xl font-semibold mb-4">Nouveau Client</h2>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Nom complet"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg"
                  required
                />
                <input
                  type="text"
                  name="country"
                  placeholder="Pays"
                  value={formData.country}
                  onChange={handleInputChange}
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg"
                  required
                />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Numéro de téléphone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg"
                  required
                />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="px-3 py-2 bg-gray-700 text-white rounded-lg"
                  required
                />
              </div>
              <button type="submit" className="btn-success mt-4">Inscrire</button>
            </form>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {clients.map((client) => (
            <div key={client.id} className="bg-gray-800 p-6 rounded-lg">
              {client.photo && (
                <img src={client.photo} alt={client.name} className="w-16 h-16 rounded-full mb-4" />
              )}
              <h3 className="text-lg font-semibold">{client.name}</h3>
              <p className="text-gray-400">{client.email}</p>
              <p className="text-gray-400">{client.country}</p>
              <Link href={`/client/${client.id}`} legacyBehavior>
                <a className="btn-primary mt-4 inline-block">
                  Voir Profil
                </a>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}