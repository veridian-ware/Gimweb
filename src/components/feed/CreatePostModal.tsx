'use client';

import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Textarea from '@/components/ui/Textarea';
import Input from '@/components/ui/Input';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { useApp } from '@/context/AppContext';
import { useAuth } from '@/context/AuthContext';
import type { PostCategory } from '@/types';
import { CATEGORY_LABELS, CATEGORY_COLORS } from '@/lib/utils';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const categories: PostCategory[] = ['achievements', 'tips', 'motivation', 'nutrition'];

export default function CreatePostModal({ isOpen, onClose }: Props) {
  const { currentUser } = useAuth();
  const { createPost, addToast } = useApp();
  const [text, setText] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState<PostCategory>('motivation');
  const [showImageInput, setShowImageInput] = useState(false);

  function handleSubmit() {
    if (!text.trim() || !currentUser) return;
    createPost({
      authorId: currentUser.id,
      authorName: currentUser.name,
      authorAvatarUrl: currentUser.avatarUrl,
      category,
      text: text.trim(),
      imageUrl: imageUrl.trim() || undefined,
    });
    addToast({ type: 'success', message: '¡Publicación creada!' });
    setText('');
    setImageUrl('');
    setShowImageInput(false);
    setCategory('motivation');
    onClose();
  }

  if (!currentUser) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Nueva publicación" size="lg">
      <div className="p-6 space-y-4">
        <div className="flex items-center gap-3">
          <Avatar src={currentUser.avatarUrl} name={currentUser.name} size="md" />
          <div>
            <p className="text-sm font-semibold text-white">{currentUser.name}</p>
            <p className="text-xs text-zinc-500">Publicar en la comunidad</p>
          </div>
        </div>

        {/* Category */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`transition-all ${category === cat ? '' : 'opacity-50 hover:opacity-80'}`}
            >
              <Badge className={CATEGORY_COLORS[cat]}>{CATEGORY_LABELS[cat]}</Badge>
            </button>
          ))}
        </div>

        <Textarea
          placeholder={`¿Qué quieres compartir con la comunidad, ${currentUser.name.split(' ')[0]}?`}
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={5}
        />

        {showImageInput && (
          <Input
            placeholder="URL de imagen (https://...)"
            type="url"
            value={imageUrl}
            onChange={(e) => setImageUrl(e.target.value)}
          />
        )}

        {imageUrl && !showImageInput && null}

        <div className="flex items-center justify-between">
          <button
            onClick={() => setShowImageInput(!showImageInput)}
            className={`flex items-center gap-2 text-sm transition-colors ${showImageInput ? 'text-orange-400' : 'text-zinc-500 hover:text-zinc-300'}`}
          >
            <ImageIcon size={16} />
            Añadir imagen
          </button>

          <div className="flex gap-2">
            <Button variant="ghost" onClick={onClose}>Cancelar</Button>
            <Button variant="primary" onClick={handleSubmit} disabled={!text.trim()}>
              Publicar
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
