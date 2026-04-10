
import React, { useEffect, useState } from "react";
import axios from "../api/axiosInstance";
import { Users, LayoutList, CheckCircle, Clock, UserCheck, UserX } from "lucide-react";
import { useAuth } from "../context/AuthContext";

// Helper Component for Statistic Cards
const StatCard = ({ title, value, icon: Icon, colorClass, borderClass }) => (
    <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${borderClass}`}>
        <div className="flex justify-between items-center">
            <p className="text-lg font-medium text-gray-500">{title}</p>
            {Icon && <Icon className={colorClass} size={24} />}
        </div>
        <div className="mt-1">
            <p className="text-4xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

export default function AdminPanel() {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [admins, setAdmins] = useState([]);
  const [claims, setClaims] = useState([]);
  const [stats, setStats] = useState({ totalAdmins: 0, totalClaims: 0, approved: 0, rejected: 0, pending: 0 });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [adminsRes, claimsRes] = await Promise.all([
          axios.get("/users/admins"),
          axios.get("/claims/all")
        ]);

        setAdmins(adminsRes.data);
        setClaims(claimsRes.data);

        // Calculate stats based on individual admin votes, not final claim status
        const totalClaims = claimsRes.data.length;
        const approved = claimsRes.data.reduce((count, claim) =>
          count + (claim.adminVotes?.filter(v => v.vote === "approved").length || 0), 0);
        const rejected = claimsRes.data.reduce((count, claim) =>
          count + (claim.adminVotes?.filter(v => v.vote === "rejected").length || 0), 0);
        const pending = claimsRes.data.filter(c => c.status === "pending").length;

        setStats({ totalClaims, approved, rejected, pending, totalAdmins: adminsRes.data.length });
      } catch (error) {
        console.error("Error fetching admin data", error);
        // Set default stats on error
        setStats({ totalAdmins: 0, totalClaims: 0, approved: 0, rejected: 0, pending: 0 });
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  // Show all claims that have at least one admin vote (so other admins can see existing approvals/rejections)
  const claimsWithVotes = claims.filter(claim => (claim.adminVotes?.length || 0) > 0);

  // For each claim, get remaining admins who haven't voted
  const getRemainingAdmins = (claim) => {
    const votedAdminIds = claim.adminVotes?.map(v => v.admin?._id) || [];
    return admins.filter(admin => !votedAdminIds.includes(admin._id));
  };

  if (loading) return <div className="p-6 text-center">Loading Admin Data...</div>;

  if (user?.role !== "admin") return <div className="p-6 text-center">Access Denied</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-6 lg:p-10">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-gray-800">Admin Dashboard</h2>
      </div>

      {/* Statistics Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Admins" value={stats.totalAdmins} icon={Users} colorClass="text-purple-600" borderClass="border-purple-600" />
        <StatCard title="Total Claims" value={stats.totalClaims} icon={LayoutList} colorClass="text-blue-600" borderClass="border-blue-600" />
        <StatCard title="Approved" value={stats.approved} icon={UserCheck} colorClass="text-green-600" borderClass="border-green-600" />
        <StatCard title="Rejected" value={stats.rejected} icon={UserX} colorClass="text-red-600" borderClass="border-red-600" />
      </div>

      {/* Admins List */}
      <div className="bg-white p-6 rounded-lg shadow-md mb-8">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">All Admins</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {admins.map((admin) => (
            <div key={admin._id} className="p-4 border rounded-lg">
              <p className="font-medium">{admin.name}</p>
              <p className="text-sm text-gray-600">{admin.email}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Claims with Votes */}
      <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-xl font-semibold mb-4 text-gray-800">Claims with Admin Votes</h3>
        {claimsWithVotes.length === 0 ? (
          <p className="text-gray-500">No claims have votes yet.</p>
        ) : (
          <div className="space-y-4">
            {claimsWithVotes.map((claim) => {
              const remainingAdmins = getRemainingAdmins(claim);
              const myVote = claim.adminVotes?.find(v => v.admin?._id === user?._id)?.vote;
              return (
                <div key={claim._id} className="border rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-semibold">{claim.item?.title || "Unknown Item"}</h4>
                      <p className="text-sm text-gray-600">Claimed by: {claim.claimedBy?.name} ({claim.claimedBy?.email})</p>
                      <p className="text-sm text-gray-600">Status: <span className={`font-medium ${claim.status === "approved" ? "text-green-600" : claim.status === "rejected" ? "text-red-600" : "text-yellow-600"}`}>{claim.status}</span></p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{new Date(claim.createdAt).toLocaleDateString()}</p>
                      <p className="text-sm">Approvals: {claim.adminVotes?.filter(v => v.vote === "approved").length} / Rejections: {claim.adminVotes?.filter(v => v.vote === "rejected").length}</p>
                    </div>
                  </div>
                  <div className="mt-2">
                    <p className="text-sm font-medium">Your Vote: {myVote || "Not voted yet"}</p>
                    <p className="text-sm font-medium">All Votes:</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                      {claim.adminVotes?.map((vote) => (
                        <span key={vote._id} className={`px-2 py-1 text-xs rounded ${vote.vote === "approved" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                          {vote.admin?.name}: {vote.vote}
                        </span>
                      ))}
                    </div>
                    {remainingAdmins.length > 0 && (
                      <div className="mt-2">
                        <p className="text-sm font-medium">Remaining Admins to Vote:</p>
                        <div className="flex flex-wrap gap-2 mt-1">
                          {remainingAdmins.map((admin) => (
                            <span key={admin._id} className="px-2 py-1 text-xs rounded bg-gray-100 text-gray-800">
                              {admin.name}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}