import { useState } from 'react';
import { caffeine_backend } from 'declarations/caffeine_backend';
import {Toaster} from 'react-hot-toast'
import {BrowserRouter as Router, Routes,Route} from 'react-router-dom'
import Home from './pages/Home';
import Waitlist from './pages/Waitlist';
import Jobs from './pages/Jobs';
import Companies from './pages/Companies';
import Talents from './pages/Talents';
import JobDetail from './pages/JobDetail';
import CompanyDetail from './pages/CompanyDetail';
import CompanyReg from './pages/CompanyReg';
import TalentReg from './pages/TalentReg';
import CompanyProfileEdit from './pages/CompanyProfileEdit';
import TalentProfileEdit from './pages/TalentProfileEdit';
import TalentApplications from './pages/TalentApplications';
import TalentUpdateProfile from './pages/TalentUpdateProfile';
import TalentMessages from './pages/TalentMessages';
import TalentSubscription from './pages/TalentSubscription';
import CompanySubsription from './pages/CompanySubsription';
import CompanyJobs from './pages/CompanyJobs';
import TermsConditions from './pages/TermsConditions';
import PrivacyPolicy from './pages/PrivacyPolicy';
import About from './pages/About';
import ContactSupport from './pages/ContactSupport';
import CompanyUpdateProfile from './pages/CompanyUpdateProfile';
import PostJob from './pages/PostJob';
import JobUpdate from './pages/JobUpdate';
import JobApplications from './pages/JobApplications';
import VerifyEmail from './pages/VerifyEmail';
import TalentOnboard from './phase2Page/TalentOnboarding/TalentOnboard';
import CompanyOnboard from './phase2Page/CompanyOnboarding/CompanyOnboard';
import CompanySettings from './phase2Page/CompanySettings/CompanySettings';
import TalentSettings from './phase2Page/TalentSettings/TalentSettings';
import AdminLogin from './admin/AdminLogin/AdminLogin';
import AdminWaitlists from './admin/AdminWaitlists/AdminWaitlists';
import Unsubscribe from './pages/Unsubscribe/Unsubscribe';
import OptOut from './pages/optout/OptOut';

function App() {

  return (
    <>
    <Toaster/>
    <Router>
      <Routes>
      {/* <Route path='/onboard' element={<TalentOnboard/>}/>  */}

        <Route path='/waitlist' element={<Waitlist/>}/>
        <Route path='/' element={<Home/>}/> 
        <Route path='/jobs' element={<Jobs/>}/> 
        <Route path='/companies' element={<Companies/>}/> 
        <Route path='/talents' element={<Talents/>}/> 
        <Route path='/jobdetail' element={<JobDetail/>}/>
        <Route path='/companyDetail' element={<CompanyDetail/>}/>

        <Route path='/companySignup' element={<CompanyReg/>}/>
        <Route path='/talentSignup' element={<TalentReg/>}/>

        <Route path='/companyProfileEdit' element={<CompanyProfileEdit/>}/>
        <Route path='/talentProfileEdit' element={<TalentProfileEdit/>}/>

        <Route path='/talentApplications' element={<TalentApplications/>}/>

        <Route path='/talentProfileUpdate' element={<TalentUpdateProfile/>}/>
        <Route path='/companyProfileUpdate' element={<CompanyUpdateProfile/>}/>
        <Route path='/updateJob' element={<JobUpdate/>}/>

        <Route path='/talentMessages' element={<TalentMessages/>}/>
        <Route path='/talentSubscription' element={<TalentSubscription/>}/>

        <Route path='/companySubscription' element={<CompanySubsription/>}/>
        <Route path='/companyJobs' element={<CompanyJobs/>}/>

        <Route path='/terms' element={<TermsConditions/>}/>
        <Route path='/privacyPolicy' element={<PrivacyPolicy/>}/>

        <Route path='/about' element={<About/>}/>
        <Route path='/support' element={<ContactSupport/>}/>

        <Route path='/postJob' element={<PostJob/>}/>
        <Route path='/jobApplications' element={<JobApplications/>}/>
        <Route path='/verifyEmail' element={<VerifyEmail/>}/>

        <Route path='/onboardTalent' element={<TalentOnboard/>}/>
        <Route path='/onboardCompany' element={<CompanyOnboard/>}/>
        <Route path='/dash1' element={<CompanySettings/>}/>
        <Route path='/dash2' element={<TalentSettings/>}/>

        <Route path='/admin' element={<AdminLogin/>}/>
        <Route path='/adminDash' element={<AdminWaitlists/>}/>

        <Route path='/unsubscribe' element={<Unsubscribe/>}/>
        <Route path='/opt' element={<OptOut/>}/>
      </Routes>
    </Router>
    </>
  );
}

export default App;
