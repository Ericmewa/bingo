// // // File: src/components/rm/RmLayout.jsx
// // import React, { useState } from "react";
// // import { Menu } from "antd";
// // import { BellOutlined, UserOutlined, MenuOutlined } from "@ant-design/icons";
// // // Using the same icons as CreatorSidebar
// // import {
// //   Inbox,
// //   CheckCircle,
// //   BarChart2,
// //   Clock,
// //   ClipboardList,
// //   Settings,
// // } from "lucide-react";

// // // Import your RM components
// // import MyQueue from "../../pages/rm/MyQueue";
// // import Completed from "../../pages/rm/Completed";
// // import ReportsPage from "../../pages/rm/Reports";
// // import RmChecklistPage from "../../pages/rm/RmChecklistPage";
// // import Navbar from "../Navbar";

// // // import Deferral from "../../pages/deferrals/Deferral";

// // const Sidebar = ({
// //   selectedKey,
// //   setSelectedKey,
// //   collapsed,
// //   toggleCollapse,
// // }) => {
// //   const handleClick = (e) => {
// //     console.log("Menu clicked:", e.key);
// //     setSelectedKey(e.key);
// //   };

// //   return (
// //     <div
// //       style={{
// //         width: collapsed ? 80 : 260,
// //         background: "#3A2A82", // Changed to match Creator sidebar color
// //         color: "white",
// //         transition: "0.25s ease",
// //         position: "relative",
// //         display: "flex",
// //         flexDirection: "column",
// //         boxShadow: "2px 0 10px rgba(0,0,0,0.15)",
// //         height: "100vh",
// //       }}
// //     >
// //       <div
// //         style={{
// //           padding: collapsed ? "20px 0" : "25px 20px",
// //           fontSize: collapsed ? 28 : 24,
// //           fontWeight: "bold",
// //           letterSpacing: collapsed ? 2 : 1,
// //           textAlign: collapsed ? "center" : "left",
// //         }}
// //       >
// //         {collapsed ? "RM" : "RM Dashboard"}
// //       </div>

// //       <Menu
// //         theme="dark"
// //         mode="inline"
// //         selectedKeys={[selectedKey]}
// //         onClick={handleClick}
// //         style={{ background: "transparent", borderRight: "none", fontSize: 15 }}
// //         inlineCollapsed={collapsed}
// //         items={[
// //           {
// //             key: "allchecklits",
// //             label: "All Checklists",
// //             icon: <Inbox size={16} style={{ color: "#e5e7eb" }} />, // Same as Creator
// //           },
// //           {
// //             key: "myqueue",
// //             label: "My Queue",
// //             icon: <ClipboardList size={20} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "completed",
// //             label: "Completed",
// //             icon: <CheckCircle size={16} style={{ color: "#e5e7eb" }} />, // Same as Creator
// //           },
// //           {
// //             key: "deferral",
// //             label: "Deferrals",
// //             icon: <Clock size={16} style={{ color: "#e5e7eb" }} />, // Same as Creator
// //             children: [
// //               { key: "requestdeferral", label: "Request Deferral" },
// //               { key: "pendingdeferral", label: "Pending Deferral" },
// //             ],
// //           },
// //           {
// //             key: "reports",
// //             label: "Reports",
// //             icon: <BarChart2 size={16} style={{ color: "#e5e7eb" }} />, // Same as Creator
// //           },
// //         ]}
// //       />

// //       <div style={{ marginTop: "auto", padding: 20, textAlign: "center" }}>
// //         <button
// //           onClick={toggleCollapse}
// //           style={{
// //             width: "100%",
// //             padding: "8px 0",
// //             borderRadius: 6,
// //             border: "none",
// //             background: "#fff",
// //             color: "#3A2A82", // Updated to match new sidebar color
// //             fontWeight: 600,
// //             cursor: "pointer",
// //             transition: "0.2s",
// //           }}
// //         >
// //           {collapsed ? "Expand" : "Collapse"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // <Navbar />;

// // const RmLayout = ({ userId, rmId }) => {
// //   const [selectedKey, setSelectedKey] = useState("myqueue");
// //   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

// //   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

// //   const renderContent = () => {
// //     console.log("Rendering RM content for:", selectedKey);
// //     console.log("User ID:", userId || "rm_current");

// //     try {
// //       switch (selectedKey) {
// //         case "myqueue":
// //           return <MyQueue userId={userId || "rm_current"} />;

// //         case "completed":
// //           return <Completed userId={userId || "rm_current"} />;

// //         case "allchecklits":
// //           return <RmChecklistPage userId={userId || "rm_current"} />;


// //         case "requestdeferral":
// //           return <div style={pageStyle}>Request Deferral Page</div>;


// //         case "pendingdeferral":
// //           return <div style={pageStyle}>Pending Deferral Page</div>;


// //         case "reports":
// //           return <ReportsPage userId={userId || "rm_current"} />;


// //         default:
// //           return <MyQueue userId={userId || "rm_current"} />;
// //       }
// //     } catch (error) {
// //       console.error("Error rendering content:", error);
// //       return (
// //         <div style={{ padding: 25 }}>
// //           <div
// //             style={{
// //               backgroundColor: "#fff2f0",
// //               padding: 20,
// //               borderRadius: 8,
// //               border: "1px solid #ffccc7",
// //             }}
// //           >
// //             <h3 style={{ color: "#ff4d4f" }}>Error Loading Page</h3>
// //             <p>{error.message}</p>
// //             <button
// //               onClick={() => window.location.reload()}
// //               style={{
// //                 marginTop: 10,
// //                 padding: "8px 16px",
// //                 backgroundColor: "#3A2A82", // Updated color
// //                 color: "white",
// //                 border: "none",
// //                 borderRadius: 4,
// //                 cursor: "pointer",
// //               }}
// //             >
// //               Reload Page
// //             </button>
// //           </div>
// //         </div>
// //       );
// //     }
// //   };

// //   return (
// //     <div
// //       style={{
// //         display: "flex",
// //         height: "100vh",
// //         overflow: "hidden",
// //         background: "#f0f2f5",
// //       }}
// //     >
// //       <Sidebar
// //         selectedKey={selectedKey}
// //         setSelectedKey={setSelectedKey}
// //         collapsed={sidebarCollapsed}
// //         toggleCollapse={toggleSidebar}
// //       />
// //       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
// //         <Navbar toggleSidebar={toggleSidebar} />
// //         <div
// //           style={{
// //             padding: "25px",
// //             flex: 1,
// //             overflowY: "auto",
// //             background: "#f0f2f5",
// //           }}
// //         >
// //           {renderContent()}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // /* Shared Page Style */
// // const pageStyle = {
// //   fontSize: 28,
// //   fontWeight: "bold",
// //   color: "#3A2A82",
// // };

// // export default RmLayout;



// // // File: src/components/rm/RmLayout.jsx
// // import React, { useState } from "react";
// // import { Menu } from "antd";
// // import { BellOutlined, UserOutlined, MenuOutlined } from "@ant-design/icons";
// // // Using the same icons as CreatorSidebar
// // import {
// //   Inbox,
// //   CheckCircle,
// //   BarChart2,
// //   Clock,
// //   ClipboardList,
// //   Settings,
// // } from "lucide-react";

// // // Import your RM components
// // import MyQueue from "../../pages/rm/MyQueue";
// // import Completed from "../../pages/rm/Completed";
// // import ReportsPage from "../../pages/rm/Reports";
// // import RmChecklistPage from "../../pages/rm/RmChecklistPage";
// // import Navbar from "../Navbar";

// // const Sidebar = ({
// //   selectedKey,
// //   setSelectedKey,
// //   collapsed,
// //   toggleCollapse,
// // }) => {
// //   const handleClick = (e) => {
// //     console.log("Menu clicked:", e.key);
// //     setSelectedKey(e.key);
// //   };

// //   return (
// //     <div
// //       style={{
// //         width: collapsed ? 80 : 260,
// //         background: "#3A2A82",
// //         color: "white",
// //         transition: "0.25s ease",
// //         position: "relative",
// //         display: "flex",
// //         flexDirection: "column",
// //         boxShadow: "2px 0 10px rgba(0,0,0,0.15)",
// //         height: "100vh",
// //       }}
// //     >
// //       <div
// //         style={{
// //           padding: collapsed ? "20px 0" : "25px 20px",
// //           fontSize: collapsed ? 28 : 24,
// //           fontWeight: "bold",
// //           letterSpacing: collapsed ? 2 : 1,
// //           textAlign: collapsed ? "center" : "left",
// //         }}
// //       >
// //         {collapsed ? "RM" : "RM Dashboard"}
// //       </div>

// //       <Menu
// //         theme="dark"
// //         mode="inline"
// //         selectedKeys={[selectedKey]}
// //         onClick={handleClick}
// //         style={{ background: "transparent", borderRight: "none", fontSize: 15 }}
// //         inlineCollapsed={collapsed}
// //         items={[
// //           {
// //             key: "allchecklists",
// //             label: "All Checklists",
// //             icon: <Inbox size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "myqueue",
// //             label: "My Queue",
// //             icon: <ClipboardList size={20} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "completed",
// //             label: "Completed",
// //             icon: <CheckCircle size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "deferral",
// //             label: "Deferrals",
// //             icon: <Clock size={16} style={{ color: "#e5e7eb" }} />,
// //             children: [
// //               { key: "requestdeferral", label: "Request Deferral" },
// //               { key: "pendingdeferral", label: "Pending Deferral" },
// //             ],
// //           },
// //           {
// //             key: "reports",
// //             label: "Reports",
// //             icon: <BarChart2 size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //         ]}
// //       />

// //       <div style={{ marginTop: "auto", padding: 20, textAlign: "center" }}>
// //         <button
// //           onClick={toggleCollapse}
// //           style={{
// //             width: "100%",
// //             padding: "8px 0",
// //             borderRadius: 6,
// //             border: "none",
// //             background: "#fff",
// //             color: "#3A2A82",
// //             fontWeight: 600,
// //             cursor: "pointer",
// //             transition: "0.2s",
// //           }}
// //           onMouseEnter={(e) => {
// //             e.target.style.backgroundColor = "#f0f0f0";
// //           }}
// //           onMouseLeave={(e) => {
// //             e.target.style.backgroundColor = "#fff";
// //           }}
// //         >
// //           {collapsed ? "Expand" : "Collapse"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // const RmLayout = ({ userId, rmId }) => {
// //   const [selectedKey, setSelectedKey] = useState("myqueue");
// //   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

// //   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

// //   const renderContent = () => {
// //     console.log("Rendering RM content for:", selectedKey);
// //     console.log("User ID:", userId || "rm_current");

// //     try {
// //       switch (selectedKey) {
// //         case "myqueue":
// //           return <MyQueue userId={userId || "rm_current"} />;
// //         case "completed":
// //           return <Completed userId={userId || "rm_current"} />;
// //         case "allchecklists":
// //           return <RmChecklistPage userId={userId || "rm_current"} />;
// //         case "requestdeferral":
// //           return <div style={pageStyle}>Request Deferral Page</div>;
// //         case "pendingdeferral":
// //           return <div style={pageStyle}>Pending Deferral Page</div>;
// //         case "reports":
// //           return <ReportsPage userId={userId || "rm_current"} />;
// //         default:
// //           return <MyQueue userId={userId || "rm_current"} />;
// //       }
// //     } catch (error) {
// //       console.error("Error rendering content:", error);
// //       return (
// //         <div style={{ padding: 25 }}>
// //           <div
// //             style={{
// //               backgroundColor: "#fff2f0",
// //               padding: 20,
// //               borderRadius: 8,
// //               border: "1px solid #ffccc7",
// //             }}
// //           >
// //             <h3 style={{ color: "#ff4d4f" }}>Error Loading Page</h3>
// //             <p>{error.message}</p>
// //             <button
// //               onClick={() => window.location.reload()}
// //               style={{
// //                 marginTop: 10,
// //                 padding: "8px 16px",
// //                 backgroundColor: "#3A2A82",
// //                 color: "white",
// //                 border: "none",
// //                 borderRadius: 4,
// //                 cursor: "pointer",
// //               }}
// //             >
// //               Reload Page
// //             </button>
// //           </div>
// //         </div>
// //       );
// //     }
// //   };

// //   return (
// //     <div
// //       style={{
// //         display: "flex",
// //         height: "100vh",
// //         overflow: "hidden",
// //         background: "#f0f2f5",
// //       }}
// //     >
// //       <Sidebar
// //         selectedKey={selectedKey}
// //         setSelectedKey={setSelectedKey}
// //         collapsed={sidebarCollapsed}
// //         toggleCollapse={toggleSidebar}
// //       />
// //       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
// //         <Navbar toggleSidebar={toggleSidebar} />
// //         <div
// //           style={{
// //             padding: "25px",
// //             flex: 1,
// //             overflowY: "auto",
// //             background: "#f0f2f5",
// //           }}
// //         >
// //           {renderContent()}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // /* Shared Page Style */
// // const pageStyle = {
// //   fontSize: 28,
// //   fontWeight: "bold",
// //   color: "#3A2A82",
// //   textAlign: "center",
// //   padding: "40px 20px",
// // };

// // export default RmLayout;





// // // File: src/components/rm/RmLayout.jsx
// // import React, { useState } from "react";
// // import { Menu } from "antd";
// // import {
// //   Inbox,
// //   CheckCircle,
// //   BarChart2,
// //   Clock,
// //   ClipboardList,
// //   ChevronLeft,
// //   ChevronRight,
// // } from "lucide-react";

// // // Import your RM components
// // import MyQueue from "../../pages/rm/MyQueue";
// // import Completed from "../../pages/rm/Completed";
// // import ReportsPage from "../../pages/rm/Reports";
// // import RmChecklistPage from "../../pages/rm/RmChecklistPage";
// // import Deferral from "../../pages/deferrals/Deferral"; // Your existing deferral component
// // import Navbar from "../Navbar";

// // const MainSidebar = ({
// //   selectedKey,
// //   setSelectedKey,
// //   collapsed,
// //   toggleCollapse,
// // }) => {
// //   const handleClick = (e) => {
// //     console.log("Menu clicked:", e.key);
// //     setSelectedKey(e.key);
// //   };

// //   return (
// //     <div
// //       style={{
// //         width: collapsed ? 80 : 260,
// //         background: "#3A2A82",
// //         color: "white",
// //         transition: "0.25s ease",
// //         position: "relative",
// //         display: "flex",
// //         flexDirection: "column",
// //         boxShadow: "2px 0 10px rgba(0,0,0,0.15)",
// //         height: "100vh",
// //       }}
// //     >
// //       <div
// //         style={{
// //           padding: collapsed ? "20px 0" : "25px 20px",
// //           fontSize: collapsed ? 28 : 24,
// //           fontWeight: "bold",
// //           letterSpacing: collapsed ? 2 : 1,
// //           textAlign: collapsed ? "center" : "left",
// //         }}
// //       >
// //         {collapsed ? "RM" : "RM Dashboard"}
// //       </div>

// //       <Menu
// //         theme="dark"
// //         mode="inline"
// //         selectedKeys={[selectedKey]}
// //         onClick={handleClick}
// //         style={{ background: "transparent", borderRight: "none", fontSize: 15 }}
// //         inlineCollapsed={collapsed}
// //         items={[
// //           {
// //             key: "allchecklists",
// //             label: "All Checklists",
// //             icon: <Inbox size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "myqueue",
// //             label: "My Queue",
// //             icon: <ClipboardList size={20} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "completed",
// //             label: "Completed",
// //             icon: <CheckCircle size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "deferrals",
// //             label: "Deferrals",
// //             icon: <Clock size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "reports",
// //             label: "Reports",
// //             icon: <BarChart2 size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //         ]}
// //       />

// //       <div style={{ marginTop: "auto", padding: 20, textAlign: "center" }}>
// //         <button
// //           onClick={toggleCollapse}
// //           style={{
// //             width: "100%",
// //             padding: "8px 0",
// //             borderRadius: 6,
// //             border: "none",
// //             background: "#fff",
// //             color: "#3A2A82",
// //             fontWeight: 600,
// //             cursor: "pointer",
// //             transition: "0.2s",
// //           }}
// //           onMouseEnter={(e) => {
// //             e.target.style.backgroundColor = "#f0f0f0";
// //           }}
// //           onMouseLeave={(e) => {
// //             e.target.style.backgroundColor = "#fff";
// //           }}
// //         >
// //           {collapsed ? "Expand" : "Collapse"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // const DeferralSidebar = ({
// //   deferralView,
// //   setDeferralView,
// //   showDeferralSidebar,
// //   toggleDeferralSidebar,
// // }) => {
// //   return (
// //     <div
// //       style={{
// //         width: showDeferralSidebar ? 240 : 0,
// //         background: "#f8f9fa",
// //         borderRight: "1px solid #e0e0e0",
// //         transition: "0.25s ease",
// //         overflow: "hidden",
// //         display: "flex",
// //         flexDirection: "column",
// //         height: "100vh",
// //         position: "relative",
// //       }}
// //     >
// //       {/* Sidebar Header */}
// //       <div
// //         style={{
// //           padding: "25px 20px",
// //           background: "#3A2A82",
// //           color: "white",
// //           position: "relative",
// //         }}
// //       >
// //         <div style={{ fontSize: 18, fontWeight: "bold", marginBottom: 4 }}>
// //           Deferrals
// //         </div>
// //         <div style={{ fontSize: 12, opacity: 0.8 }}>
// //           Manage deferral requests
// //         </div>
        
// //         {/* Close button for deferral sidebar */}
// //         <button
// //           onClick={toggleDeferralSidebar}
// //           style={{
// //             position: "absolute",
// //             right: 12,
// //             top: "50%",
// //             transform: "translateY(-50%)",
// //             background: "rgba(255,255,255,0.2)",
// //             border: "none",
// //             borderRadius: "50%",
// //             width: 30,
// //             height: 30,
// //             color: "white",
// //             cursor: "pointer",
// //             display: "flex",
// //             alignItems: "center",
// //             justifyContent: "center",
// //             transition: "0.2s",
// //           }}
// //           onMouseEnter={(e) => {
// //             e.target.style.background = "rgba(255,255,255,0.3)";
// //           }}
// //           onMouseLeave={(e) => {
// //             e.target.style.background = "rgba(255,255,255,0.2)";
// //           }}
// //         >
// //           <ChevronLeft size={16} />
// //         </button>
// //       </div>

// //       {/* Deferral Menu */}
// //       <div style={{ padding: "20px 0", flex: 1 }}>
// //         <div
// //           onClick={() => setDeferralView("request")}
// //           style={{
// //             padding: "12px 20px",
// //             margin: "4px 12px",
// //             borderRadius: 6,
// //             background: deferralView === "request" ? "#e6f4ff" : "transparent",
// //             color: deferralView === "request" ? "#1890ff" : "#333",
// //             fontWeight: deferralView === "request" ? 500 : 400,
// //             cursor: "pointer",
// //             transition: "0.2s",
// //             borderLeft: deferralView === "request" ? "3px solid #1890ff" : "3px solid transparent",
// //           }}
// //           onMouseEnter={(e) => {
// //             if (deferralView !== "request") {
// //               e.target.style.background = "#f5f5f5";
// //             }
// //           }}
// //           onMouseLeave={(e) => {
// //             if (deferralView !== "request") {
// //               e.target.style.background = "transparent";
// //             }
// //           }}
// //         >
// //           Request Deferral
// //         </div>
        
// //         <div
// //           onClick={() => setDeferralView("pending")}
// //           style={{
// //             padding: "12px 20px",
// //             margin: "4px 12px",
// //             borderRadius: 6,
// //             background: deferralView === "pending" ? "#e6f4ff" : "transparent",
// //             color: deferralView === "pending" ? "#1890ff" : "#333",
// //             fontWeight: deferralView === "pending" ? 500 : 400,
// //             cursor: "pointer",
// //             transition: "0.2s",
// //             borderLeft: deferralView === "pending" ? "3px solid #1890ff" : "3px solid transparent",
// //           }}
// //           onMouseEnter={(e) => {
// //             if (deferralView !== "pending") {
// //               e.target.style.background = "#f5f5f5";
// //             }
// //           }}
// //           onMouseLeave={(e) => {
// //             if (deferralView !== "pending") {
// //               e.target.style.background = "transparent";
// //             }
// //           }}
// //         >
// //           Pending Deferrals
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // const RmLayout = ({ userId, rmId }) => {
// //   const [selectedKey, setSelectedKey] = useState("myqueue");
// //   const [deferralView, setDeferralView] = useState("request");
// //   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
// //   const [showDeferralSidebar, setShowDeferralSidebar] = useState(false);

// //   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);
// //   const toggleDeferralSidebar = () => setShowDeferralSidebar(!showDeferralSidebar);

// //   // Handle main menu selection
// //   const handleMainMenuSelect = (key) => {
// //     setSelectedKey(key);
// //     if (key === "deferrals") {
// //       setShowDeferralSidebar(true);
// //       setDeferralView("request"); // Reset to default view
// //     } else {
// //       setShowDeferralSidebar(false);
// //     }
// //   };

// //   const renderContent = () => {
// //     console.log("Rendering RM content:", { selectedKey, deferralView });

// //     try {
// //       // If deferrals is selected, show deferral content
// //       if (selectedKey === "deferrals") {
// //         return (
// //           <Deferral 
// //             // Pass view state to your Deferral component
// //             initialView={deferralView}
// //             onViewChange={setDeferralView}
// //           />
// //         );
// //       }

// //       // Other main menu items
// //       switch (selectedKey) {
// //         case "myqueue":
// //           return <MyQueue userId={userId || "rm_current"} />;
// //         case "completed":
// //           return <Completed userId={userId || "rm_current"} />;
// //         case "allchecklists":
// //           return <RmChecklistPage userId={userId || "rm_current"} />;
// //         case "reports":
// //           return <ReportsPage userId={userId || "rm_current"} />;
// //         default:
// //           return <MyQueue userId={userId || "rm_current"} />;
// //       }
// //     } catch (error) {
// //       console.error("Error rendering content:", error);
// //       return (
// //         <div style={{ padding: 25 }}>
// //           <div
// //             style={{
// //               backgroundColor: "#fff2f0",
// //               padding: 20,
// //               borderRadius: 8,
// //               border: "1px solid #ffccc7",
// //             }}
// //           >
// //             <h3 style={{ color: "#ff4d4f" }}>Error Loading Page</h3>
// //             <p>{error.message}</p>
// //             <button
// //               onClick={() => window.location.reload()}
// //               style={{
// //                 marginTop: 10,
// //                 padding: "8px 16px",
// //                 backgroundColor: "#3A2A82",
// //                 color: "white",
// //                 border: "none",
// //                 borderRadius: 4,
// //                 cursor: "pointer",
// //               }}
// //             >
// //               Reload Page
// //             </button>
// //           </div>
// //         </div>
// //       );
// //     }
// //   };

// //   return (
// //     <div
// //       style={{
// //         display: "flex",
// //         height: "100vh",
// //         overflow: "hidden",
// //         background: "#f0f2f5",
// //       }}
// //     >
// //       {/* Main Sidebar */}
// //       <MainSidebar
// //         selectedKey={selectedKey}
// //         setSelectedKey={handleMainMenuSelect}
// //         collapsed={sidebarCollapsed}
// //         toggleCollapse={toggleSidebar}
// //       />

// //       {/* Deferral Sidebar (conditionally shown) */}
// //       {selectedKey === "deferrals" && (
// //         <DeferralSidebar
// //           deferralView={deferralView}
// //           setDeferralView={setDeferralView}
// //           showDeferralSidebar={showDeferralSidebar}
// //           toggleDeferralSidebar={toggleDeferralSidebar}
// //         />
// //       )}

// //       {/* Main Content Area */}
// //       <div style={{ 
// //         flex: 1, 
// //         display: "flex", 
// //         flexDirection: "column",
// //         overflow: "hidden"
// //       }}>
// //         {/* Navbar with toggle button for deferral sidebar */}
// //         <Navbar 
// //           toggleSidebar={toggleSidebar} 
// //           additionalButtons={
// //             selectedKey === "deferrals" && !showDeferralSidebar ? (
// //               <button
// //                 onClick={toggleDeferralSidebar}
// //                 style={{
// //                   marginLeft: "auto",
// //                   background: "#3A2A82",
// //                   color: "white",
// //                   border: "none",
// //                   borderRadius: 6,
// //                   padding: "8px 16px",
// //                   cursor: "pointer",
// //                   display: "flex",
// //                   alignItems: "center",
// //                   gap: 8,
// //                   fontSize: 14,
// //                 }}
// //               >
// //                 <ChevronRight size={16} />
// //                 Show Deferrals Menu
// //               </button>
// //             ) : null
// //           }
// //         />
        
// //         <div
// //           style={{
// //             flex: 1,
// //             overflowY: "auto",
// //             background: "#f0f2f5",
// //           }}
// //         >
// //           {renderContent()}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default RmLayout;




// // // File: src/components/rm/RmLayout.jsx
// // import React, { useState } from "react";
// // import { Menu } from "antd";
// // import {
// //   Inbox,
// //   CheckCircle,
// //   BarChart2,
// //   Clock,
// //   ClipboardList,
// // } from "lucide-react";

// // // Import your RM components
// // import MyQueue from "../../pages/rm/MyQueue";
// // import Completed from "../../pages/rm/Completed";
// // import ReportsPage from "../../pages/rm/Reports";
// // import RmChecklistPage from "../../pages/rm/RmChecklistPage";
// // import Navbar from "../Navbar";

// // const Sidebar = ({
// //   selectedKey,
// //   setSelectedKey,
// //   collapsed,
// //   toggleCollapse,
// // }) => {
// //   const handleClick = (e) => {
// //     console.log("Menu clicked:", e.key);
    
// //     // If deferral is clicked, navigate to deferral page
// //     if (e.key === "deferral") {
// //       window.location.href = "/rm/deferrals";
// //       return;
// //     }
    
// //     setSelectedKey(e.key);
// //   };

// //   return (
// //     <div
// //       style={{
// //         width: collapsed ? 80 : 260,
// //         background: "#3A2A82",
// //         color: "white",
// //         transition: "0.25s ease",
// //         position: "relative",
// //         display: "flex",
// //         flexDirection: "column",
// //         boxShadow: "2px 0 10px rgba(0,0,0,0.15)",
// //         height: "100vh",
// //       }}
// //     >
// //       <div
// //         style={{
// //           padding: collapsed ? "20px 0" : "25px 20px",
// //           fontSize: collapsed ? 28 : 24,
// //           fontWeight: "bold",
// //           letterSpacing: collapsed ? 2 : 1,
// //           textAlign: collapsed ? "center" : "left",
// //         }}
// //       >
// //         {collapsed ? "RM" : "RM Dashboard"}
// //       </div>

// //       <Menu
// //         theme="dark"
// //         mode="inline"
// //         selectedKeys={[selectedKey]}
// //         onClick={handleClick}
// //         style={{ background: "transparent", borderRight: "none", fontSize: 15 }}
// //         inlineCollapsed={collapsed}
// //         items={[
// //           {
// //             key: "allchecklists",
// //             label: "All Checklists",
// //             icon: <Inbox size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "myqueue",
// //             label: "My Queue",
// //             icon: <ClipboardList size={20} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "completed",
// //             label: "Completed",
// //             icon: <CheckCircle size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "deferral",
// //             label: "Deferrals",
// //             icon: <Clock size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //           {
// //             key: "reports",
// //             label: "Reports",
// //             icon: <BarChart2 size={16} style={{ color: "#e5e7eb" }} />,
// //           },
// //         ]}
// //       />

// //       <div style={{ marginTop: "auto", padding: 20, textAlign: "center" }}>
// //         <button
// //           onClick={toggleCollapse}
// //           style={{
// //             width: "100%",
// //             padding: "8px 0",
// //             borderRadius: 6,
// //             border: "none",
// //             background: "#fff",
// //             color: "#3A2A82",
// //             fontWeight: 600,
// //             cursor: "pointer",
// //             transition: "0.2s",
// //           }}
// //           onMouseEnter={(e) => {
// //             e.target.style.backgroundColor = "#f0f0f0";
// //           }}
// //           onMouseLeave={(e) => {
// //             e.target.style.backgroundColor = "#fff";
// //           }}
// //         >
// //           {collapsed ? "Expand" : "Collapse"}
// //         </button>
// //       </div>
// //     </div>
// //   );
// // };

// // const RmLayout = ({ userId, rmId }) => {
// //   const [selectedKey, setSelectedKey] = useState("myqueue");
// //   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

// //   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

// //   const renderContent = () => {
// //     console.log("Rendering RM content for:", selectedKey);
// //     console.log("User ID:", userId || "rm_current");

// //     try {
// //       switch (selectedKey) {
// //         case "myqueue":
// //           return <MyQueue userId={userId || "rm_current"} />;
// //         case "completed":
// //           return <Completed userId={userId || "rm_current"} />;
// //         case "allchecklists":
// //           return <RmChecklistPage userId={userId || "rm_current"} />;
// //         case "reports":
// //           return <ReportsPage userId={userId || "rm_current"} />;
// //         default:
// //           return <MyQueue userId={userId || "rm_current"} />;
// //       }
// //     } catch (error) {
// //       console.error("Error rendering content:", error);
// //       return (
// //         <div style={{ padding: 25 }}>
// //           <div
// //             style={{
// //               backgroundColor: "#fff2f0",
// //               padding: 20,
// //               borderRadius: 8,
// //               border: "1px solid #ffccc7",
// //             }}
// //           >
// //             <h3 style={{ color: "#ff4d4f" }}>Error Loading Page</h3>
// //             <p>{error.message}</p>
// //             <button
// //               onClick={() => window.location.reload()}
// //               style={{
// //                 marginTop: 10,
// //                 padding: "8px 16px",
// //                 backgroundColor: "#3A2A82",
// //                 color: "white",
// //                 border: "none",
// //                 borderRadius: 4,
// //                 cursor: "pointer",
// //               }}
// //             >
// //               Reload Page
// //             </button>
// //           </div>
// //         </div>
// //       );
// //     }
// //   };

// //   return (
// //     <div
// //       style={{
// //         display: "flex",
// //         height: "100vh",
// //         overflow: "hidden",
// //         background: "#f0f2f5",
// //       }}
// //     >
// //       <Sidebar
// //         selectedKey={selectedKey}
// //         setSelectedKey={setSelectedKey}
// //         collapsed={sidebarCollapsed}
// //         toggleCollapse={toggleSidebar}
// //       />
// //       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
// //         <Navbar toggleSidebar={toggleSidebar} />
// //         <div
// //           style={{
// //             padding: "25px",
// //             flex: 1,
// //             overflowY: "auto",
// //             background: "#f0f2f5",
// //           }}
// //         >
// //           {renderContent()}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default RmLayout;

// // File: src/components/rm/RmLayout.jsx
// import React, { useState } from "react";
// import { Menu } from "antd";
// import { useNavigate } from "react-router-dom";
// import {
//   Inbox,
//   CheckCircle,
//   BarChart2,
//   Clock,
//   ClipboardList,
// } from "lucide-react";

// // Import your RM components
// import MyQueue from "../../pages/rm/MyQueue";
// import Completed from "../../pages/rm/Completed";
// import ReportsPage from "../../pages/rm/Reports";
// import RmChecklistPage from "../../pages/rm/RmChecklistPage";
// import Navbar from "../Navbar";

// const Sidebar = ({
//   selectedKey,
//   setSelectedKey,
//   collapsed,
//   toggleCollapse,
//   navigate, // Receive navigate prop
// }) => {
//   const handleClick = (e) => {
//     console.log("Menu clicked:", e.key);
    
//     // If deferral is clicked, navigate to deferral page
//     if (e.key === "deferral") {
//       navigate("/rm/deferrals");
//       return;
//     }
    
//     setSelectedKey(e.key);
//   };

//   return (
//     <div
//       style={{
//         width: collapsed ? 80 : 260,
//         background: "#3A2A82",
//         color: "white",
//         transition: "0.25s ease",
//         position: "relative",
//         display: "flex",
//         flexDirection: "column",
//         boxShadow: "2px 0 10px rgba(0,0,0,0.15)",
//         height: "100vh",
//       }}
//     >
//       <div
//         style={{
//           padding: collapsed ? "20px 0" : "25px 20px",
//           fontSize: collapsed ? 28 : 24,
//           fontWeight: "bold",
//           letterSpacing: collapsed ? 2 : 1,
//           textAlign: collapsed ? "center" : "left",
//         }}
//       >
//         {collapsed ? "RM" : "RM Dashboard"}
//       </div>

//       <Menu
//         theme="dark"
//         mode="inline"
//         selectedKeys={[selectedKey]}
//         onClick={handleClick}
//         style={{ background: "transparent", borderRight: "none", fontSize: 15 }}
//         inlineCollapsed={collapsed}
//         items={[
//           {
//             key: "allchecklists",
//             label: "All Checklists",
//             icon: <Inbox size={16} style={{ color: "#e5e7eb" }} />,
//           },
//           {
//             key: "myqueue",
//             label: "My Queue",
//             icon: <ClipboardList size={20} style={{ color: "#e5e7eb" }} />,
//           },
//           {
//             key: "completed",
//             label: "Completed",
//             icon: <CheckCircle size={16} style={{ color: "#e5e7eb" }} />,
//           },
//           {
//             key: "deferral",
//             label: "Deferrals",
//             icon: <Clock size={16} style={{ color: "#e5e7eb" }} />,
//           },
//           {
//             key: "reports",
//             label: "Reports",
//             icon: <BarChart2 size={16} style={{ color: "#e5e7eb" }} />,
//           },
//         ]}
//       />

//       <div style={{ marginTop: "auto", padding: 20, textAlign: "center" }}>
//         <button
//           onClick={toggleCollapse}
//           style={{
//             width: "100%",
//             padding: "8px 0",
//             borderRadius: 6,
//             border: "none",
//             background: "#fff",
//             color: "#3A2A82",
//             fontWeight: 600,
//             cursor: "pointer",
//             transition: "0.2s",
//           }}
//           onMouseEnter={(e) => {
//             e.target.style.backgroundColor = "#f0f0f0";
//           }}
//           onMouseLeave={(e) => {
//             e.target.style.backgroundColor = "#fff";
//           }}
//         >
//           {collapsed ? "Expand" : "Collapse"}
//         </button>
//       </div>
//     </div>
//   );
// };

// const RmLayout = ({ userId, rmId }) => {
//   const navigate = useNavigate(); // Initialize useNavigate
//   const [selectedKey, setSelectedKey] = useState("myqueue");
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

//   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

//   const renderContent = () => {
//     console.log("Rendering RM content for:", selectedKey);
//     console.log("User ID:", userId || "rm_current");

//     try {
//       switch (selectedKey) {
//         case "myqueue":
//           return <MyQueue userId={userId || "rm_current"} />;
//         case "completed":
//           return <Completed userId={userId || "rm_current"} />;
//         case "allchecklists":
//           return <RmChecklistPage userId={userId || "rm_current"} />;
//         case "reports":
//           return <ReportsPage userId={userId || "rm_current"} />;
//         default:
//           return <MyQueue userId={userId || "rm_current"} />;
//       }
//     } catch (error) {
//       console.error("Error rendering content:", error);
//       return (
//         <div style={{ padding: 25 }}>
//           <div
//             style={{
//               backgroundColor: "#fff2f0",
//               padding: 20,
//               borderRadius: 8,
//               border: "1px solid #ffccc7",
//             }}
//           >
//             <h3 style={{ color: "#ff4d4f" }}>Error Loading Page</h3>
//             <p>{error.message}</p>
// //             <button
// //               onClick={() => window.location.reload()}
// //               style={{
// //                 marginTop: 10,
// //                 padding: "8px 16px",
// //                 backgroundColor: "#3A2A82",
// //                 color: "white",
// //                 border: "none",
// //                 borderRadius: 4,
// //                 cursor: "pointer",
// //               }}
// //             >
// //               Reload Page
// //             </button>
// //           </div>
// //         </div>
// //       );
// //     }
// //   };

// //   return (
// //     <div
// //       style={{
// //         display: "flex",
// //         height: "100vh",
// //         overflow: "hidden",
// //         background: "#f0f2f5",
// //       }}
// //     >
// //       <Sidebar
// //         selectedKey={selectedKey}
// //         setSelectedKey={setSelectedKey}
// //         collapsed={sidebarCollapsed}
// //         toggleCollapse={toggleSidebar}
// //         navigate={navigate} // Pass navigate to Sidebar
// //       />
// //       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
// //         <Navbar toggleSidebar={toggleSidebar} />
// //         <div
// //           style={{
// //             padding: "25px",
// //             flex: 1,
// //             overflowY: "auto",
// //             background: "#f0f2f5",
// //           }}
// //         >
// //           {renderContent()}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default RmLayout;








// // File: src/components/rm/RmLayout.jsx
// import React, { useState } from "react";
// import { Menu } from "antd";
// import { useNavigate } from "react-router-dom";
// import {
//   Inbox,
//   CheckCircle,
//   BarChart2,
//   Clock,
//   ClipboardList,
//   FileText,
//   ListChecks,
// } from "lucide-react";

// // Import your RM components
// import MyQueue from "../../pages/rm/MyQueue";
// import Completed from "../../pages/rm/Completed";
// import ReportsPage from "../../pages/rm/Reports";
// import RmChecklistPage from "../../pages/rm/RmChecklistPage";
// import Navbar from "../Navbar";

// const Sidebar = ({
//   selectedKey,
//   setSelectedKey,
//   collapsed,
//   toggleCollapse,
//   navigate,
// }) => {
//   const handleClick = (e) => {
//     console.log("Menu clicked:", e.key);
    
//     // Handle deferral submenu items
//     if (e.key === "requestdeferral") {
//       navigate("/rm/deferrals/request");
//       return;
//     }
//     if (e.key === "pendingdeferral") {
//       navigate("/rm/deferrals/pending");
//       return;
//     }
    
//     setSelectedKey(e.key);
//   };

//   return (
//     <div
//       style={{
//         width: collapsed ? 80 : 260,
//         background: "linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)",
//         color: "white",
//         transition: "0.25s ease",
//         position: "relative",
//         display: "flex",
//         flexDirection: "column",
//         boxShadow: "2px 0 10px rgba(0,0,0,0.15)",
//         height: "100vh",
//       }}
//     >
//       <div
//         style={{
//           padding: collapsed ? "20px 0" : "25px 20px",
//           fontSize: collapsed ? 28 : 24,
//           fontWeight: "bold",
//           letterSpacing: collapsed ? 2 : 1,
//           textAlign: collapsed ? "center" : "left",
//         }}
//       >
//         {collapsed ? "RM" : "RM Dashboard"}
//       </div>

//       <Menu
//         theme="dark"
//         mode="inline"
//         selectedKeys={[selectedKey]}
//         onClick={handleClick}
//         style={{ background: "transparent", borderRight: "none", fontSize: 14 }}
//         inlineCollapsed={collapsed}
//         items={[
//           {
//             key: "allchecklists",
//             label: "All Checklists",
//             icon: <Inbox size={16} style={{ color: "#e5e7eb" }} />,
//           },
//           {
//             key: "myqueue",
//             label: "My Queue",
//             icon: <ClipboardList size={20} style={{ color: "#e5e7eb" }} />,
//           },
//           {
//             key: "completed",
//             label: "Completed",
//             icon: <CheckCircle size={16} style={{ color: "#e5e7eb" }} />,
//           },
//           {
//             key: "deferral",
//             label: "Deferrals",
//             icon: <Clock size={16} style={{ color: "#e5e7eb" }} />,
//             children: [
//               {
//                 key: "requestdeferral",
//                 label: "Request Deferral",
//                 icon: <FileText size={14} style={{ color: "#e5e7eb" }} />,
//               },
//               {
//                 key: "pendingdeferral",
//                 label: "Pending Deferrals",
//                 icon: <ListChecks size={14} style={{ color: "#e5e7eb" }} />,
//               },
//             ],
//           },
//           {
//             key: "reports",
//             label: "Reports",
//             icon: <BarChart2 size={16} style={{ color: "#e5e7eb" }} />,
//           },
//         ]}
//       />

//       <div style={{ marginTop: "auto", padding: 20, textAlign: "center" }}>
//         <button
//           onClick={toggleCollapse}
//           style={{
//             width: "100%",
//             padding: "10px 0",
//             borderRadius: 8,
//             border: "none",
//             background: "rgba(255,255,255,0.1)",
//             color: "white",
//             fontWeight: 500,
//             cursor: "pointer",
//             transition: "0.2s",
//             fontSize: "14px",
//           }}
//           onMouseEnter={(e) => {
//             e.target.style.background = "rgba(255,255,255,0.15)";
//           }}
//           onMouseLeave={(e) => {
//             e.target.style.background = "rgba(255,255,255,0.1)";
//           }}
//         >
//           {collapsed ? "Expand" : "Collapse"}
//         </button>
//       </div>
//     </div>
//   );
// };

// const RmLayout = ({ userId, rmId }) => {
//   const navigate = useNavigate();
//   const [selectedKey, setSelectedKey] = useState("myqueue");
//   const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

//   const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

//   const renderContent = () => {
//     console.log("Rendering RM content for:", selectedKey);
//     console.log("User ID:", userId || "rm_current");

//     try {
//       switch (selectedKey) {
//         case "myqueue":
//           return <MyQueue userId={userId || "rm_current"} />;
//         case "completed":
//           return <Completed userId={userId || "rm_current"} />;
//         case "allchecklists":
//           return <RmChecklistPage userId={userId || "rm_current"} />;
//         case "reports":
//           return <ReportsPage userId={userId || "rm_current"} />;
//         case "requestdeferral":
//         case "pendingdeferral":
//           // These will be handled by navigation to separate deferral page
//           return (
//             <div style={{
//               display: "flex",
//               flexDirection: "column",
//               alignItems: "center",
//               justifyContent: "center",
//               height: "100%",
//               padding: "40px"
//             }}>
//               <h2 style={{ color: "#1e40af", marginBottom: "20px" }}>
//                 Redirecting to Deferrals...
//               </h2>
//               <p>You will be redirected to the deferral management page.</p>
//             </div>
//           );
//         default:
//           return <MyQueue userId={userId || "rm_current"} />;
//       }
//     } catch (error) {
//       console.error("Error rendering content:", error);
//       return (
//         <div style={{ padding: 25 }}>
//           <div
//             style={{
//               backgroundColor: "#fff2f0",
//               padding: 20,
//               borderRadius: 8,
//               border: "1px solid #ffccc7",
//             }}
//           >
//             <h3 style={{ color: "#ff4d4f" }}>Error Loading Page</h3>
//             <p>{error.message}</p>
//             <button
//               onClick={() => window.location.reload()}
//               style={{
//                 marginTop: 10,
//                 padding: "8px 16px",
//                 backgroundColor: "#1e40af",
//                 color: "white",
//                 border: "none",
//                 borderRadius: 4,
//                 cursor: "pointer",
//               }}
//             >
//               Reload Page
//             </button>
//           </div>
//         </div>
//       );
//     }
//   };

//   return (
//     <div
//       style={{
//         display: "flex",
//         height: "100vh",
//         overflow: "hidden",
//         background: "#f0f2f5",
//       }}
//     >
//       <Sidebar
//         selectedKey={selectedKey}
//         setSelectedKey={setSelectedKey}
//         collapsed={sidebarCollapsed}
//         toggleCollapse={toggleSidebar}
//         navigate={navigate}
//       />
//       <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
//         <Navbar toggleSidebar={toggleSidebar} />
//         <div
//           style={{
//             padding: "25px",
//             flex: 1,
//             overflowY: "auto",
//             background: "#f0f2f5",
//           }}
//         >
//           {renderContent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default RmLayout;










// File: src/components/rm/RmLayout.jsx
import React, { useState } from "react";
import { Menu } from "antd";
import { useNavigate, Routes, Route, useLocation } from "react-router-dom";
import {
  Inbox,
  CheckCircle,
  BarChart2,
  Clock,
  ClipboardList,
  FileText,
  ListChecks,
} from "lucide-react";

// Import your RM components
import MyQueue from "../../pages/rm/MyQueue";
import Completed from "../../pages/rm/Completed";
import ReportsPage from "../../pages/rm/Reports";
import RmChecklistPage from "../../pages/rm/RmChecklistPage";
import Navbar from "../Navbar";

// Import Deferral Components
import DeferralForm from "../../pages/deferrals/DeferralForm";
import DeferralPending from "../../pages/deferrals/DeferralPending";

const Sidebar = ({
  selectedKey,
  setSelectedKey,
  collapsed,
  toggleCollapse,
  navigate,
}) => {
  const location = useLocation();
  
  const handleClick = (e) => {
    console.log("Menu clicked:", e.key);
    
    // Handle deferral routes
    if (e.key === "requestdeferral") {
      navigate("/rm/deferrals/request");
      return;
    }
    if (e.key === "pendingdeferral") {
      navigate("/rm/deferrals/pending");
      return;
    }
    
    // Handle other routes
    if (e.key === "deferral") {
      navigate("/rm/deferrals/request");
      return;
    }
    
    setSelectedKey(e.key);
    navigate(`/rm/${e.key}`);
  };

  // Determine selected key from path
  const getSelectedKeyFromPath = () => {
    const path = location.pathname;
    if (path.includes("/rm/deferrals/request")) return "requestdeferral";
    if (path.includes("/rm/deferrals/pending")) return "pendingdeferral";
    if (path.includes("/rm/allchecklists")) return "allchecklists";
    if (path.includes("/rm/myqueue")) return "myqueue";
    if (path.includes("/rm/completed")) return "completed";
    if (path.includes("/rm/reports")) return "reports";
    return selectedKey;
  };

  return (
    <div
      style={{
        width: collapsed ? 80 : 260,
        background: "linear-gradient(180deg, #1e3a8a 0%, #1e40af 100%)",
        color: "white",
        transition: "0.25s ease",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        boxShadow: "2px 0 10px rgba(0,0,0,0.15)",
        height: "100vh",
      }}
    >
      <div
        style={{
          padding: collapsed ? "20px 0" : "25px 20px",
          fontSize: collapsed ? 28 : 24,
          fontWeight: "bold",
          letterSpacing: collapsed ? 2 : 1,
          textAlign: collapsed ? "center" : "left",
        }}
      >
        {collapsed ? "RM" : "RM Dashboard"}
      </div>

      <Menu
        theme="dark"
        mode="inline"
        selectedKeys={[getSelectedKeyFromPath()]}
        onClick={handleClick}
        style={{ background: "transparent", borderRight: "none", fontSize: 14 }}
        inlineCollapsed={collapsed}
        items={[
          {
            key: "allchecklists",
            label: "All Checklists",
            icon: <Inbox size={16} style={{ color: "#e5e7eb" }} />,
          },
          {
            key: "myqueue",
            label: "My Queue",
            icon: <ClipboardList size={20} style={{ color: "#e5e7eb" }} />,
          },
          {
            key: "completed",
            label: "Completed",
            icon: <CheckCircle size={16} style={{ color: "#e5e7eb" }} />,
          },
          {
            key: "deferral",
            label: "Deferrals",
            icon: <Clock size={16} style={{ color: "#e5e7eb" }} />,
            children: [
              {
                key: "requestdeferral",
                label: "Request Deferral",
                icon: <FileText size={14} style={{ color: "#e5e7eb" }} />,
              },
              {
                key: "pendingdeferral",
                label: "Pending Deferrals",
                icon: <ListChecks size={14} style={{ color: "#e5e7eb" }} />,
              },
            ],
          },
          {
            key: "reports",
            label: "Reports",
            icon: <BarChart2 size={16} style={{ color: "#e5e7eb" }} />,
          },
        ]}
      />

      <div style={{ marginTop: "auto", padding: 20, textAlign: "center" }}>
        <button
          onClick={toggleCollapse}
          style={{
            width: "100%",
            padding: "10px 0",
            borderRadius: 8,
            border: "none",
            background: "rgba(255,255,255,0.1)",
            color: "white",
            fontWeight: 500,
            cursor: "pointer",
            transition: "0.2s",
            fontSize: "14px",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "rgba(255,255,255,0.15)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "rgba(255,255,255,0.1)";
          }}
        >
          {collapsed ? "Expand" : "Collapse"}
        </button>
      </div>
    </div>
  );
};

const RmLayout = ({ userId, rmId }) => {
  const navigate = useNavigate();
  const [selectedKey, setSelectedKey] = useState("myqueue");
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const toggleSidebar = () => setSidebarCollapsed(!sidebarCollapsed);

  const renderContent = () => {
    console.log("Rendering RM content for:", selectedKey);
    console.log("User ID:", userId || "rm_current");

    try {
      switch (selectedKey) {
        case "myqueue":
          return <MyQueue userId={userId || "rm_current"} />;
        case "completed":
          return <Completed userId={userId || "rm_current"} />;
        case "allchecklists":
          return <RmChecklistPage userId={userId || "rm_current"} />;
        case "reports":
          return <ReportsPage userId={userId || "rm_current"} />;
        default:
          return <MyQueue userId={userId || "rm_current"} />;
      }
    } catch (error) {
      console.error("Error rendering content:", error);
      return (
        <div style={{ padding: 25 }}>
          <div
            style={{
              backgroundColor: "#fff2f0",
              padding: 20,
              borderRadius: 8,
              border: "1px solid #ffccc7",
            }}
          >
            <h3 style={{ color: "#ff4d4f" }}>Error Loading Page</h3>
            <p>{error.message}</p>
            <button
              onClick={() => window.location.reload()}
              style={{
                marginTop: 10,
                padding: "8px 16px",
                backgroundColor: "#1e40af",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        background: "#f0f2f5",
      }}
    >
      <Sidebar
        selectedKey={selectedKey}
        setSelectedKey={setSelectedKey}
        collapsed={sidebarCollapsed}
        toggleCollapse={toggleSidebar}
        navigate={navigate}
      />
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        <Navbar toggleSidebar={toggleSidebar} />
        <div
          style={{
            padding: "25px",
            flex: 1,
            overflowY: "auto",
            background: "#f0f2f5",
          }}
        >
          <Routes>
            {/* Main RM Routes */}
            <Route path="/" element={renderContent()} />
            <Route path="/allchecklists" element={<RmChecklistPage userId={userId || "rm_current"} />} />
            <Route path="/myqueue" element={<MyQueue userId={userId || "rm_current"} />} />
            <Route path="/completed" element={<Completed userId={userId || "rm_current"} />} />
            <Route path="/reports" element={<ReportsPage userId={userId || "rm_current"} />} />
            
            {/* Deferral Routes */}
            <Route path="/deferrals">
              <Route path="request" element={<DeferralForm userId={userId || "rm_current"} />} />
              <Route path="pending" element={<DeferralPending userId={userId || "rm_current"} />} />
            </Route>
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default RmLayout;