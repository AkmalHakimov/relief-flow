'use client';

import { useState } from 'react';
import { Heart, CheckCircle } from 'lucide-react';
import { OnboardingShell } from '@/components/ui/OnboardingShell';
import { Label, Input, Select, Textarea, Checkbox } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';

const SERVICE_OPTIONS = [
  { id: 'shelter', label: 'Emergency Shelter', description: 'Operate or manage shelter facilities' },
  { id: 'food', label: 'Food Distribution', description: 'Meals, groceries, or food banks' },
  { id: 'medical', label: 'Medical / Health', description: 'First aid, clinics, mental health' },
  { id: 'water', label: 'Water & Sanitation', description: 'Clean water and hygiene supplies' },
  { id: 'transport', label: 'Transportation', description: 'Evacuation and logistics' },
  { id: 'coordination', label: 'Response Coordination', description: 'Command, logistics, communications' },
  { id: 'volunteer-mgmt', label: 'Volunteer Management', description: 'Recruit, train, and deploy volunteers' },
  { id: 'donations', label: 'Donations Processing', description: 'Collect and distribute donated goods' },
];

export default function OrganizationOnboardingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [services, setServices] = useState<Set<string>>(new Set());

  const toggle = (id: string) => {
    setServices((prev) => {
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
          <h2 className="text-2xl font-bold text-white mb-2">Application submitted!</h2>
          <p className="text-gray-400 text-sm leading-relaxed">
            Your organization application is under review. Once approved, your resources will appear
            on the ReliefMap dashboard and be visible to the public. Expect a response within 12
            hours during active emergencies.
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
      title="Organization Onboarding"
      subtitle="List your relief organization to connect with volunteers, coordinate resources, and be discoverable by people in need."
      icon={<Heart className="w-7 h-7" />}
      iconColor="#10B981"
      iconBg="#10B98120"
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
        }}
        className="space-y-6"
      >
        {/* Org info */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            Organization Details
          </h3>
          <div className="space-y-4">
            <div>
              <Label htmlFor="orgName" required>Organization Name</Label>
              <Input id="orgName" type="text" placeholder="Bay Area Relief Network" required />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="orgType" required>Organization Type</Label>
                <Select id="orgType" required>
                  <option value="">Select type</option>
                  <option>501(c)(3) Nonprofit</option>
                  <option>Government Agency</option>
                  <option>Faith-based Organization</option>
                  <option>Community Group</option>
                  <option>Mutual Aid Network</option>
                  <option>Other</option>
                </Select>
              </div>
              <div>
                <Label htmlFor="ein">EIN / Tax ID</Label>
                <Input id="ein" type="text" placeholder="XX-XXXXXXX" />
              </div>
            </div>
            <div>
              <Label htmlFor="orgWebsite">Website</Label>
              <Input id="orgWebsite" type="url" placeholder="https://yourorg.org" />
            </div>
            <div>
              <Label htmlFor="orgAddress" required>Primary Address</Label>
              <Input id="orgAddress" type="text" placeholder="456 Relief Way, Oakland, CA 94601" required />
            </div>
            <div>
              <Label htmlFor="orgDescription" required>Organization Description</Label>
              <Textarea
                id="orgDescription"
                rows={3}
                required
                placeholder="Describe your organization's mission and current relief activities..."
              />
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Primary contact */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            Primary Contact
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
              <Input id="pTitle" type="text" placeholder="Executive Director" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="pEmail" required>Email</Label>
                <Input id="pEmail" type="email" placeholder="maria@org.org" required />
              </div>
              <div>
                <Label htmlFor="pPhone" required>Phone</Label>
                <Input id="pPhone" type="tel" placeholder="(510) 555-0300" required />
              </div>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Services */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            Services Provided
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

        {/* Capacity */}
        <div>
          <h3 className="text-sm font-semibold text-gray-300 uppercase tracking-wider mb-4">
            Capacity &amp; Coverage
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="volunteers">Active Volunteers</Label>
              <Select id="volunteers">
                <option value="">Select range</option>
                <option>1–10</option>
                <option>11–50</option>
                <option>51–200</option>
                <option>200+</option>
              </Select>
            </div>
            <div>
              <Label htmlFor="coverage">Service Area</Label>
              <Select id="coverage">
                <option value="">Select area</option>
                <option>Single neighborhood</option>
                <option>Single city</option>
                <option>County-wide</option>
                <option>Regional (multi-county)</option>
                <option>Statewide</option>
              </Select>
            </div>
          </div>
        </div>

        <div className="h-px bg-white/8" />

        {/* Verification */}
        <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
          <Checkbox
            id="verify"
            label="I confirm this information is accurate and I am authorized to represent this organization"
            description="False submissions will result in immediate removal from the platform"
          />
        </div>

        <Button type="submit" variant="primary" size="lg" className="w-full">
          Submit Organization Application
        </Button>
      </form>
    </OnboardingShell>
  );
}
