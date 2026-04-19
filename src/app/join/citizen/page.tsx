'use client';

import { useState } from 'react';
import { User, CheckCircle } from 'lucide-react';
import { OnboardingShell } from '@/components/ui/OnboardingShell';
import { Label, Input, Select, Textarea, Checkbox } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';

const SKILL_OPTIONS = [
  { id: 'first-aid', label: 'First Aid / CPR', description: 'Certified or trained in first aid' },
  { id: 'translation', label: 'Translation', description: 'Fluent in 2+ languages' },
  { id: 'driving', label: 'Driving / Transport', description: 'Can drive people or supplies' },
  { id: 'cooking', label: 'Food Preparation', description: 'Can help prepare or distribute meals' },
  { id: 'medical', label: 'Medical Professional', description: 'Doctor, nurse, or paramedic' },
  { id: 'coordination', label: 'Logistics / Coordination', description: 'Experience with organizing relief efforts' },
];

export default function CitizenOnboardingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [skills, setSkills] = useState<Set<string>>(new Set());

  const toggleSkill = (id: string) => {
    setSkills((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  if (submitted) {
    return (
      <div className="flex-1 overflow-y-auto flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-emerald-500/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-emerald-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">You&apos;re registered!</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Thanks for signing up as a volunteer. Our team will review your profile and match you
            with nearby needs. You&apos;ll receive an email confirmation shortly.
          </p>
          <Button variant="primary" className="mt-6" onClick={() => (window.location.href = '/')}>
            Back to Map
          </Button>
        </div>
      </div>
    );
  }

  return (
    <OnboardingShell
      title="Citizen Volunteer Registration"
      subtitle="Tell us about yourself so we can match you with the right volunteer opportunities near you."
      icon={<User className="w-7 h-7" />}
      iconColor="#3B82F6"
      iconBg="#3B82F620"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-6"
      >
        {/* Personal info */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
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
            <Input id="phone" type="tel" placeholder="(510) 555-0100" />
          </div>
          <div className="mt-4">
            <Label htmlFor="zip" required>ZIP Code</Label>
            <Input id="zip" type="text" placeholder="94804" maxLength={5} required />
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Availability */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            Availability
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="availability" required>When can you help?</Label>
              <Select id="availability" required>
                <option value="">Select availability</option>
                <option>Weekday daytime</option>
                <option>Weekday evenings</option>
                <option>Weekends</option>
                <option>Flexible / On-call</option>
                <option>Nights only</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="hours">Hours per week</Label>
              <Select id="hours">
                <option value="">Select hours</option>
                <option>1–5 hours</option>
                <option>5–10 hours</option>
                <option>10–20 hours</option>
                <option>20+ hours</option>
                <option>As needed</option>
              </Select>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Skills */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            Skills &amp; Capabilities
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

        {/* Additional info */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            Additional Notes
          </h3>
          <Label htmlFor="notes">Anything else we should know?</Label>
          <Textarea
            id="notes"
            rows={3}
            placeholder="E.g., I have a truck for hauling supplies, I speak Cantonese, I'm a licensed nurse..."
          />
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Register as Volunteer
        </Button>
      </form>
    </OnboardingShell>
  );
}
