"use client";

import React, { useState, useEffect } from "react";
import { Globe, Globe2, GitBranch, Mail, Phone, MapPin, User } from "lucide-react";
import { PersonalInfo } from "@/types/frontend.types";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";

interface PersonalInfoFormProps {
  data: PersonalInfo;
  onSave: (data: PersonalInfo) => Promise<void>;
  isSaving: boolean;
}

export function PersonalInfoForm({ data, onSave, isSaving }: PersonalInfoFormProps) {
  const [form, setForm] = useState<PersonalInfo>({
    fullname: data?.fullname ?? "",
    email: data?.email ?? "",
    mobile: data?.mobile ?? "",
    address: data?.address ?? "",
    linkedin: data?.linkedin ?? "",
    github: data?.github ?? "",
    portfolio: data?.portfolio ?? "",
  });

  useEffect(() => {
    if (data) {
      setForm({
        fullname: data.fullname ?? "",
        email: data.email ?? "",
        mobile: data.mobile ?? "",
        address: data.address ?? "",
        linkedin: data.linkedin ?? "",
        github: data.github ?? "",
        portfolio: data.portfolio ?? "",
      });
    }
  }, [data]);

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await onSave(form);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Input
          label="Full Name"
          type="text"
          name="fullname"
          id="pi-fullname"
          placeholder="John Doe"
          value={form.fullname}
          onChange={handleChange}
          leftAddon={<User size={13} />}
        />
        <Input
          label="Email Address"
          type="email"
          name="email"
          id="pi-email"
          placeholder="john@example.com"
          value={form.email}
          onChange={handleChange}
          leftAddon={<Mail size={13} />}
        />
        <Input
          label="Phone Number"
          type="tel"
          name="mobile"
          id="pi-mobile"
          placeholder="+1 234 567 8900"
          value={form.mobile}
          onChange={handleChange}
          leftAddon={<Phone size={13} />}
        />
        <Input
          label="Location"
          type="text"
          name="address"
          id="pi-address"
          placeholder="City, State, Country"
          value={form.address}
          onChange={handleChange}
          leftAddon={<MapPin size={13} />}
        />
        <Input
          label="LinkedIn URL"
          type="text"
          inputMode="url"
          name="linkedin"
          id="pi-linkedin"
          placeholder="linkedin.com/in/johndoe"
          value={form.linkedin}
          onChange={handleChange}
          leftAddon={<Globe2 size={13} />}
        />
        <Input
          label="GitHub URL"
          type="text"
          inputMode="url"
          name="github"
          id="pi-github"
          placeholder="github.com/johndoe"
          value={form.github}
          onChange={handleChange}
          leftAddon={<GitBranch size={13} />}
        />
        <Input
          label="Portfolio URL"
          type="text"
          inputMode="url"
          name="portfolio"
          id="pi-portfolio"
          placeholder="johndoe.dev"
          value={form.portfolio}
          onChange={handleChange}
          leftAddon={<Globe size={13} />}
          className="sm:col-span-2"
        />
      </div>

      <div className="flex justify-end pt-2">
        <Button type="submit" variant="primary" size="md" loading={isSaving}>
          {isSaving ? "Saving..." : "Save"}
        </Button>
      </div>
    </form>
  );
}
