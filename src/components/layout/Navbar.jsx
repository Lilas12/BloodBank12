// /* eslint-disable react/prop-types */
// import React, { useState } from "react";
// import styled from "styled-components";
// import { NavLink, useNavigate } from "react-router-dom";
// import {
//   FaTachometerAlt,
//   FaTint,
//   FaCalendarCheck,
//   FaMoneyBillWave,
//   FaChartBar,
//   FaHospital,
//   FaCogs,
//   FaBars,
//   FaTimes,
//   FaSignOutAlt,
//   FaHistory,
// } from "react-icons/fa";

// const NavContainer = styled.header`
//   background: #0f172a;
//   color: white;
//   height: 80px;
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
//   padding: 0 2rem;
//   position: sticky;
//   top: 0;
//   z-index: 1000;
//   box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
//   direction: rtl;
// `;

// const RightSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 30px;
// `;

// const Logo = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 12px;
//   cursor: pointer;
//   transition: all 0.2s ease-in-out;

//   &:hover {
//     transform: translateY(-1px);
//     filter: brightness(1.2);
//   }

//   h2 {
//     font-size: 1.4rem;
//     margin: 0;
//     color: #ef4444; /* Röd färg för blodbank */
//     font-weight: 800;
//     white-space: nowrap;
//   }
// `;

// const NavLinksWrapper = styled.nav`
//   display: flex;
//   gap: 5px;

//   @media (max-width: 1200px) {
//     display: ${({ $isOpen }) => ($isOpen ? "flex" : "none")};
//     flex-direction: column;
//     position: absolute;
//     top: 80px;
//     right: 0;
//     width: 100%;
//     background: #0f172a;
//     padding: 20px;
//     border-top: 1px solid rgba(255, 255, 255, 0.1);
//   }
// `;

// const MenuLink = styled(NavLink)`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   padding: 10px 14px;
//   color: #94a3b8;
//   text-decoration: none;
//   border-radius: 10px;
//   transition: all 0.3s ease;
//   font-weight: 600;
//   font-size: 0.9rem;

//   &:hover {
//     background: rgba(255, 255, 255, 0.05);
//     color: white;
//   }

//   &.active {
//     background: #ef4444; /* Röd aktiv färg */
//     color: white;
//     box-shadow: 0 4px 12px rgba(239, 68, 68, 0.3);
//   }
// `;

// const LeftSection = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 15px;
// `;

// const StatusInfo = styled.div`
//   display: flex;
//   align-items: center;
//   gap: 8px;
//   color: #4ade80;
//   font-size: 0.8rem;
//   @media (max-width: 900px) {
//     display: none;
//   }
// `;

// const LogoutBtn = styled.button`
//   background: rgba(239, 68, 68, 0.15);
//   color: #ef4444;
//   border: 1px solid rgba(239, 68, 68, 0.2);
//   padding: 10px 18px;
//   border-radius: 10px;
//   font-weight: 700;
//   cursor: pointer;
//   display: flex;
//   align-items: center;
//   gap: 10px;
//   transition: all 0.2s;

//   &:hover {
//     background: #ef4444;
//     color: white;
//   }
// `;

// const MobileIcon = styled.div`
//   display: none;
//   cursor: pointer;
//   font-size: 1.5rem;
//   @media (max-width: 1200px) {
//     display: block;
//   }
// `;

// const Navbar = ({ onLogout }) => {
//   const [isOpen, setIsOpen] = useState(false);
//   const navigate = useNavigate();

//   // Här är alla dina länkar från Sidebar-listan
//   const menuItems = [
//     { name: "لوحة التحكم", to: "/dashboard", icon: <FaTachometerAlt /> },
//     { name: "المخزون", to: "/inventory", icon: <FaTint /> },
//     { name: "المواعيد", to: "/appointments", icon: <FaCalendarCheck /> },
//     { name: "بيع الدم", to: "/blood-sales", icon: <FaMoneyBillWave /> },
//     { name: "التقارير", to: "/reports", icon: <FaChartBar /> },
//     { name: "المستشفيات", to: "/hospitals", icon: <FaHospital /> },
//     { name: "الإعدادات", to: "/settings", icon: <FaCogs /> },
//   ];

//   return (
//     <NavContainer>
//       <RightSection>
//         <Logo onClick={() => navigate("/dashboard")}>
//           <FaTint size={28} color="#ef4444" />
//           <h2>بنك الدم الوطني</h2>
//         </Logo>

//         <NavLinksWrapper $isOpen={isOpen}>
//           {menuItems.map((item) => (
//             <MenuLink
//               key={item.to}
//               to={item.to}
//               onClick={() => setIsOpen(false)}
//             >
//               {item.icon}
//               <span>{item.name}</span>
//             </MenuLink>
//           ))}
//         </NavLinksWrapper>
//       </RightSection>

//       <LeftSection>
//         <StatusInfo>
//           <FaHistory />
//           <span>آخر تحديث: الآن</span>
//         </StatusInfo>

//         <LogoutBtn onClick={onLogout}>
//           <span>خروج</span>
//           <FaSignOutAlt />
//         </LogoutBtn>

//         <MobileIcon onClick={() => setIsOpen(!isOpen)}>
//           {isOpen ? <FaTimes /> : <FaBars />}
//         </MobileIcon>
//       </LeftSection>
//     </NavContainer>
//   );
// };

// export default Navbar;
