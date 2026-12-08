// 화면 주소 모음 — 주소마다 화면 컴포넌트 하나씩
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import StatusBar from './components/StatusBar.jsx';
import SystemNav from './components/SystemNav.jsx';
import Splash from './screens/Splash/Splash.jsx';
import Login from './screens/Login/Login.jsx';
import Onboarding from './screens/Onboarding/Onboarding.jsx';
import { STEP_ROUTES } from './screens/Onboarding/steps.js';
import Home from './screens/Home/Home.jsx';
import Record from './screens/Record/Record.jsx';
import Report from './screens/Report/Report.jsx';
import ReportCompare from './screens/Report/ReportCompare.jsx';
import ReportDetail from './screens/Report/ReportDetail.jsx';
import AiPage from './screens/AI/AiPage.jsx';
import MyPage from './screens/My/MyPage.jsx';
import ProfileEdit from './screens/My/ProfileEdit.jsx';
import Account from './screens/My/Account.jsx';
import DataManage from './screens/My/DataManage.jsx';
import Withdraw from './screens/My/Withdraw.jsx';
import Inquiry from './screens/My/Inquiry.jsx';
import Terms from './screens/My/Terms.jsx';
import LegalDoc from './screens/My/LegalDoc.jsx';

export default function App() {
  const { pathname } = useLocation();
  const bars = pathname !== '/'; // 스플래시만 위·아래 바 없이
  return (
    <div className="app">
      {bars && <StatusBar />}
      <div className="app__body">
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/login" element={<Login />} />
        <Route path="/onboarding" element={<Onboarding />}>
          <Route index element={<Navigate to="welcome" replace />} />
          {STEP_ROUTES.map(({ path, Component }) => <Route key={path} path={path} element={<Component />} />)}
          <Route path="*" element={<Navigate to="welcome" replace />} />
        </Route>
        <Route path="/home" element={<Home />} />
        <Route path="/record" element={<Record />} />
        <Route path="/report" element={<Report />} />
        <Route path="/report/sessions" element={<Report />} />
        <Route path="/report/compare" element={<ReportCompare />} />
        <Route path="/report/session/:id" element={<ReportDetail />} />
        <Route path="/ai" element={<AiPage />} />
        <Route path="/my" element={<MyPage />} />
        <Route path="/my/profile" element={<ProfileEdit />} />
        <Route path="/my/account" element={<Account />} />
        <Route path="/my/account/data" element={<DataManage />} />
        <Route path="/my/account/withdraw" element={<Withdraw />} />
        <Route path="/my/inquiry" element={<Inquiry />} />
        <Route path="/my/terms" element={<Terms />} />
        <Route path="/my/terms/:doc" element={<LegalDoc />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      </div>
      {bars && <SystemNav />}
    </div>
  );
}
