import type { Metadata } from 'next';
import { User, Mail, Phone, MapPin, Camera, Save } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Profile | Premium Coaching',
  description: 'Manage your account profile.',
};

export default function ProfilePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-heading text-3xl text-[#E8558D] mb-2">Profile</h1>
        <p className="text-gray-600">Manage your account settings</p>
      </div>

      {/* Profile Picture */}
      <div className="card">
        <h2 className="font-heading text-xl text-[#E8558D] mb-6">Profile Picture</h2>
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 bg-[#E8558D] rounded-full flex items-center justify-center text-white font-bold text-3xl">
              JD
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 bg-[#F0528E] rounded-full flex items-center justify-center text-white">
              <Camera className="w-4 h-4" />
            </button>
          </div>
          <div>
            <p className="font-medium text-[#E8558D]">John Doe</p>
            <p className="text-gray-500 text-sm">Premium Member</p>
            <p className="text-gray-400 text-xs mt-1">JPG, GIF or PNG. Max size 2MB</p>
          </div>
        </div>
      </div>

      {/* Personal Information */}
      <div className="card">
        <h2 className="font-heading text-xl text-[#E8558D] mb-6">Personal Information</h2>
        <form className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block text-gray-700 font-medium mb-2">First Name</label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  defaultValue="John"
                  className="input pl-10"
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-700 font-medium mb-2">Last Name</label>
              <input
                type="text"
                defaultValue="Doe"
                className="input"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                defaultValue="john.doe@example.com"
                className="input pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                defaultValue="+44 20 7123 4567"
                className="input pl-10"
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-2">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                defaultValue="London, UK"
                className="input pl-10"
              />
            </div>
          </div>

          <button type="submit" className="btn-primary inline-flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </form>
      </div>

      {/* Password */}
      <div className="card">
        <h2 className="font-heading text-xl text-[#E8558D] mb-6">Change Password</h2>
        <form className="space-y-6">
          <div>
            <label className="block text-gray-700 font-medium mb-2">Current Password</label>
            <input
              type="password"
              className="input"
              placeholder="Enter current password"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">New Password</label>
            <input
              type="password"
              className="input"
              placeholder="Enter new password"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">Confirm New Password</label>
            <input
              type="password"
              className="input"
              placeholder="Confirm new password"
            />
          </div>
          <button type="submit" className="btn-primary">
            Update Password
          </button>
        </form>
      </div>

      {/* Email Preferences */}
      <div className="card">
        <h2 className="font-heading text-xl text-[#E8558D] mb-6">Email Preferences</h2>
        <div className="space-y-4">
          <label className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">Program Updates</p>
              <p className="text-sm text-gray-500">Receive updates about your programs</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>
          <label className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">Session Reminders</p>
              <p className="text-sm text-gray-500">Get reminded about upcoming sessions</p>
            </div>
            <input type="checkbox" defaultChecked className="w-5 h-5" />
          </label>
          <label className="flex items-center justify-between">
            <div>
              <p className="font-medium text-gray-700">Marketing Emails</p>
              <p className="text-sm text-gray-500">Receive news and special offers</p>
            </div>
            <input type="checkbox" className="w-5 h-5" />
          </label>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="card border-red-200">
        <h2 className="font-heading text-xl text-red-600 mb-6">Danger Zone</h2>
        <p className="text-gray-600 mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <button className="px-4 py-2 border border-red-600 text-red-600 rounded-lg hover:bg-red-50 transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );
}
