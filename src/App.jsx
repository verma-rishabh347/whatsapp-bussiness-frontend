import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Dashboard from './components/user/dashboard/Dashboard'
import Layout from './pages/user/UserPage'
import ConversationSidebar from './components/user/conversation/ConversationSidebar'
import Sidebar from './components/user/leftsidebar/Sidebar'
import Conversation from './components/user/conversation/Conversation'
import UserPage from './pages/user/UserPage'
import SetupGuide from './components/user/setup/SetupGuide'
import Template from './components/user/templates/Template'
import UserProfile from './components/user/profile/UserProfile'
import Notification from './components/user/notification/Notification'
import SignInPage from './pages/Auth/SignInPage'
import SignupPage from './pages/Auth/SignUpPage'
import VerifyOtp from './pages/Auth/VerifyOtp'
import ConnectWhatsapp from './pages/Auth/ConnectWhatsapp'
import AdminPage from './pages/admin/AdminPage'
import AdminDashboard from './components/admin/dashbord/AdminDashboard'
import AdminConverstation from './components/admin/conversations/AdminConverstation'
import AdminTemplate from './components/admin/admintemplate/AdminTemplate'
import AdminWhatsAppNumbers from './components/admin/whatsappnumbers/AdminWhatsAppNumbers'
import ChangePassword from './pages/Auth/ChangePassword'
import ForgotPassword from './pages/Auth/ForgotPassword'
import Broadcast from './components/user/conversation/brodcast/Broadcast'
import ResetPassword from './pages/Auth/ResetPassword'
import ContactList from './components/user/contactList/ContactList'
import ContactCategories from './components/user/contactcatogry/ContactCategories'
import TemplateCatogery from './components/user/templatecatogry/TemplateCatogery'
import SelectTemplate from './components/user/conversation/brodcast/SelectTemplate'
import TemplatePreview from './components/user/templates/TemplatePreview'
import SendSuccessfully from './components/user/conversation/brodcast/SendSuccessfully'
import BroadcastLayout from './components/user/conversation/brodcast/BroadcastLayout'
import Preview from './components/user/conversation/brodcast/Preview'
import AddTemplate from './components/user/templates/AddTemplate'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <BrowserRouter>

      <Routes>

        <Route path="/" element={<Navigate to="/signin" replace />} />
        <Route path="signin" element={<SignInPage/>} />
        <Route path="signup" element={<SignupPage/>} />
        <Route path='verifyotp'  element={<VerifyOtp/>} />
        <Route path='connectwhatsapp'  element={<ConnectWhatsapp/>} />
        <Route path='changepassword'  element={<ChangePassword/>} />
        <Route path='forgotpassword'  element={<ForgotPassword/>} />
        <Route path='resetpassword'  element={<ResetPassword/>} />







        <Route path='user' element={<UserPage />}>

          <Route path="dashboard" element={<Dashboard />} />
          <Route path="conversations" element={<Conversation/>} />
          <Route path='setupguide' element={<SetupGuide/>}/>
          <Route path='template' element={<Template/>}/>
          
       
          <Route path='addtemplate' element={<AddTemplate/>}/>
          <Route path='userprofile' element={<UserProfile />}  />
          <Route path='notification' element={<Notification/>} />

          
          
          
          <Route path="broadcast" element={<BroadcastLayout />}>

          <Route index element={<Broadcast />} />

          <Route path="template" element={<SelectTemplate />} />

          <Route path="preview" element={<Preview />} />

        </Route>







          <Route path='contactlist' element={<ContactList/>} />
          <Route path='contactcategories' element={<ContactCategories/>} />
          <Route path='templatecatogery' element={<TemplateCatogery/>} />



        </Route>

        <Route path='admin' element={<AdminPage />}>

          <Route path="admindashboard" element={<AdminDashboard/>} />
          <Route path="adminwhatsappnumbers" element={<AdminWhatsAppNumbers/>} />
          <Route path="adminconverstation" element={<AdminConverstation/>} />
          <Route path="admintemplate" element={<AdminTemplate/>} />


        </Route>







      </Routes>

    </BrowserRouter>
   </>               
  )
}

export default App
