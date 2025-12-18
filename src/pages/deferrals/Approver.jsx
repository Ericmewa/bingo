// File: src/pages/approver/ApproverDashboard.jsx
import React, { useState } from "react";

export default function ApproverDashboard() {
  const [activeTab, setActiveTab] = useState("myQueue");

  // Dummy pending deferrals
  const pendingDeferrals = [
    {
      deferralNo: "DEF-2024-001",
      dclNo: "DCL-2024-015",
      customerName: "JAVAN DAVE AND SONS",
      requestedBy: "John Kamau",
      document: "Bank Statements, Financial Statements",
      type: "New",
      daysSought: "30d",
      sla: "Expired",
    },
    {
      deferralNo: "DEF-2024-002",
      dclNo: "DCL-2024-028",
      customerName: "DIANA MWANGI AND DAUGHTERS",
      requestedBy: "Sarah Wangui",
      document: "CR12 Certificate, Registration Documents",
      type: "Extension",
      daysSought: "15d",
      sla: "Expired",
    },
    {
      deferralNo: "DEF-2024-003",
      dclNo: "DCL-2024-042",
      customerName: "LUCY NYAMBURA AND SONS",
      requestedBy: "David Omondi",
      document: "Lease Agreement, Legal Documents",
      type: "New",
      daysSought: "45d",
      sla: "Expired",
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white border-r p-6">
        <h2 className="text-xl font-semibold text-[#1E2B5F] mb-6">Approver Menu</h2>
        <ul className="space-y-4">
          <li
            className={`cursor-pointer p-3 rounded-lg ${
              activeTab === "myQueue" ? "bg-[#0A1A44] text-white" : "hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("myQueue")}
          >
            My Queue
          </li>
          <li
            className={`cursor-pointer p-3 rounded-lg ${
              activeTab === "approved" ? "bg-[#0A1A44] text-white" : "hover:bg-gray-100"
            }`}
            onClick={() => setActiveTab("approved")}
          >
            Approved Deferrals
          </li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-8 overflow-auto">
        <h1 className="text-2xl font-bold text-[#1E2B5F] mb-4">Pending Deferrals</h1>
        <p className="text-gray-600 mb-6">
          Review and approve/reject deferral requests from Relationship Managers
        </p>

        <div className="bg-white shadow rounded-lg p-6">
          <h2 className="font-semibold text-lg mb-4">
            Pending Deferral Review ({pendingDeferrals.length} items)
          </h2>

          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#1E2B5F] text-white">
                <th className="p-3">Deferral No</th>
                <th className="p-3">DCL No</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Document</th>
                <th className="p-3">Type</th>
                <th className="p-3">Days Sought</th>
                <th className="p-3">Requested By</th>
                <th className="p-3">SLA</th>
              </tr>
            </thead>
            <tbody>
              {pendingDeferrals.map((deferral, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="p-2">{deferral.deferralNo}</td>
                  <td className="p-2">{deferral.dclNo}</td>
                  <td className="p-2">{deferral.customerName}</td>
                  <td className="p-2">{deferral.document}</td>
                  <td className="p-2">{deferral.type}</td>
                  <td className="p-2">{deferral.daysSought}</td>
                  <td className="p-2">{deferral.requestedBy}</td>
                  <td className="p-2">{deferral.sla}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-4 text-gray-500 text-sm">
            1-{pendingDeferrals.length} of {pendingDeferrals.length} deferrals <br />
            Report generated on: {new Date().toLocaleString()}
          </p>
        </div>
      </div>
    </div>
  );
}
