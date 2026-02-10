// // // // src/App.js - أرجعه كما كان بالضبط
// // // import React, { useState } from "react";
// // // import {
// // //   BrowserRouter as Router,
// // //   Routes,
// // //   Route,
// // //   Navigate,
// // // } from "react-router-dom";
// // // import Layout from "./components/layout/Layout";

// // // // استيراد جميع الصفحات
// // // import LoginPage from "./pages/Admin/LoginPage";
// // // import DashboardPage from "./pages/Admin/DashboardPage";
// // // import InventoryPage from "./pages/Admin/InventoryPage";
// // // import AppointmentsPage from "./pages/Admin/AppointmentsPage";
// // // import BloodSalesPage from "./pages/Admin/BloodSalesPage";
// // // import ReportsPage from "./pages/Admin/ReportsPage";
// // // import SettingsPage from "./pages/Admin/SettingsPage";
// // // import HospitalPage from "./pages/Admin/HospitalPage";

// // // function App() {
// // //   // حالة تسجيل الدخول
// // //   const [isAuthenticated, setIsAuthenticated] = useState(() => {
// // //     const auth = localStorage.getItem("bloodBankAuth");
// // //     console.log("Auth from localStorage:", auth);
// // //     return auth === "true";
// // //   });

// // //   const [user, setUser] = useState(() => {
// // //     const savedUser = localStorage.getItem("bloodBankUser");
// // //     return savedUser ? JSON.parse(savedUser) : { name: "المشرف" };
// // //   });

// // //   console.log("Current auth state:", isAuthenticated);

// // //   const handleLogin = (userData) => {
// // //     console.log("Login called with:", userData);
// // //     setIsAuthenticated(true);
// // //     setUser(userData);
// // //     localStorage.setItem("bloodBankAuth", "true");
// // //     localStorage.setItem("bloodBankUser", JSON.stringify(userData));
// // //   };

// // //   const handleLogout = () => {
// // //     console.log("Logout called");
// // //     setIsAuthenticated(false);
// // //     setUser(null);
// // //     localStorage.removeItem("bloodBankAuth");
// // //     localStorage.removeItem("bloodBankUser");
// // //   };

// // //   return (
// // //     <Router>
// // //       <Routes>
// // //         {/* الصفحة الرئيسية */}
// // //         <Route path="/" element={<Navigate to="/login" replace />} />

// // //         {/* صفحة تسجيل الدخول */}
// // //         <Route
// // //           path="/login"
// // //           element={
// // //             !isAuthenticated ? (
// // //               <div>
// // //                 <LoginPage onLogin={handleLogin} />
// // //               </div>
// // //             ) : (
// // //               <Navigate to="/dashboard" replace />
// // //             )
// // //           }
// // //         />

// // //         {/* جميع الصفحات المحمية تستخدم نفس الـ Layout */}
// // //         <Route element={<Layout user={user} onLogout={handleLogout} />}>
// // //           <Route
// // //             path="/dashboard"
// // //             element={
// // //               isAuthenticated ? (
// // //                 <DashboardPage user={user} />
// // //               ) : (
// // //                 <Navigate to="/login" replace />
// // //               )
// // //             }
// // //           />

// // //           <Route
// // //             path="/inventory"
// // //             element={
// // //               isAuthenticated ? (
// // //                 <InventoryPage user={user} />
// // //               ) : (
// // //                 <Navigate to="/login" replace />
// // //               )
// // //             }
// // //           />

// // //           <Route
// // //             path="/appointments"
// // //             element={
// // //               isAuthenticated ? (
// // //                 <AppointmentsPage user={user} />
// // //               ) : (
// // //                 <Navigate to="/login" replace />
// // //               )
// // //             }
// // //           />

// // //           <Route
// // //             path="/blood-sales"
// // //             element={
// // //               isAuthenticated ? (
// // //                 <BloodSalesPage user={user} />
// // //               ) : (
// // //                 <Navigate to="/login" replace />
// // //               )
// // //             }
// // //           />

// // //           <Route
// // //             path="/reports"
// // //             element={
// // //               isAuthenticated ? (
// // //                 <ReportsPage user={user} />
// // //               ) : (
// // //                 <Navigate to="/login" replace />
// // //               )
// // //             }
// // //           />

// // //           <Route
// // //             path="/settings"
// // //             element={
// // //               isAuthenticated ? (
// // //                 <SettingsPage user={user} />
// // //               ) : (
// // //                 <Navigate to="/login" replace />
// // //               )
// // //             }
// // //           />
// // //         </Route>

// // //         {/* صفحة 404 */}
// // //         <Route
// // //           path="*"
// // //           element={
// // //             <div
// // //               style={{
// // //                 padding: "50px",
// // //                 textAlign: "center",
// // //                 direction: "rtl",
// // //               }}
// // //             >
// // //               <h1 style={{ color: "#d32f2f" }}>404 - الصفحة غير موجودة</h1>
// // //               <button
// // //                 onClick={() =>
// // //                   (window.location.href = isAuthenticated
// // //                     ? "/dashboard"
// // //                     : "/login")
// // //                 }
// // //                 style={{
// // //                   padding: "10px 20px",
// // //                   margin: "10px",
// // //                   background: "#d32f2f",
// // //                   color: "white",
// // //                   border: "none",
// // //                   borderRadius: "5px",
// // //                   cursor: "pointer",
// // //                 }}
// // //               >
// // //                 {isAuthenticated
// // //                   ? "العودة للوحة التحكم"
// // //                   : "العودة لتسجيل الدخول"}
// // //               </button>
// // //             </div>
// // //           }
// // //         />
// // //       </Routes>
// // //     </Router>
// // //   );
// // // }

// // // export default App;

// // import React, { useState } from "react";
// // import {
// //   BrowserRouter as Router,
// //   Routes,
// //   Route,
// //   Navigate,
// // } from "react-router-dom";
// // import Layout from "./components/layout/Layout";

// // // استيراد جميع الصفحات
// // import LoginPage from "./pages/Admin/LoginPage";
// // import DashboardPage from "./pages/Admin/DashboardPage";
// // import InventoryPage from "./pages/Admin/InventoryPage";
// // import AppointmentsPage from "./pages/Admin/AppointmentsPage";
// // import BloodSalesPage from "./pages/Admin/BloodSalesPage";
// // import ReportsPage from "./pages/Admin/ReportsPage";
// // import SettingsPage from "./pages/Admin/SettingsPage";
// // import HospitalPage from "./pages/Admin/HospitalPage";

// // function App() {
// //   // حالة تسجيل الدخول
// //   const [isAuthenticated, setIsAuthenticated] = useState(() => {
// //     const auth = localStorage.getItem("bloodBankAuth");
// //     return auth === "true";
// //   });

// //   const [user, setUser] = useState(() => {
// //     const savedUser = localStorage.getItem("bloodBankUser");
// //     return savedUser ? JSON.parse(savedUser) : { name: "المشرف" };
// //   });

// //   const handleLogin = (userData) => {
// //     setIsAuthenticated(true);
// //     setUser(userData);
// //     localStorage.setItem("bloodBankAuth", "true");
// //     localStorage.setItem("bloodBankUser", JSON.stringify(userData));
// //   };

// //   const handleLogout = () => {
// //     setIsAuthenticated(false);
// //     setUser(null);
// //     localStorage.removeItem("bloodBankAuth");
// //     localStorage.removeItem("bloodBankUser");
// //   };

// //   return (
// //     <Router>
// //       <Routes>
// //         {/* الصفحة الرئيسية */}
// //         <Route path="/" element={<Navigate to="/login" replace />} />

// //         {/* صفحة تسجيل الدخول */}
// //         <Route
// //           path="/login"
// //           element={
// //             !isAuthenticated ? (
// //               <LoginPage onLogin={handleLogin} />
// //             ) : (
// //               <Navigate to="/dashboard" replace />
// //             )
// //           }
// //         />

// //         {/* جميع الصفحات المحمية تستخدم نفس الـ Layout */}
// //         <Route element={<Layout user={user} onLogout={handleLogout} />}>
// //           <Route
// //             path="/dashboard"
// //             element={
// //               isAuthenticated ? (
// //                 <DashboardPage user={user} />
// //               ) : (
// //                 <Navigate to="/login" replace />
// //               )
// //             }
// //           />

// //           <Route
// //             path="/inventory"
// //             element={
// //               isAuthenticated ? (
// //                 <InventoryPage user={user} />
// //               ) : (
// //                 <Navigate to="/login" replace />
// //               )
// //             }
// //           />

// //           <Route
// //             path="/appointments"
// //             element={
// //               isAuthenticated ? (
// //                 <AppointmentsPage user={user} />
// //               ) : (
// //                 <Navigate to="/login" replace />
// //               )
// //             }
// //           />

// //           <Route
// //             path="/blood-sales"
// //             element={
// //               isAuthenticated ? (
// //                 <BloodSalesPage user={user} />
// //               ) : (
// //                 <Navigate to="/login" replace />
// //               )
// //             }
// //           />

// //           {/* Sidan för sjukhuset lagd till i original-strukturen */}
// //           <Route
// //             path="/hospitals"
// //             element={
// //               isAuthenticated ? (
// //                 <HospitalPage user={user} />
// //               ) : (
// //                 <Navigate to="/login" replace />
// //               )
// //             }
// //           />

// //           <Route
// //             path="/reports"
// //             element={
// //               isAuthenticated ? (
// //                 <ReportsPage user={user} />
// //               ) : (
// //                 <Navigate to="/login" replace />
// //               )
// //             }
// //           />

// //           <Route
// //             path="/settings"
// //             element={
// //               isAuthenticated ? (
// //                 <SettingsPage user={user} />
// //               ) : (
// //                 <Navigate to="/login" replace />
// //               )
// //             }
// //           />
// //         </Route>

// //         {/* صفحة 404 */}
// //         <Route
// //           path="*"
// //           element={
// //             <div
// //               style={{ padding: "50px", textAlign: "center", direction: "rtl" }}
// //             >
// //               <h1 style={{ color: "#d32f2f" }}>404 - الصفحة غير موجودة</h1>
// //               <button
// //                 onClick={() =>
// //                   (window.location.href = isAuthenticated
// //                     ? "/dashboard"
// //                     : "/login")
// //                 }
// //                 style={{
// //                   padding: "10px 20px",
// //                   margin: "10px",
// //                   background: "#d32f2f",
// //                   color: "white",
// //                   border: "none",
// //                   borderRadius: "5px",
// //                   cursor: "pointer",
// //                 }}
// //               >
// //                 {isAuthenticated
// //                   ? "العودة للوحة التحكم"
// //                   : "العودة لتسجيل الدخول"}
// //               </button>
// //             </div>
// //           }
// //         />
// //       </Routes>
// //     </Router>
// //   );
// // }

// // export default App;

// import React, { useState } from "react";
// import {
//   BrowserRouter as Router,
//   Routes,
//   Route,
//   Navigate,
// } from "react-router-dom";
// import Layout from "./components/layout/Layout";

// // استيراد جميع الصفحات
// import LoginPage from "./pages/Admin/LoginPage";
// import DashboardPage from "./pages/Admin/DashboardPage";
// import InventoryPage from "./pages/Admin/InventoryPage";
// import AppointmentsPage from "./pages/Admin/AppointmentsPage";
// import BloodSalesPage from "./pages/Admin/BloodSalesPage";
// import ReportsPage from "./pages/Admin/ReportsPage";
// import SettingsPage from "./pages/Admin/SettingsPage";
// import HospitalPage from "./pages/Admin/HospitalPage";

// function App() {
//   // 1. حالة تسجيل الدخول
//   const [isAuthenticated, setIsAuthenticated] = useState(() => {
//     const auth = localStorage.getItem("bloodBankAuth");
//     return auth === "true";
//   });

//   const [user, setUser] = useState(() => {
//     const savedUser = localStorage.getItem("bloodBankUser");
//     return savedUser ? JSON.parse(savedUser) : { name: "المشرف" };
//   });

//   // 2. حالة الطلبات والاشعارات (الجديد)
//   const [sharedOrders, setSharedOrders] = useState([]);
//   const [notifications, setNotifications] = useState(0);

//   // وظيفة لاستلام طلبات المستشفيات
//   const handleNewOrder = (orderData) => {
//     const orderWithDetails = {
//       ...orderData,
//       id: `ORD-${Date.now()}`,
//       status: "طلب جديد",
//       timestamp: new Date().toLocaleString("ar-EG"),
//     };

//     setSharedOrders((prev) => [orderWithDetails, ...prev]);
//     setNotifications((prev) => prev + 1); // زيادة عدد الاشعارات
//   };

//   const handleLogin = (userData) => {
//     setIsAuthenticated(true);
//     setUser(userData);
//     localStorage.setItem("bloodBankAuth", "true");
//     localStorage.setItem("bloodBankUser", JSON.stringify(userData));
//   };

//   const handleLogout = () => {
//     setIsAuthenticated(false);
//     setUser(null);
//     localStorage.removeItem("bloodBankAuth");
//     localStorage.removeItem("bloodBankUser");
//   };

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Navigate to="/login" replace />} />

//         <Route
//           path="/login"
//           element={
//             !isAuthenticated ? (
//               <LoginPage onLogin={handleLogin} />
//             ) : (
//               <Navigate to="/dashboard" replace />
//             )
//           }
//         />

//         {/* تمرير الاشعارات إلى الـ Layout ليظهر الرقم في القائمة الجانبية */}
//         <Route
//           element={
//             <Layout
//               user={user}
//               onLogout={handleLogout}
//               notifications={notifications}
//             />
//           }
//         >
//           <Route
//             path="/dashboard"
//             element={
//               isAuthenticated ? (
//                 <DashboardPage user={user} />
//               ) : (
//                 <Navigate to="/login" replace />
//               )
//             }
//           />

//           <Route
//             path="/inventory"
//             element={
//               isAuthenticated ? (
//                 <InventoryPage user={user} />
//               ) : (
//                 <Navigate to="/login" replace />
//               )
//             }
//           />

//           <Route
//             path="/appointments"
//             element={
//               isAuthenticated ? (
//                 <AppointmentsPage user={user} />
//               ) : (
//                 <Navigate to="/login" replace />
//               )
//             }
//           />

//           {/* صفحة المبيعات تستلم الطلبات الخارجية */}
//           <Route
//             path="/blood-sales"
//             element={
//               isAuthenticated ? (
//                 <BloodSalesPage
//                   user={user}
//                   externalSales={sharedOrders}
//                   clearNotifications={() => setNotifications(0)}
//                 />
//               ) : (
//                 <Navigate to="/login" replace />
//               )
//             }
//           />

//           {/* صفحة المستشفيات ترسل الطلبات */}
//           <Route
//             path="/hospitals"
//             element={
//               isAuthenticated ? (
//                 <HospitalPage user={user} onSendOrder={handleNewOrder} />
//               ) : (
//                 <Navigate to="/login" replace />
//               )
//             }
//           />

//           <Route
//             path="/reports"
//             element={
//               isAuthenticated ? (
//                 <ReportsPage user={user} />
//               ) : (
//                 <Navigate to="/login" replace />
//               )
//             }
//           />

//           <Route
//             path="/settings"
//             element={
//               isAuthenticated ? (
//                 <SettingsPage user={user} />
//               ) : (
//                 <Navigate to="/login" replace />
//               )
//             }
//           />
//         </Route>

//         <Route
//           path="*"
//           element={
//             <div
//               style={{ padding: "50px", textAlign: "center", direction: "rtl" }}
//             >
//               <h1 style={{ color: "#d32f2f" }}>404 - الصفحة غير موجودة</h1>
//               <button
//                 onClick={() =>
//                   (window.location.href = isAuthenticated
//                     ? "/dashboard"
//                     : "/login")
//                 }
//                 style={{
//                   padding: "10px 20px",
//                   margin: "10px",
//                   background: "#d32f2f",
//                   color: "white",
//                   border: "none",
//                   borderRadius: "5px",
//                   cursor: "pointer",
//                 }}
//               >
//                 {isAuthenticated
//                   ? "العودة للوحة التحكم"
//                   : "العودة لتسجيل الدخول"}
//               </button>
//             </div>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Layout from "./components/layout/Layout";

// استيراد جميع الصفحات
import LoginPage from "./pages/Admin/LoginPage";
import DashboardPage from "./pages/Admin/DashboardPage";
import InventoryPage from "./pages/Admin/InventoryPage";
import AppointmentsPage from "./pages/Admin/AppointmentsPage";
import BloodSalesPage from "./pages/Admin/BloodSalesPage";
import ReportsPage from "./pages/Admin/ReportsPage";
import SettingsPage from "./pages/Admin/SettingsPage";
import HospitalPage from "./pages/Admin/HospitalPage";

function App() {
  // 1. حالة تسجيل الدخول (Authentication)
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    const auth = localStorage.getItem("bloodBankAuth");
    return auth === "true";
  });

  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("bloodBankUser");
    return savedUser ? JSON.parse(savedUser) : { name: "المشرف" };
  });

  // 2. حالة الطلبات المشتركة (Shared Orders State)
  const [sharedOrders, setSharedOrders] = useState([]);
  const [notifications, setNotifications] = useState(0);

  // وظيفة لاستلام طلب جديد من صفحة المستشفى
  const handleNewOrder = (orderData) => {
    const orderWithDetails = {
      ...orderData,
      id: `ORD-${Date.now()}`,
      status: "pending", // قيد الانتظار
      timestamp: new Date().toLocaleTimeString("ar-EG"),
    };

    setSharedOrders((prev) => [orderWithDetails, ...prev]);
    setNotifications((prev) => prev + 1); // زيادة عدد التنبيهات
  };

  // وظيفة لتحديث حالة الطلب (عندما يضغط البنك على "قبول")
  const updateOrderStatus = (orderId, newStatus) => {
    setSharedOrders((prev) =>
      prev.map((order) =>
        order.id === orderId ? { ...order, status: newStatus } : order,
      ),
    );
  };

  // وظيفة تسجيل الدخول
  const handleLogin = (userData) => {
    setIsAuthenticated(true);
    setUser(userData);
    localStorage.setItem("bloodBankAuth", "true");
    localStorage.setItem("bloodBankUser", JSON.stringify(userData));
  };

  // وظيفة تسجيل الخروج
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    localStorage.removeItem("bloodBankAuth");
    localStorage.removeItem("bloodBankUser");
  };

  return (
    <Router>
      <Routes>
        {/* الصفحة الرئيسية: تحويل إلى تسجيل الدخول */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* صفحة تسجيل الدخول */}
        <Route
          path="/login"
          element={
            !isAuthenticated ? (
              <LoginPage onLogin={handleLogin} />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          }
        />

        {/* جميع الصفحات المحمية داخل Layout */}
        <Route
          element={
            <Layout
              user={user}
              onLogout={handleLogout}
              notifications={notifications} // عرض الرقم في القائمة الجانبية
            />
          }
        >
          <Route
            path="/dashboard"
            element={
              isAuthenticated ? (
                <DashboardPage user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/inventory"
            element={
              isAuthenticated ? (
                <InventoryPage user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/appointments"
            element={
              isAuthenticated ? (
                <AppointmentsPage user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* صفحة المبيعات: تستلم الطلبات وتحدث الحالة */}
          <Route
            path="/blood-sales"
            element={
              isAuthenticated ? (
                <BloodSalesPage
                  user={user}
                  externalSales={sharedOrders}
                  updateOrderStatus={updateOrderStatus} // هذه تجعل البنك قادراً على تغيير الحالة
                  clearNotifications={() => setNotifications(0)} // تصفير الإشعارات عند فتح الصفحة
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          {/* صفحة المستشفيات: ترسل الطلبات وتراقب الحالة */}
          <Route
            path="/hospitals"
            element={
              isAuthenticated ? (
                <HospitalPage
                  user={user}
                  onSendOrder={handleNewOrder}
                  externalSales={sharedOrders} // عرض الحالة المحدثة (اللون الأخضر)
                />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/reports"
            element={
              isAuthenticated ? (
                <ReportsPage user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />

          <Route
            path="/settings"
            element={
              isAuthenticated ? (
                <SettingsPage user={user} />
              ) : (
                <Navigate to="/login" replace />
              )
            }
          />
        </Route>

        {/* صفحة 404 */}
        <Route
          path="*"
          element={
            <div
              style={{ padding: "50px", textAlign: "center", direction: "rtl" }}
            >
              <h1 style={{ color: "#d32f2f" }}>404 - الصفحة غير موجودة</h1>
              <button
                onClick={() =>
                  (window.location.href = isAuthenticated
                    ? "/dashboard"
                    : "/login")
                }
                style={{
                  padding: "10px 20px",
                  margin: "10px",
                  background: "#d32f2f",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                العودة
              </button>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
