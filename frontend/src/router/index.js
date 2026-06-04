import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    children: [
      { path: '', name: 'Dashboard', component: () => import('@/views/Dashboard.vue'), meta: { title: 'Dashboard' } },
      { path: 'patients', name: 'Patients', component: () => import('@/views/patients/PatientList.vue'), meta: { title: 'Patients' } },
      { path: 'patients/:id', name: 'PatientDetail', component: () => import('@/views/patients/PatientDetail.vue'), meta: { title: 'Patient Detail' } },
      { path: 'doctors', name: 'Doctors', component: () => import('@/views/doctors/DoctorList.vue'), meta: { title: 'Doctors' } },
      { path: 'departments', name: 'Departments', component: () => import('@/views/departments/DepartmentList.vue'), meta: { title: 'Departments' } },
      { path: 'departments/:id', name: 'DepartmentDetail', component: () => import('@/views/departments/DepartmentDetail.vue'), meta: { title: 'Department Detail' } },
      { path: 'consultation', name: 'Consultation', component: () => import('@/views/consultation/ConsultationDoctors.vue'), meta: { title: 'Consultation' } },
      { path: 'consultation/:doctorId', name: 'DoctorAppointments', component: () => import('@/views/consultation/DoctorAppointments.vue'), meta: { title: 'Doctor Appointments' } },
      { path: 'consultation/:doctorId/:appointmentId', name: 'ConsultationRoom', component: () => import('@/views/consultation/ConsultationRoom.vue'), meta: { title: 'Consultation Room' } },
      { path: 'appointments', name: 'Appointments', component: () => import('@/views/appointments/AppointmentList.vue'), meta: { title: 'Appointments' } },
      { path: 'encounters', name: 'Encounters', component: () => import('@/views/encounters/EncounterList.vue'), meta: { title: 'Encounters' } },
      { path: 'medicines', name: 'Medicines', component: () => import('@/views/medicines/MedicineList.vue'), meta: { title: 'Medicines' } },
      { path: 'billing', name: 'Billing', component: () => import('@/views/billing/BillingList.vue'), meta: { title: 'Billing' } },
      { path: 'billing/:id', name: 'BillingDetail', component: () => import('@/views/billing/BillingDetail.vue'), meta: { title: 'Bill Detail' } },
      { path: 'prescriptions', name: 'Prescriptions', component: () => import('@/views/prescriptions/PrescriptionList.vue'), meta: { title: 'Prescriptions' } },
      { path: 'lab-tests', name: 'LabTests', component: () => import('@/views/labtests/LabTestList.vue'), meta: { title: 'Lab Tests' } },
    ],
  },
]

const router = createRouter({ history: createWebHistory(), routes })

router.afterEach((to) => {
  document.title = `${to.meta.title || 'HMS'} | Hospital Management`
})

export default router
