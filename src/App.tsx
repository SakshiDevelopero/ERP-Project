import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect } from "react";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { SidebarProvider } from "./contexts/SidebarContext";
import Layout from "./components/layout/Layout"; 
import ScrollToTop from "./components/ScrollToTop";
import "./styles/custom.css";

// Student imports 
import StudentHome from "./student/Home";
import StudentAdmissionRequest from "./student/Admission/RequestApplication";
import StudentUpdateProfile from "./student/Profile/UpdateProfile";
import StudentChangePassword from "./student/Profile/ChangePassword";
import StudentTimetable from "./student/Timetable";
import StudentUploadAssignment from "./student/Assignment/UploadAssignment";
import StudentViewAssignment from "./student/Assignment/ViewAssignment";
import StudentResult from "./student/Result";
import StudentTPO from "./student/TPO";
import StudentOutstandingDetails from "./student/Accounts/OutstandingDetails";
import StudentDownloadReceipt from "./student/Accounts/DownloadReceipt";
import StudentRefundApplication from "./student/Accounts/RefundApplication";
import StudentHostelAdmission from "./student/Hostel/HostelAdmission";
import StudentHostelFeature from "./student/Hostel/HostelFeature";
import StudentGrievance from "./student/Grievance";
import StudentEmaterial from "./student/Ematerial"; 
import StudentCourseJustification from "./student/CourseJustification";
import StudentFeedbackForm from "./student/FeedbackForm";
import IssueBook from "./student/Library/IssueBook";
import AllocatedBooks from "./student/Library/AllocatedBooks";

// Staff imports
import StaffHome from "./staff/Home";
import StaffHolidayCalendar from "./staff/HR/HolidayCalendar";
import StaffProfile from "./staff/Personal/Profile";
import StaffChangePassword from "./staff/Personal/ChangePassword";
import StaffSalaryDetails from "./staff/Personal/SalaryDetails";
import StaffInsuranceDetails from "./staff/Personal/InsuranceDetails";
import StaffTimetable from "./staff/Timetable/StaffTimetable";
import StaffStudentTimetable from "./staff/Timetable/StudentTimetable";
import StaffUploadAssignment from "./staff/Assignment/UploadAssignment";
import StaffViewAssignment from "./staff/Assignment/ViewAssignment";
import StaffResult from "./staff/Result";
import StaffViewCompany from "./staff/TPO/ViewCompany";
import StaffLeaves from "./staff/Leaves";
import StaffProfessionalEndeavors from "./staff/SelfAppraisal/ProfessionalEndeavors";
import StaffDownloadAppraisal from "./staff/SelfAppraisal/DownloadAppraisal";
import StaffGrievance from "./staff/Grievance";
import StaffSWOCGuidelines from "./staff/SWOC/Guidelines";
import StaffSWOCEntry from "./staff/SWOC/Entry";
import StaffVisitingLetter from "./staff/VisitingLetter";
import StaffAdmissionEnquiry from "./staff/AdmissionEnquiry/Enquiry";
import StaffCounselorRemark from "./staff/AdmissionEnquiry/CounselorRemark";
import StaffEmaterial from "./staff/Ematerial";
import StaffFeedback from "./staff/Feedback";
// TPO imports
import TPOHome from "./tpo/Home";
import TPOUpdateProfile from "./tpo/Profile/UpdateProfile";
import TPOChangePassword from "./tpo/Profile/ChangePassword";
import TPOSalaryDetails from "./tpo/Profile/SalaryDetails";
import TPOInsuranceDetails from "./tpo/Profile/InsuranceDetails";
import TPOManageCompanies from "./tpo/Company/ManageCompanies";
import TPOCompanyHistory from "./tpo/Company/CompanyHistory";

import TPOLeaves from "./tpo/Leaves";
import TPOSelfAppraisalProfessionalEndeavors from "./tpo/SelfAppraisalProfessionalEndeavors";
import TPOSelfAppraisalDownloadAppraisal from "./tpo/SelfAppraisalDownloadAppraisal";
import TPOGrievance from "./tpo/Grievance";
import TPOSWOCGuidelines from "./tpo/SWOCGuidelines";
import TPOSWOCEntry from "./tpo/SWOCEntry";
import TPOVisitingLetter from "./tpo/VisitingLetter";
import TPOAdmissionEnquiryEnquiry from "./tpo/AdmissionEnquiryEnquiry";
import TPOAdmissionEnquiryCounselorRemark from "./tpo/AdmissionEnquiryCounselorRemark";
import TPOEmaterial from "./tpo/EmaterialUpload";
import TPOFeedback from "./tpo/Feedback";
import TPOStaffTimetable from "./tpo/timetable/stafftb";
import TPOStudentTimetable from "./tpo/timetable/studenttb";
import TPOUploadAssignment from "./tpo/Student/uploadassignment";
import TPOViewAssignment from "./tpo/Student/viewassignment";
import TPOResult from "./tpo/Student/result";
// Admin imports
import AdminHome from "./admin/Home";
import AdminUpdateProfile from "./admin/UpdateProfile"; 
import AdminChangePassword from "./admin/ChangePassword";

import AddStudentForm from "./admin/AdmissionForm/Addstudent";
import AddStaffForm from "./admin/AdmissionForm/AddStaff";
import AddStudentDetail from "./admin/AdmissionDetail/AddStudent";
import AddStaffDetail from "./admin/AdmissionDetail/AddStaff";
import InstituteComponent from "./admin/Masters/Institute";
import DepartmentComponent from "./admin/Masters/Department";
import BranchesComponent from "./admin/Masters/Branches";
import StudentComponent from "./admin/Masters/Student";
import StaffMasterComponent from "./admin/Masters/Staffmaster";
import SubjectComponent from "./admin/Masters/Subject";
import BloodGroupComponent from "./admin/Masters/Personaldetail/bloodgroup";
import GenderComponent from "./admin/Masters/Personaldetail/gender";
import CityComponent from "./admin/Masters/Personaldetail/city";
import StateComponent from "./admin/Masters/Personaldetail/state";
import TalukaComponent from "./admin/Masters/Personaldetail/taluka";
import MaritalStatusComponent from "./admin/Masters/Personaldetail/maritalstatus";
import ReligionComponent from "./admin/Masters/Personaldetail/religion";
import CategoryComponent from "./admin/Masters/Personaldetail/category";
import NationalityComponent from "./admin/Masters/Personaldetail/nationality";
import MotherTongueComponent from "./admin/Masters/Personaldetail/mothertongue";
import AdminYear from "./admin/Masters/year";
import AdminSemester from "./admin/Masters/semester";
import DistrictComponent from "./admin/Masters/Personaldetail/district";
import CaproundMaster from "./admin/Masters/Admission/capround";
import EmployeeMaster from "./admin/Masters/Admission/employeetype";
import StudentAdmissionType from "./admin/Masters/Admission/studentaddtype";

// HOD imports
import HODHome from "./hod/home";
import HODHolidayCalendar from "./hod/HR Department/HolidayCalender";
import HODCoOrdinatorAllocate from "./hod/HR Department/CoOrdinatorAllocate";
import HODStaffPassReset from "./hod/HR Department/StaffPassReset";
import HODStaffFeedback from "./hod/HR Department/StaffFeedback";
import HODStaffPersonal from "./hod/HR Department/StaffPersonal";
import HODProfile from "./hod/Personal/Profile";
import HODChangePass from "./hod/Personal/changepass";
import HODSalaryDetail from "./hod/Personal/salarydetail";
import HODInsuranceDetail from "./hod/Personal/insurancedetail";
import HODStudentResult from "./hod/Student/result";
import HODUploadAssignment from "./hod/Student/assignment/upload";
import HODViewAssignment from "./hod/Student/assignment/view";
import HODTPO from "./hod/Student/tpo";
import HODStudentPassReset from "./hod/Student/studenrpassreset";
import HODAdmissionStatusDetail from "./hod/Student/admission/admissiondetail";
import HODAdmissionStatusUpdate from "./hod/Student/admission/admissionupdate";
import HODHitAdmissionReport from "./hod/Student Fee/HIT";
import HODOutstandingFee from "./hod/Student Fee/outstandingfee";
import HODAdmissionEnquiry from "./hod/Admisionenquiry";

import HODLectureRequest from "./hod/Visiting lecture/lecturerequest";
import HODHodApproval from "./hod/Visiting lecture/hodapproval";
import HODLeaveDetail from "./hod/Leave/leavedetail";
import HODLeaveForward from "./hod/Leave/leaveforward";
import HODProfessionalEnd from "./hod/SelfAppraisal/professionalend";
import HODDownloadApp from "./hod/SelfAppraisal/downloadapp";
import HODSWOC from "./hod/swoc";
import HODGrievance from "./hod/Grievance";
import HODStudentAdmitted from "./hod/NAAC/studentadmitted";
import HODStudentMarks from "./hod/NAAC/studentmarks";
import HODEmaterial from "./hod/E-material";
import HODPersonalTimetable from "./hod/Timetable/hodTT";
import HODStudentTimetable from "./hod/Timetable/StudentTT";
import HODStaffTimetable from "./hod/Timetable/StaffTT";
import HODStudentFeedback from "./hod/Feedback";
// Coordinator imports
import CoordinatorHome from "./coordinator/home";
import CoordinatorHolidayCalendar from "./coordinator/HR department/calender";
import CoordinatorProfile from "./coordinator/Personal/profile";
import CoordinatorChangePass from "./coordinator/Personal/changepass";
import CoordinatorSalary from "./coordinator/Personal/salary";
import CoordinatorInsurance from "./coordinator/Personal/insurance";
import CoordinatorStaffTimetable from "./coordinator/Timetable/stafftimetable";
import CoordinatorStudentTimetable from "./coordinator/Timetable/studetntimetable";
import CoordinatorUploadAssignment from "./coordinator/student/uploadassignment";
import CoordinatorViewAssignment from "./coordinator/student/viewassignment";
import CoordinatorUploadResult from "./coordinator/uploadresult";
import CoordinatorTPO from "./coordinator/tpo";
import CoordinatorAdmissionApprove from "./coordinator/Admission/admissionapprove";
import CoordinatorAdmissionEnquiry from "./coordinator/Admission/admissionenquiry";
import CoordinatorProfessionalEnd from "./coordinator/selfappriasal/professionalend";
import CoordinatorDownloadApp from "./coordinator/selfappriasal/downloadapp";
import CoordinatorGrievance from "./coordinator/grievance";
import CoordinatorSWOC from "./coordinator/SWOC/SWOCentry";
import CoordinatorVisiting from "./coordinator/visiting";
import CoordinatorEmaterial from "./coordinator/ematerial";
import CoordinatorLeave from "./coordinator/leave";
import CoordinatorSWOCGuidelines from "./coordinator/SWOC/swocguideline";
import CoordinatorFeedback from "./coordinator/feedback";

//principal imports
import PrincipalHome from "./Principal/home";
import PrincipalHolidayCalendar from "./Principal/hr/holiday";
import PrincipalProfile from "./Principal/Personal/updateprofile";
import PrincipalChangePassword from "./Principal/Personal/passchange";
import Principalleaves from "./Principal/leave";
import PrincipalVisitingLetter from "./Principal/visitinglecture";




const queryClient = new QueryClient(); 

interface ProtectedRouteProps {
  allowedRole: string;
  children: React.ReactNode;
}

const ProtectedRoute = ({ allowedRole, children }: ProtectedRouteProps) => {
  const { user, isLoading, isAuthenticated } = useAuth();
  const location = useLocation();

  useEffect(() => {
    if (!isAuthenticated) {
      sessionStorage.setItem('redirectPath', location.pathname);
    }
  }, [isAuthenticated, location]);

  if (isLoading) {
    return <div className="flex items-center justify-center h-screen">Loading...</div>;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  if (user.role !== allowedRole) {
    return <Navigate to={`/${user.role}`} replace />;
  }

  return children;
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <SidebarProvider>
        <TooltipProvider>
          <ScrollToTop />
          <Toaster />
          <Sonner />
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            
            <Route path="/student" element={
              <ProtectedRoute allowedRole="student">
                <Layout role="student" />
              </ProtectedRoute>
            }>
              <Route index element={<StudentHome />} />
              <Route path="admission-request" element={<StudentAdmissionRequest />} />
              <Route path="update-profile" element={<StudentUpdateProfile />} />
              <Route path="change-password" element={<StudentChangePassword />} />
              <Route path="timetable" element={<StudentTimetable />} />
              <Route path="assignment/upload" element={<StudentUploadAssignment />} />
              <Route path="assignment/view" element={<StudentViewAssignment />} />
              <Route path="result" element={<StudentResult />} />
              <Route path="tpo" element={<StudentTPO />} />
              <Route path="accounts/outstanding" element={<StudentOutstandingDetails />} />
              <Route path="accounts/receipt" element={<StudentDownloadReceipt />} />
              <Route path="accounts/refund" element={<StudentRefundApplication />} />
              <Route path="hostel/admission" element={<StudentHostelAdmission />} />
              <Route path="hostel/feature" element={<StudentHostelFeature />} />
              <Route path="grievance" element={<StudentGrievance />} />
              <Route path="ematerial" element={<StudentEmaterial />} />
              <Route path="course-justification" element={<StudentCourseJustification />} />
              <Route path="feedback" element={<StudentFeedbackForm />} />
              <Route path="library/issue" element={<IssueBook />} />
              <Route path="library/allocated" element={<AllocatedBooks />} />
            </Route>
            
            <Route path="/staff" element={
              <ProtectedRoute allowedRole="staff">
                <Layout role="staff" />
              </ProtectedRoute>
            }>
              <Route index element={<StaffHome />} />
              <Route path="hr/holiday-calendar" element={<StaffHolidayCalendar />} />
              <Route path="personal/profile" element={<StaffProfile />} />
              <Route path="personal/change-password" element={<StaffChangePassword />} />
              <Route path="personal/salary" element={<StaffSalaryDetails />} />
              <Route path="personal/insurance" element={<StaffInsuranceDetails />} />
              <Route path="timetable/staff" element={<StaffTimetable />} />
              <Route path="timetable/student" element={<StaffStudentTimetable />} />
              <Route path="assignment/upload" element={<StaffUploadAssignment />} />
              <Route path="assignment/view" element={<StaffViewAssignment />} />
              <Route path="result" element={<StaffResult />} />
              <Route path="tpo/company" element={<StaffViewCompany />} />
              <Route path="leaves" element={<StaffLeaves />} />
              <Route path="appraisal/professional" element={<StaffProfessionalEndeavors />} />
              <Route path="appraisal/download" element={<StaffDownloadAppraisal />} />
              <Route path="grievance" element={<StaffGrievance />} />
              <Route path="swoc/guidelines" element={<StaffSWOCGuidelines />} />
              <Route path="swoc/entry" element={<StaffSWOCEntry />} />
              <Route path="visiting-letter" element={<StaffVisitingLetter />} />
              <Route path="admission/enquiry" element={<StaffAdmissionEnquiry />} />
              <Route path="admission/counselor" element={<StaffCounselorRemark />} />
              <Route path="ematerial" element={<StaffEmaterial />} />
              <Route path="feedback" element={<StaffFeedback />} />
            </Route>
            
            <Route path="/tpo" element={
              <ProtectedRoute allowedRole="tpo">
                <Layout role="tpo" />
              </ProtectedRoute>
            }>
              <Route index element={<TPOHome />} />
              <Route path="profile/update" element={<TPOUpdateProfile />} />
              <Route path="profile/change-password" element={<TPOChangePassword />} />
              <Route path="profile/salary" element={<TPOSalaryDetails />} />
              <Route path="profile/insurance" element={<TPOInsuranceDetails />} />
              <Route path="company/manage" element={<TPOManageCompanies />} />
              <Route path="company/history" element={<TPOCompanyHistory />} />
              <Route path="leaves" element={<TPOLeaves />} />
              <Route path="appraisal/professional" element={<TPOSelfAppraisalProfessionalEndeavors />} />
              <Route path="appraisal/download" element={<TPOSelfAppraisalDownloadAppraisal />} />
              <Route path="grievance" element={<TPOGrievance />} />
              <Route path="swoc/guidelines" element={<TPOSWOCGuidelines />} />
              <Route path="swoc/entry" element={<TPOSWOCEntry />} />
              <Route path="visiting-letter" element={<TPOVisitingLetter />} />
              <Route path="admission/enquiry" element={<TPOAdmissionEnquiryEnquiry />} />
              <Route path="admission/counselor" element={<TPOAdmissionEnquiryCounselorRemark />} />
              <Route path="ematerial" element={<TPOEmaterial />} />
              <Route path="feedback" element={<TPOFeedback />} />
              <Route path="timetable/staff" element={<TPOStaffTimetable />} />
              <Route path="timetable/student" element={<TPOStudentTimetable />} />
              <Route path="assignment/upload" element={<TPOUploadAssignment />} />
              <Route path="assignment/view" element={<TPOViewAssignment />} />
              <Route path="result" element={<TPOResult />} />
            </Route>
            
            <Route path="/admin" element={
              <ProtectedRoute allowedRole="admin">
                <Layout role="admin" />
              </ProtectedRoute>
            }>
              <Route index element={<AdminHome />} />
              <Route path="home" element={<AdminHome />} />
              <Route path="update-profile" element={<AdminUpdateProfile />} />
              <Route path="change-password" element={<AdminChangePassword />} />
              <Route path="admissionform/addstudent" element={<AddStudentForm />} />
              <Route path="admissionform/addstaff" element={<AddStaffForm />} />
              <Route path="admission/addstudent" element={<AddStudentDetail />} />
              <Route path="admission/addstaff" element={<AddStaffDetail />} />
              {/* Masters Routes */}
              <Route path="masters/institute" element={<InstituteComponent />} />
              <Route path="masters/department" element={<DepartmentComponent />} />
              <Route path="masters/branches" element={<BranchesComponent />} />
              <Route path="masters/student" element={<StudentComponent />} />
              <Route path="masters/staff" element={<StaffMasterComponent />} />
              <Route path="masters/subjects" element={<SubjectComponent />} />
              {/* Personal Detail Routes */}
              <Route path="masters/personaldetail/bloodgroup" element={<BloodGroupComponent />} />
              <Route path="masters/personaldetail/gender" element={<GenderComponent />} />
              <Route path="masters/personaldetail/city" element={<CityComponent />} />
              <Route path="masters/personaldetail/state" element={<StateComponent />} />
              <Route path="masters/personaldetail/taluka" element={<TalukaComponent />} />
              <Route path="masters/personaldetail/maritalstatus" element={<MaritalStatusComponent />} />
              <Route path="masters/personaldetail/religion" element={<ReligionComponent />} />
              <Route path="masters/personaldetail/category" element={<CategoryComponent />} />
              <Route path="masters/personaldetail/nationality" element={<NationalityComponent />} />
              <Route path="masters/personaldetail/mothertongue" element={<MotherTongueComponent />} />
              <Route path="masters/year" element={<AdminYear />} />
              <Route path="masters/semester" element={<AdminSemester />} />
              <Route path="masters/personaldetail/district" element={<DistrictComponent />} />
              {/* Admission Master Routes - moved inside admin */}
              <Route path="masters/admission/caproundmaster" element={<CaproundMaster />} />
              <Route path="masters/admission/employeemaster" element={<EmployeeMaster />} />
              <Route path="masters/admission/studentadmissiontype" element={<StudentAdmissionType />} />
            </Route>
            
            <Route path="/hod" element={
              <ProtectedRoute allowedRole="hod">
                <Layout role="hod" />
              </ProtectedRoute>
            }>
              <Route index element={<HODHome />} />
              <Route path="hr/holiday-calendar" element={<HODHolidayCalendar />} />
              <Route path="hr/coordinator-allocation" element={<HODCoOrdinatorAllocate />} />
              <Route path="hr/staff-password-reset" element={<HODStaffPassReset />} />
              <Route path="hr/staff-feedback-summary" element={<HODStaffFeedback />} />
              <Route path="hr/staff-personal-profile" element={<HODStaffPersonal />} />
              <Route path="personal/profile" element={<HODProfile />} />
              <Route path="personal/change-password" element={<HODChangePass />} />
              <Route path="personal/salary" element={<HODSalaryDetail />} />
              <Route path="personal/insurance" element={<HODInsuranceDetail />} />
              <Route path="timetable/personal" element={<HODPersonalTimetable />} />
              <Route path="timetable/student" element={<HODStudentTimetable />} />
              <Route path="timetable/staff" element={<HODStaffTimetable />} />
              <Route path="student/result" element={<HODStudentResult />} />
              <Route path="student/assignment/upload" element={<HODUploadAssignment />} />
              <Route path="student/assignment/view" element={<HODViewAssignment />} />
              <Route path="student/tpo" element={<HODTPO />} />
              <Route path="student/password-reset" element={<HODStudentPassReset />} />
              <Route path="student/admission-status-detail" element={<HODAdmissionStatusDetail />} />
              <Route path="student/admission-status-update" element={<HODAdmissionStatusUpdate />} />
              <Route path="student-fee/hit-admission-report" element={<HODHitAdmissionReport />} />
              <Route path="student-fee/outstanding-fee" element={<HODOutstandingFee />} />
              <Route path="admission/enquiry" element={<HODAdmissionEnquiry />} />
              
              <Route path="visiting-lecture/request" element={<HODLectureRequest />} />
              <Route path="visiting-lecture/approval" element={<HODHodApproval />} />
              <Route path="leave/detail" element={<HODLeaveDetail />} />
              <Route path="leave/forward" element={<HODLeaveForward />} />
              <Route path="appraisal/professional" element={<HODProfessionalEnd />} />
              <Route path="appraisal/download" element={<HODDownloadApp />} />
              <Route path="swoc" element={<HODSWOC />} />
              <Route path="grievance" element={<HODGrievance />} />
              <Route path="naac/student-admitted" element={<HODStudentAdmitted />} />
              <Route path="naac/student-marks" element={<HODStudentMarks />} />
              <Route path="ematerial" element={<HODEmaterial />} />
              <Route path="feedback" element={<HODStudentFeedback />} />
            </Route>

            <Route path="/coordinator" element={
              <ProtectedRoute allowedRole="coordinator">
                <Layout role="coordinator" />
              </ProtectedRoute>
            }>
              <Route index element={<CoordinatorHome />} />
              <Route path="hr/holiday-calendar" element={<CoordinatorHolidayCalendar />} />
              <Route path="personal/profile" element={<CoordinatorProfile />} />
              <Route path="personal/change-password" element={<CoordinatorChangePass />} />
              <Route path="personal/salary" element={<CoordinatorSalary />} />
              <Route path="personal/insurance" element={<CoordinatorInsurance />} />
              <Route path="timetable/staff" element={<CoordinatorStaffTimetable />} />
              <Route path="timetable/student" element={<CoordinatorStudentTimetable />} />
              <Route path="assignment/upload" element={<CoordinatorUploadAssignment />} />
              <Route path="assignment/view" element={<CoordinatorViewAssignment />} />
              <Route path="result/upload" element={<CoordinatorUploadResult />} />
              <Route path="tpo/company" element={<CoordinatorTPO />} />
              <Route path="admission/approve" element={<CoordinatorAdmissionApprove />} />
              <Route path="appraisal/professional" element={<CoordinatorProfessionalEnd />} />
              <Route path="appraisal/download" element={<CoordinatorDownloadApp />} />
              <Route path="grievance" element={<CoordinatorGrievance />} />
              <Route path="swoc" element={<CoordinatorSWOC />} />
              <Route path="visiting-letter" element={<CoordinatorVisiting />} />
              <Route path="admission/enquiry" element={<CoordinatorAdmissionEnquiry />} />
              <Route path="ematerial" element={<CoordinatorEmaterial />} />
              <Route path="leaves" element={<CoordinatorLeave />} />
              <Route path="swoc/guidelines" element={<CoordinatorSWOCGuidelines />} />
              <Route path="feedback" element={<CoordinatorFeedback />} />
            </Route>

            {/* Principal Routes */}
            <Route path="/Principal" element={
              <ProtectedRoute allowedRole="principal">
                <Layout role="principal" />
              </ProtectedRoute>
            }>
              <Route index element={<PrincipalHome />} />
              <Route path="hr/holiday-calendar" element={<PrincipalHolidayCalendar />} />
              <Route path="personal/profile" element={<PrincipalProfile />} />
              <Route path="personal/change-password" element={<PrincipalChangePassword />} />
              <Route path="leaves" element={<Principalleaves />} />
              <Route path="visiting-letter" element={<PrincipalVisitingLetter />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </TooltipProvider>
      </SidebarProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
