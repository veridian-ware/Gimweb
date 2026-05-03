'use client';

import React, { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Textarea from '@/components/ui/Textarea';
import type { Trainer } from '@/types';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';

interface Props {
  trainer: Trainer;
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ trainer, isOpen, onClose }: Props) {
  const { addToast } = useApp();
  const { currentUser } = useAuth();
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  function handleSend() {
    if (!message.trim()) return;
    setSent(true);
    addToast({ type: 'success', message: `Mensaje enviado a ${trainer.name}. Te contactará pronto.` });
    setTimeout(() => { setSent(false); setMessage(''); onClose(); }, 1500);
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Contactar a ${trainer.name}`} size="md">
      <div className="p-6 space-y-4">
        {sent ? (
          <div className="text-center py-8">
            <div className="text-4xl mb-3">✅</div>
            <p className="text-white font-semibold">¡Mensaje enviado!</p>
            <p className="text-sm text-zinc-400 mt-1">{trainer.name} se pondrá en contacto contigo pronto.</p>
          </div>
        ) : (
          <>
            <div className="rounded-xl bg-gym-elevated border border-gym-border p-4">
              <p className="text-xs text-zinc-500 mb-1">Trainer</p>
              <p className="text-sm font-semibold text-white">{trainer.name}</p>
              <p className="text-xs text-orange-400 mt-0.5">${trainer.pricePerHour}/hora</p>
            </div>
            <Input
              label="Tu nombre"
              value={currentUser?.name ?? ''}
              readOnly
              className="opacity-70"
            />
            <Input
              label="Tu email"
              value={currentUser?.email ?? ''}
              readOnly
              className="opacity-70"
            />
            <Textarea
              label="Mensaje"
              placeholder={`Hola ${trainer.name.split(' ')[0]}, me interesa trabajar contigo porque...`}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={4}
            />
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" onClick={onClose}>Cancelar</Button>
              <Button variant="primary" onClick={handleSend} disabled={!message.trim()}>
                Enviar mensaje
              </Button>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
