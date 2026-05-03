'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Check, ChevronRight, ChevronLeft, Eye, EyeOff, Plus, Trash2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import type { FitnessGoal, ExperienceLevel } from '@/types';
import { GOAL_LABELS, EXPERIENCE_LABELS } from '@/lib/utils';

interface ObjectiveForm {
  title: string;
  description: string;
  targetDate: string;
}

interface FormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  fitnessGoals: FitnessGoal[];
  experienceLevel: ExperienceLevel;
  objectives: ObjectiveForm[];
}

const ALL_GOALS: FitnessGoal[] = ['lose_weight', 'gain_muscle', 'endurance', 'flexibility', 'general_health'];
const GOAL_ICONS: Record<string, string> = {
  lose_weight: '🔥',
  gain_muscle: '💪',
  endurance: '🏃',
  flexibility: '🧘',
  general_health: '❤️',
};

export default function RegisterForm() {
  const router = useRouter();
  const { register } = useAuth();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPwd, setShowPwd] = useState(false);

  const [form, setForm] = useState<FormData>({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    fitnessGoals: [],
    experienceLevel: 'beginner',
    objectives: [],
  });

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
    setError('');
  }

  function toggleGoal(goal: FitnessGoal) {
    const has = form.fitnessGoals.includes(goal);
    update('fitnessGoals', has ? form.fitnessGoals.filter((g) => g !== goal) : [...form.fitnessGoals, goal]);
  }

  function addObjective() {
    if (form.objectives.length >= 3) return;
    update('objectives', [...form.objectives, { title: '', description: '', targetDate: '' }]);
  }

  function updateObjective(i: number, field: keyof ObjectiveForm, value: string) {
    const updated = form.objectives.map((o, idx) => idx === i ? { ...o, [field]: value } : o);
    update('objectives', updated);
  }

  function removeObjective(i: number) {
    update('objectives', form.objectives.filter((_, idx) => idx !== i));
  }

  function validateStep1(): string | null {
    if (!form.name.trim()) return 'El nombre es obligatorio.';
    if (!form.email.trim()) return 'El email es obligatorio.';
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Email inválido.';
    if (form.password.length < 6) return 'La contraseña debe tener al menos 6 caracteres.';
    if (form.password !== form.confirmPassword) return 'Las contraseñas no coinciden.';
    return null;
  }

  function validateStep2(): string | null {
    if (form.fitnessGoals.length === 0) return 'Selecciona al menos un objetivo.';
    return null;
  }

  function nextStep() {
    let err: string | null = null;
    if (step === 1) err = validateStep1();
    if (step === 2) err = validateStep2();
    if (err) { setError(err); return; }
    setError('');
    setStep((s) => s + 1);
  }

  async function handleSubmit() {
    setError('');
    setLoading(true);
    const result = register({
      name: form.name,
      email: form.email,
      password: form.password,
      fitnessGoals: form.fitnessGoals,
      experienceLevel: form.experienceLevel,
      objectives: form.objectives
        .filter((o) => o.title.trim())
        .map((o) => ({ title: o.title, description: o.description, targetDate: o.targetDate })),
    });
    setLoading(false);
    if (result.success) {
      router.push('/feed');
    } else {
      setError(result.error ?? 'Error al crear la cuenta.');
      setStep(1);
    }
  }

  const steps = ['Cuenta', 'Objetivos', 'Metas personales', 'Confirmación'];

  return (
    <div>
      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-8">
        {steps.map((s, i) => (
          <React.Fragment key={s}>
            <div className="flex flex-col items-center gap-1">
              <div className={`h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold transition-all
                ${i + 1 < step ? 'bg-green-500 text-white' : i + 1 === step ? 'bg-orange-500 text-white shadow-glow-orange' : 'bg-gym-border text-zinc-500'}`}>
                {i + 1 < step ? <Check size={14} /> : i + 1}
              </div>
              <span className={`text-[10px] hidden sm:block ${i + 1 === step ? 'text-orange-400' : 'text-zinc-600'}`}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`flex-1 h-0.5 mx-1 mb-4 transition-all ${i + 1 < step ? 'bg-green-500' : 'bg-gym-border'}`} />
            )}
          </React.Fragment>
        ))}
      </div>

      {/* Step 1: Account */}
      {step === 1 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">Crea tu cuenta</h3>
          <Input label="Nombre completo" type="text" placeholder="Tu nombre" value={form.name} onChange={(e) => update('name', e.target.value)} required />
          <Input label="Email" type="email" placeholder="tu@email.com" value={form.email} onChange={(e) => update('email', e.target.value)} required />
          <div className="relative">
            <Input label="Contraseña" type={showPwd ? 'text' : 'password'} placeholder="Mínimo 6 caracteres" value={form.password} onChange={(e) => update('password', e.target.value)} required />
            <button type="button" onClick={() => setShowPwd(!showPwd)} className="absolute right-3 bottom-2.5 text-zinc-500 hover:text-zinc-300 transition-colors">
              {showPwd ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <Input label="Confirmar contraseña" type="password" placeholder="Repite la contraseña" value={form.confirmPassword} onChange={(e) => update('confirmPassword', e.target.value)} required />
        </div>
      )}

      {/* Step 2: Fitness profile */}
      {step === 2 && (
        <div className="space-y-6">
          <h3 className="text-lg font-bold text-white">Tu perfil fitness</h3>
          <div>
            <p className="text-sm font-medium text-zinc-300 mb-3">¿Cuáles son tus objetivos? (elige todos los que apliquen)</p>
            <div className="grid grid-cols-1 gap-2">
              {ALL_GOALS.map((goal) => {
                const selected = form.fitnessGoals.includes(goal);
                return (
                  <button
                    key={goal}
                    type="button"
                    onClick={() => toggleGoal(goal)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl border text-left transition-all
                      ${selected ? 'border-orange-500 bg-orange-500/10 text-orange-400' : 'border-gym-border bg-gym-elevated text-zinc-400 hover:border-zinc-500 hover:text-white'}`}
                  >
                    <span className="text-xl">{GOAL_ICONS[goal]}</span>
                    <span className="text-sm font-medium">{GOAL_LABELS[goal]}</span>
                    {selected && <Check size={16} className="ml-auto" />}
                  </button>
                );
              })}
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-zinc-300 mb-3">Nivel de experiencia</p>
            <div className="grid grid-cols-3 gap-2">
              {(['beginner', 'intermediate', 'advanced'] as ExperienceLevel[]).map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => update('experienceLevel', level)}
                  className={`py-3 rounded-xl border text-sm font-medium transition-all
                    ${form.experienceLevel === level ? 'border-orange-500 bg-orange-500/10 text-orange-400' : 'border-gym-border bg-gym-elevated text-zinc-400 hover:border-zinc-500'}`}
                >
                  {EXPERIENCE_LABELS[level]}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Step 3: Objectives */}
      {step === 3 && (
        <div className="space-y-4">
          <div>
            <h3 className="text-lg font-bold text-white">Metas personales</h3>
            <p className="text-sm text-zinc-500 mt-1">Opcional. Añade hasta 3 metas concretas con fecha objetivo.</p>
          </div>
          {form.objectives.map((obj, i) => (
            <div key={i} className="rounded-xl border border-gym-border bg-gym-elevated p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-orange-400 uppercase tracking-wider">Meta {i + 1}</span>
                <button type="button" onClick={() => removeObjective(i)} className="text-zinc-500 hover:text-red-400 transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
              <Input placeholder="Ej: Correr 10km sin parar" value={obj.title} onChange={(e) => updateObjective(i, 'title', e.target.value)} />
              <Input placeholder="Descripción (opcional)" value={obj.description} onChange={(e) => updateObjective(i, 'description', e.target.value)} />
              <Input type="date" label="Fecha objetivo" value={obj.targetDate} onChange={(e) => updateObjective(i, 'targetDate', e.target.value)} />
            </div>
          ))}
          {form.objectives.length < 3 && (
            <button
              type="button"
              onClick={addObjective}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-dashed border-zinc-600 text-sm text-zinc-500 hover:border-orange-500 hover:text-orange-400 transition-colors"
            >
              <Plus size={16} />
              Añadir meta
            </button>
          )}
        </div>
      )}

      {/* Step 4: Review */}
      {step === 4 && (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-white">¡Todo listo!</h3>
          <div className="rounded-xl border border-gym-border bg-gym-elevated p-4 space-y-2">
            <p className="text-sm text-zinc-300"><span className="text-zinc-500">Nombre:</span> {form.name}</p>
            <p className="text-sm text-zinc-300"><span className="text-zinc-500">Email:</span> {form.email}</p>
            <p className="text-sm text-zinc-300"><span className="text-zinc-500">Nivel:</span> {EXPERIENCE_LABELS[form.experienceLevel]}</p>
            <p className="text-sm text-zinc-300"><span className="text-zinc-500">Objetivos:</span> {form.fitnessGoals.map((g) => GOAL_LABELS[g]).join(', ')}</p>
            {form.objectives.filter((o) => o.title).length > 0 && (
              <p className="text-sm text-zinc-300"><span className="text-zinc-500">Metas:</span> {form.objectives.filter((o) => o.title).map((o) => o.title).join(', ')}</p>
            )}
          </div>
          <p className="text-xs text-zinc-600 text-center">Podrás editar todos estos datos desde tu perfil en cualquier momento.</p>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="mt-4 rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-3 text-sm text-red-400">{error}</div>
      )}

      {/* Navigation */}
      <div className={`flex mt-6 gap-3 ${step > 1 ? 'justify-between' : 'justify-end'}`}>
        {step > 1 && (
          <Button type="button" variant="ghost" onClick={() => setStep((s) => s - 1)}>
            <ChevronLeft size={16} /> Atrás
          </Button>
        )}
        {step < 4 ? (
          <Button type="button" variant="primary" onClick={nextStep}>
            Siguiente <ChevronRight size={16} />
          </Button>
        ) : (
          <Button type="button" variant="primary" size="lg" loading={loading} onClick={handleSubmit}>
            Crear mi cuenta
          </Button>
        )}
      </div>

      <p className="text-center text-sm text-zinc-500 mt-4">
        ¿Ya tienes cuenta?{' '}
        <Link href="/auth/login" className="text-orange-400 hover:text-orange-300 font-medium transition-colors">Inicia sesión</Link>
      </p>
    </div>
  );
}
