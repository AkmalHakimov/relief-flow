'use client';

import { useState } from 'react';
import { Building2, CheckCircle } from 'lucide-react';
import { OnboardingShell } from '@/components/ui/OnboardingShell';
import { Label, Input, Select, Textarea, Checkbox } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';

const CONTRIBUTION_OPTIONS = [
  { id: 'space', label: 'Physical Space', description: 'Parking lot, warehouse, store for staging' },
  { id: 'supplies', label: 'Supplies / Inventory', description: 'Food, water, clothing, tools' },
  { id: 'services', label: 'Professional Services', description: 'Legal, medical, construction, etc.' },
  { id: 'vehicles', label: 'Vehicles / Transport', description: 'Trucks, vans, forklifts' },
  { id: 'funding', label: 'Financial Support', description: 'Monetary donation or grants' },
  { id: 'employees', label: 'Employee Volunteers', description: 'Staff hours for relief work' },
];

export default function BusinessOnboardingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [contributions, setContributions] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setContributions((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  };

  if (submitted) {
    return (
      <div className="flex-1 overflow-y-auto flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-16 h-16 rounded-full bg-amber-500/20 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-amber-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">Business registered!</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Thank you for stepping up. Our partnership coordinator will reach out within 24 hours to
            discuss how your business can best contribute to relief efforts.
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
      title="Business Partner Registration"
      subtitle="Partner with ReliefMap to mobilize your business resources for community disaster relief."
      icon={<Building2 className="w-7 h-7" />}
      iconColor="#F59E0B"
      iconBg="#F59E0B20"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-6"
      >
        {/* Business info */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            Business Information
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="bizName" required>Business Name</Label>
              <Input id="bizName" type="text" placeholder="Acme Corp" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="bizType" required>Business Type</Label>
                <Select id="bizType" required>
                  <option value="">Select type</option>
                  <option>Retail / Grocery</option>
                  <option>Restaurant / Food Service</option>
                  <option>Logistics / Trucking</option>
                  <option>Healthcare / Medical</option>
                  <option>Construction</option>
                  <option>Technology</option>
                  <option>Other</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="employees">Employee Count</Label>
                <Select id="employees">
                  <option value="">Select range</option>
                  <option>1–10</option>
                  <option>11–50</option>
                  <option>51–200</option>
                  <option>200+</option>
                </Select>
              </div>
            </div>
            <div>
              <Label htmlFor="address" required>Business Address</Label>
              <Input id="address" type="text" placeholder="123 Main St, Richmond, CA 94804" required />
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Contact */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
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
              <Label htmlFor="contactEmail" required>Work Email</Label>
              <Input id="contactEmail" type="email" placeholder="alex@acme.com" required />
            </div>
            <div>
              <Label htmlFor="contactPhone" required>Phone</Label>
              <Input id="contactPhone" type="tel" placeholder="(510) 555-0200" required />
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* What you can contribute */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            How Can You Help?
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CONTRIBUTION_OPTIONS.map((opt) => (
              <Checkbox
                key={opt.id}
                id={opt.id}
                label={opt.label}
                description={opt.description}
                checked={contributions.has(opt.id)}
                onChange={() => toggle(opt.id)}
              />
            ))}
          </div>
        </div>

        <div className="h-px bg-white/8" />

        <div>
          <Label htmlFor="bizNotes">Describe what you can offer</Label>
          <Textarea
            id="bizNotes"
            rows={3}
            placeholder="E.g., We have a 5,000 sq ft warehouse available, 3 refrigerated trucks, and can donate 500 cases of water..."
          />
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Register as Business Partner
        </Button>
      </form>
    </OnboardingShell>
  );
}
