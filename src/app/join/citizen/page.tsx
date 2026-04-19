'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Users } from 'lucide-react';
import { OnboardingShell } from '@/components/ui/OnboardingShell';
import { Label, Input, Select, Textarea, Checkbox } from '@/components/ui/FormField';

const SKILL_OPTIONS = [
  { id: 'first-aid',    label: 'First Aid / CPR',          description: 'Certified or trained in first aid' },
  { id: 'translation',  label: 'Translation',              description: 'Fluent in two or more languages' },
  { id: 'driving',      label: 'Driving / Transport',      description: 'Can move people or supplies' },
  { id: 'cooking',      label: 'Food Preparation',         description: 'Can help prepare or distribute meals' },
  { id: 'medical',      label: 'Medical Professional',     description: 'Doctor, nurse, or paramedic' },
  { id: 'coordination', label: 'Logistics / Coordination', description: 'Experience organizing relief efforts' },
];

export default function CommunityMemberPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [skills, setSkills] = useState<Set<string>>(new Set());

  const toggleSkill = (id: string) => {
    setSkills((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    // Simulate network round-trip
    await new Promise((r) => setTimeout(r, 800));
    router.push('/?role=community');
  };

  return (
    <OnboardingShell
      title="Community Member"
      subtitle="Register to receive real-time access to verified relief sites, safety updates, and resource availability in your area."
      icon={<Users className="w-7 h-7" />}
      iconColor="#4F87FF"
      iconBg="#4F87FF20"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal info */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Personal Information
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName" required>First Name</Label>
              <Input id="firstName" type="text" placeholder="Jane" required />
            </div>
            <div>
              <Label htmlFor="lastName" required>Last Name</Label>
              <Input id="lastName" type="text" placeholder="Doe" required />
            </div>
          </div>
          <div className="mt-4">
            <Label htmlFor="email" required>Email Address</Label>
            <Input id="email" type="email" placeholder="jane@example.com" required />
          </div>
          <div className="mt-4">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" placeholder="+243 81 000 0000" />
          </div>
          <div className="mt-4">
            <Label htmlFor="area" required>Neighborhood / Commune</Label>
            <Input id="area" type="text" placeholder="e.g. Kimbanseke, Masina, Ndjili" required />
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Situation */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Your Situation
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="situation" required>Current Status</Label>
              <Select id="situation" required>
                <option value="">Select</option>
                <option>Displaced — seeking shelter</option>
                <option>Sheltered — need supplies</option>
                <option>Safe — available to help</option>
                <option>Prefer not to say</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="household">Household Size</Label>
              <Select id="household">
                <option value="">Select</option>
                <option>1 person</option>
                <option>2–4 people</option>
                <option>5–10 people</option>
                <option>10+ people</option>
              </Select>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Skills */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Skills Available to Contribute
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SKILL_OPTIONS.map((skill) => (
              <Checkbox
                key={skill.id}
                id={skill.id}
                label={skill.label}
                description={skill.description}
                checked={skills.has(skill.id)}
                onChange={() => toggleSkill(skill.id)}
              />
            ))}
          </div>
        </div>

        <div className="h-px bg-white/8" />

        <div>
          <Label htmlFor="notes">Additional Context</Label>
          <Textarea
            id="notes"
            rows={3}
            placeholder="Anything relevant — languages spoken, specific needs, mobility constraints..."
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-orange-500/90 hover:bg-orange-500 disabled:opacity-60 disabled:cursor-not-allowed text-white text-[14px] font-semibold transition-all"
        >
          {submitting ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Connecting…
            </>
          ) : (
            'Register as Community Member'
          )}
        </button>
      </form>
    </OnboardingShell>
  );
}
