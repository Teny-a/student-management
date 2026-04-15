import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import MainLayout from "./layouts/MainLayout";
import StageManagementLayout from "./layouts/StageManagementLayout";
import AssignmentManagementLayout from "./layouts/AssignmentManagementLayout";
import CcarTermsLayout from "./layouts/CcarTermsLayout";
import ClassManagement from "./pages/ccar/ClassManagement";
import RegistrationManagement from "./pages/ccar/RegistrationManagement";
import TermAssignment from "./pages/ccar/TermAssignment";
import GradeManagement from "./pages/ccar/GradeManagement";
import CcarTheoryGrades from "./pages/ccar/CcarTheoryGrades";
import CcarPracticalGrades from "./pages/ccar/CcarPracticalGrades";
import Portal from "./pages/Portal";
import StudentLayout from "./layouts/StudentLayout";
import StudentCCAR from "./pages/student/StudentCCAR";
import TotalTable from "./pages/TotalTable";

import BatchConfiguration from "./pages/internship/BatchConfiguration";
import StudentApplication from "./pages/internship/StudentApplication";
import AssignmentManagement from "./pages/internship/AssignmentManagement";
import CompanyManagement from "./pages/internship/CompanyManagement";
import JobManagement from "./pages/internship/JobManagement";
import StudentInternship from "./pages/student/StudentInternship";

import TheoryBatches from "./pages/theory/TheoryBatches";
import ExemptionManagement from "./pages/theory/ExemptionManagement";
import TheoryGrades from "./pages/theory/TheoryGrades";
import GraduationProject from "./pages/theory/GraduationProject";
import StudentPractical from "./pages/student/StudentPractical";

import PracticalBatches from "./pages/practical/PracticalBatches";
import PracticalGrouping from "./pages/practical/PracticalGrouping";
import PracticalGroupingDetail from "./pages/practical/PracticalGroupingDetail";
import PracticalGrades from "./pages/practical/PracticalGrades";
import PracticalBatchDetail from "./pages/practical/PracticalBatchDetail";
import StudentTheory from "./pages/student/StudentTheory";
import ReimbursementUpload from "./pages/reimbursement/ReimbursementUpload";
import ReimbursementForm from "./pages/reimbursement/ReimbursementForm";
import StudentInternshipProcess from "./pages/student/StudentInternshipProcess";
import TeacherLayout from "./layouts/TeacherLayout";
import InternshipTeacherDashboard from "./pages/internship/InternshipTeacherDashboard";

const PlaceholderPage = ({ title }: { title: string }) => (
  <div className="p-8">
    <h1 className="text-2xl font-bold mb-4">{title}</h1>
    <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 h-96 flex items-center justify-center text-gray-400">
      功能开发中...
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Portal Page (Landing) */}
        <Route path="/" element={<Portal />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<MainLayout />}>
          <Route index element={<Navigate to="/admin/total-table" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          
          {/* CCAR Routes */}
          <Route path="ccar">
            <Route path="classes" element={<ClassManagement />} />
            <Route path="registration" element={<RegistrationManagement />} />
            <Route path="grades" element={<GradeManagement />} />
            <Route path="theory-grades" element={<CcarTheoryGrades />} />
            <Route path="practical-grades" element={<CcarPracticalGrades />} />
          </Route>

          {/* Internship Routes */}
          <Route path="internship">
            <Route path="companies" element={<CompanyManagement />} />
            <Route path="jobs" element={<JobManagement />} />
            <Route path="batches" element={<BatchConfiguration />} />
            <Route path="applications" element={<StudentApplication />} />
          </Route>

          {/* Practical Routes */}
          <Route path="practical">
            <Route path="batches" element={<PracticalBatches />} />
            <Route path="batches/:id" element={<PracticalBatchDetail />} />
            <Route path="groups" element={<PracticalGrouping />} />
            <Route path="groups/:id" element={<PracticalGroupingDetail />} />
            <Route path="grades" element={<PracticalGrades />} />
          </Route>

          {/* Theory Routes */}
          <Route path="theory">
            <Route path="grades" element={<TheoryGrades />} />
            <Route path="exemptions" element={<ExemptionManagement />} />
            <Route path="graduation-project" element={<GraduationProject />} />
          </Route>

          {/* Reimbursement Route */}
          <Route path="reimbursement">
            <Route path="upload" element={<ReimbursementUpload />} />
            <Route path="form" element={<ReimbursementForm />} />
          </Route>

          {/* Total Table Route */}
          <Route path="total-table" element={<TotalTable />} />
        </Route>

        {/* CCAR Terms Management Route */}
        <Route path="/admin/ccar/terms" element={<CcarTermsLayout />}>
          <Route index element={<TermAssignment />} />
          <Route path="*" element={<TermAssignment />} />
        </Route>



        {/* Assignment Management Route */}
        <Route path="/admin/internship/assignments" element={<AssignmentManagementLayout />}>
          <Route index element={<AssignmentManagement />} />
        </Route>

        {/* Teacher Routes */}
        <Route path="/teacher" element={<TeacherLayout />}>
           <Route index element={<Navigate to="/teacher/dashboard" replace />} />
           <Route path="dashboard" element={<InternshipTeacherDashboard />} />
        </Route>

        {/* Student Routes */}
        <Route path="/student" element={<StudentLayout />}>
          <Route index element={<Navigate to="/student/ccar" replace />} />
          <Route path="ccar" element={<StudentCCAR />} />
          <Route path="internship" element={<StudentInternship />} />
          <Route path="internship-process" element={<StudentInternshipProcess />} />
          <Route path="practical" element={<StudentPractical />} />
          <Route path="theory" element={<StudentTheory />} />
        </Route>
      </Routes>
    </Router>
  );
}
