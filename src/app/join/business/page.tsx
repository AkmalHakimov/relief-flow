'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Package } from 'lucide-react';
import { OnboardingShell } from '@/components/ui/OnboardingShell';
import { Label, Input, Select, Textarea, Checkbox } from '@/components/ui/FormField';

const RESOURCE_OPTIONS = [
  { id: 'space',     label: 'Physical Space',       description: 'Warehouse, parking lot, or staging area' },
  { id: 'supplies',  label: 'Supplies / Inventory',  description: 'Food, water, clothing, tools, hygiene kits' },
  { id: 'services',  label: 'Professional Services', description: 'Medical, legal, construction, logistics' },
  { id: 'vehicles',  label: 'Vehicles / Transport',  description: 'Trucks, vans, refrigerated units' },
  { id: 'funding',   label: 'Financial Support',     description: 'Direct donation or in-kind grant' },
  { id: 'staff',     label: 'Staff Hours',           description: 'Employees available for field deployment' },
];

export default function ResourceProviderPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [resources, setResources] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setResources((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 800));
    router.push('/?role=provider');
  };

  return (
    <OnboardingShell
      title="Resource Provider"
      subtitle="Register your organization to list available resources, manage capacity, and coordinate directly with field teams and response coordinators."
      icon={<Package className="w-7 h-7" />}
      iconColor="#F5A524"
      iconBg="#F5A52420"
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Organization info */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Organization
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="orgName" required>Organization Name</Label>
              <Input id="orgName" type="text" placeholder="e.g. Kinshasa Logistics Cooperative" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="orgType" required>Organization Type</Label>
                <Select id="orgType" required>
                  <option value="">Select type</option>
                  <option>Private Business</option>
                  <option>NGO / Nonprofit</option>
                  <option>Faith-based Organization</option>
                  <option>Community Group</option>
                  <option>Government Entity</option>
                  <option>Other</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="staffCount">Staff / Members</Label>
                <Select id="staffCount">
                  <option value="">Select range</option>
                  <option>1–10</option>
                  <option>11–50</option>
                  <option>51–200</option>
                  <option>200+</option>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="address" required>Physical Location</Label>
              <Input id="address" type="text" placeholder="Avenue, Commune, Kinshasa" required />
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Point of contact */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Point of Contact
          </h3>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contactFirst" required>First Name</Label>
                <Input id="contactFirst" type="text" placeholder="Alex" required />
              </div>
              <div>
                <Label htmlFor="contactLast" required>Last Name</Label>
                <Input id="contactLast" type="text" placeholder="Kim" required />
              </div>
            </div>
            <div>
              <Label htmlFor="contactEmail" required>Email</Label>
              <Input id="contactEmail" type="email" placeholder="contact@org.cd" required />
            </div>
            <div>
              <Label htmlFor="contactPhone" required>Phone</Label>
              <Input id="contactPhone" type="tel" placeholder="+243 99 000 0000" required />
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* What can be provided */}
        <div>
          <h3 className="text-[11px] font-semibold text-gray-500 uppercase tracking-widest mb-4">
            Resources Available
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {RESOURCE_OPTIONS.map((opt) => (
              <Checkbox
                key={opt.id}
                id={opt.id}
                label={opt.label}
                description={opt.description}
                checked={resources.has(opt.id)}
                onChange={() => toggle(opt.id)}
              />
            ))}
          </div>
        </div>

        <div className="h-px bg-white/8" />

        <div>
          <Label htmlFor="details">Describe what you can provide</Label>
          <Textarea
            id="details"
            rows={3}
            placeholder="e.g. 300 m² warehouse near Masina market, available immediately; 2 refrigerated trucks; 500 water containers…"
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
              Registering…
            </>
          ) : (
            'Register as Resource Provider'
          )}
        </button>
      </form>
    </OnboardingShell>
  );
}
