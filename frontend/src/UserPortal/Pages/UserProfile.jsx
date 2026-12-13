
import { useEffect, useState } from "react";
import axios from "axios";
import { useAuth } from "../../Context/AuthContext";

const API = "http://localhost:5000/api/users";

const UserProfile = () => {
  const { updateUser } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    jobTitle: "",
    bio: "",
    role: "USER",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // GET PROFILE
  const fetchProfile = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(`${API}/profile`,{ withCredentials: true });

      const profile = response.data.user;

      setFormData({
        name: profile.name || "",
        email: profile.email || "",
        phone: profile.phone || "",
        address: profile.address || "",
        jobTitle: profile.jobTitle || "",
        bio: profile.bio || "",
        role: profile.role || "USER",
      });

      updateUser(profile);

    } catch (err) {
      console.error("Profile API error:", err.response || err);

      setError(
        err.response?.data?.message ||
        (err.response
          ? `Request failed with status ${err.response.status}`
          : "Cannot connect to backend. Check that the server is running.")
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  // INPUT CHANGE
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setSuccess("");
  };

  // UPDATE PROFILE
  const handleSave = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await axios.put(
        `${API}/profile`,
        {
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          jobTitle: formData.jobTitle,
          bio: formData.bio,
        },
        { withCredentials: true }
      );

      const updatedUser = response.data.user;

      setFormData((prev) => ({
        ...prev,
        ...updatedUser,
      }));

      updateUser(updatedUser);

      setSuccess("Profile updated successfully!");

    } catch (err) {
      console.error("Update profile error:", err.response || err);

      setError(
        err.response?.data?.message || "Profile update failed"
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="p-6 text-center text-slate-600">
        Loading profile...
      </div>
    );
  }

  if (error && !formData.email) {
    return (
      <div className="max-w-2xl bg-white border border-slate-200 rounded-xl p-6">
        <h2 className="text-xl font-bold text-slate-900">
          Unable to load profile
        </h2>

        <p className="mt-2 text-sm text-red-600">
          {error}
        </p>

        <button
          type="button"
          onClick={fetchProfile}
          className="mt-4 bg-blue-700 hover:bg-blue-800 text-white px-4 py-2 rounded-lg text-sm font-semibold"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-3xl">

      <div>
        <h1 className="text-2xl font-bold text-slate-900">
          Profile
        </h1>

        <p className="text-sm text-slate-600">
          View and update your account details for the User Portal.
        </p>
      </div>

      {/* USER CARD */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 flex items-center gap-4">

        <div className="h-14 w-14 rounded-full bg-blue-700 text-white flex items-center justify-center text-xl font-bold shrink-0">
          {(formData.name || "U").charAt(0).toUpperCase()}
        </div>

        <div className="min-w-0">
          <p className="text-base font-semibold text-slate-900 truncate">
            {formData.name}
          </p>

          <p className="text-sm text-slate-500 truncate">
            {formData.email}
          </p>

          <span className="inline-block mt-1 text-xs font-semibold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded-full">
            Role: {formData.role}
          </span>
        </div>

      </div>

      {/* PROFILE FORM */}
      <form
        onSubmit={handleSave}
        className="bg-white p-6 rounded-xl border border-slate-200 space-y-4"
      >

        {success && (
          <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-4 py-2.5">
            {success}
          </p>
        )}

        {error && (
          <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2.5">
            {error}
          </p>
        )}

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Full Name
          </label>

          <input
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleChange}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Email Address
          </label>

          <input
            type="email"
            value={formData.email}
            readOnly
            className="w-full border border-slate-200 bg-slate-50 rounded-lg px-3 py-2 text-sm text-slate-600"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Phone Number
            </label>

            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="Enter phone number"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              Job Title
            </label>

            <input
              type="text"
              name="jobTitle"
              value={formData.jobTitle}
              onChange={handleChange}
              placeholder="Frontend Developer"
              className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            Address
          </label>

          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            placeholder="Enter your address"
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-700 mb-1">
            About / Bio
          </label>

          <textarea
            name="bio"
            rows="4"
            value={formData.bio}
            onChange={handleChange}
            placeholder="Write something about yourself..."
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="bg-blue-700 hover:bg-blue-800 disabled:opacity-50 text-white px-4 py-2 rounded-lg text-sm font-semibold transition"
        >
          {saving ? "Saving..." : "Save Profile"}
        </button>

      </form>
    </div>
  );
};

export default UserProfile;
