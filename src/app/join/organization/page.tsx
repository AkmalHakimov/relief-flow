'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Radio } from 'lucide-react';
import { OnboardingShell } from '@/components/ui/OnboardingShell';
import { Label, Input, Select, Textarea, Checkbox } from '@/components/ui/FormField';

const SERVICE_OPTIONS = [
  { id: 'shelter',       label: 'Emergency Shelter',       description: 'Operate or manage displacement centres' },
  { id: 'food',          label: 'Food Distribution',       description: 'Meals, rations, or nutrition programmes' },
  { id: 'medical',       label: 'Medical / Health',        description: 'First aid, clinics, or mental health support' },
  { id: 'water',         label: 'Water & Sanitation',      description: 'Clean water supply and hygiene kits' },
  { id: 'transport',     label: 'Transportation',          description: 'Evacuation corridors and convoy operations' },
  { id: 'coordination',  label: 'Response Coordination',   description: 'Command, logistics, or communications' },
  { id: 'protection',    label: 'Protection Services',     description: 'Child protection, GBV response, legal aid' },
  { id: 'information',   label: 'Information Management',  description: 'Situation reporting, 4Ws, needs assessments' },
];

export default function ResponseCoordinatorPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [services, setServices] = useState<Set<string>>(new Set());
  const [verified, setVerified] = useState(false);

  const toggle = (id: string) => {
    setServices((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!verified) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 900));
    router.push('/?role=coordinator');
  };

  return (
    <OnboardingShell
      title="Response Coordinator"
      subtitle="Connect your organization to the coordination network to manage incoming needs, monitor active providers, and direct field operations."
      icon={<Radio className="w-7 h-7" />}
      iconColor="#A78BFA"
      iconBg="#A78BFA20"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Organization */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Organization
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="orgName" required>Organization Name</Label>
              <Input id="orgName" type="text" placeholder="e.g. OCHA DRC, MSF, Save the Children" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="orgType" required>Organization Type</Label>
                <Select id="orgType" required>
                  <option value="">Select type</option>
                  <option>UN Agency</option>
                  <option>International NGO</option>
                  <option>National NGO</option>
                  <option>Government / Civil Protection</option>
                  <option>Cluster Lead Agency</option>
                  <option>Other</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="cluster">Cluster / Sector</Label>
                <Select id="cluster">
                  <option value="">Select</option>
                  <option>Health</option>
                  <option>Nutrition</option>
                  <option>Shelter / NFI</option>
                  <option>WASH</option>
                  <option>Food Security</option>
                  <option>Protection</option>
                  <option>Logistics</option>
                  <option>Emergency Telecommunications</option>
                  <option>Education</option>
                  <option>CCCM</option>
                  <option>Multi-Sector</option>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="orgWebsite">Website / ReliefWeb Profile</Label>
              <Input id="orgWebsite" type="url" placeholder="https://..." />
            </div>
            <div>
              <Label htmlFor="orgAddress" required>Operational Base — Kinshasa</Label>
              <Input id="orgAddress" type="text" placeholder="Avenue, Commune, Kinshasa" required />
            </div>
            <div>
              <Label htmlFor="orgMandate" required>Mandate / Mission</Label>
              <Textarea
                id="orgMandate"
                rows={2}
                required
                placeholder="Brief description of your organization's mandate and current operational focus in DRC…"
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Primary contact */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Designated Focal Point
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="pFirst" required>First Name</Label>
                <Input id="pFirst" type="text" placeholder="Maria" required />
              </div>
              <div>
                <Label htmlFor="pLast" required>Last Name</Label>
                <Input id="pLast" type="text" placeholder="Santos" required />
              </div>
            </div>
            <div>
              <Label htmlFor="pTitle">Title / Role</Label>
              <Input id="pTitle" type="text" placeholder="Emergency Response Manager" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="pEmail" required>Email</Label>
                <Input id="pEmail" type="email" placeholder="m.santos@org.org" required />
              </div>
              <div>
                <Label htmlFor="pPhone" required>Phone (24h reachable)</Label>
                <Input id="pPhone" type="tel" placeholder="+243 99 000 0000" required />
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Services */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Areas of Response
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {SERVICE_OPTIONS.map((opt) => (
              <Checkbox
                key={opt.id}
                id={`svc-${opt.id}`}
                label={opt.label}
                description={opt.description}
                checked={services.has(opt.id)}
                onChange={() => toggle(opt.id)}
              />
            ))}
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Operational capacity */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Operational Capacity
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="fieldStaff">Field Staff</Label>
              <Select id="fieldStaff">
                <option value="">Select range</option>
                <option>1–10</option>
                <option>11–50</option>
                <option>51–200</option>
                <option>200+</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="coverage">Geographic Coverage</Label>
              <Select id="coverage">
                <option value="">Select</option>
                <option>Single commune</option>
                <option>Kinshasa city</option>
                <option>Kinshasa province</option>
                <option>National</option>
                <option>Regional / Multi-country</option>
              </Select>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Authorization */}
        <div className="bg-violet-500/[0.06] border border-violet-500/20 rounded-lg p-4">
          <Checkbox
            id="verify"
            label="I confirm this information is accurate and I am authorized to register this organization in the coordination network"
            description="Unverified registrations may be removed. OCHA will validate your listing within 4 hours during active operations."
            checked={verified}
            onChange={setVerified}
          />
        </div>

        <button
          type="submit"
          disabled={submitting || !verified}
          className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-orange-500/90 hover:bg-orange-500 disabled:opacity-50 disabled:cursor-not-allowed text-white text-[14px] font-semibold transition-all"
        >
          {submitting ? (
            <>
              <span className="w-4 h-4 rounded-full border-2 border-white/30 border-t-white animate-spin" />
              Connecting to network…
            </>
          ) : (
            'Register as Response Coordinator'
          )}
        </button>
      </form>
    </OnboardingShell>
  );
}
