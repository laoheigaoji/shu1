/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Profile from './pages/Profile';
import Recharge from './pages/Recharge';
import Settings from './pages/Settings';
import MerchantList from './pages/MerchantList';
import Announcement from './pages/Announcement';
import PredictionDetail from './pages/PredictionDetail';
import Feedback from './pages/Feedback';
import MerchantApply from './pages/MerchantApply';

// Placeholder components for missing routes
const MessagesPage = () => (
  <div className="flex flex-col min-h-screen bg-gray-50 items-center justify-center text-gray-400">
    <p>暂无消息</p>
  </div>
);

const OrdersPage = () => (
  <div className="flex flex-col min-h-screen bg-gray-50 items-center justify-center text-gray-400">
    <p>暂无订单</p>
  </div>
);

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/messages" element={<MessagesPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/profile" element={<Profile />} />
        </Route>
        
        {/* Full screen pages (no bottom nav) */}
        <Route path="/recharge" element={<Recharge />} />
        <Route path="/settings" element={<Settings />} />
        <Route path="/merchants" element={<MerchantList />} />
        <Route path="/announcement/:id" element={<Announcement />} />
        <Route path="/detail/:id" element={<PredictionDetail />} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/merchant-apply" element={<MerchantApply />} />
      </Routes>
    </BrowserRouter>
  );
}
