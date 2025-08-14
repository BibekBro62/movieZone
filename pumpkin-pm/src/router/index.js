import { createRouter, createWebHistory } from 'vue-router'

const Dashboard = () => import('../pages/Dashboard.vue')
const ProjectList = () => import('../pages/ProjectList.vue')
const ProjectDetails = () => import('../pages/ProjectDetails.vue')
const TaskBoard = () => import('../pages/TaskBoard.vue')
const TeamManagement = () => import('../pages/TeamManagement.vue')
const Settings = () => import('../pages/Settings.vue')

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', name: 'dashboard', component: Dashboard, meta: { title: 'Dashboard' } },
    { path: '/projects', name: 'projects', component: ProjectList, meta: { title: 'Projects' } },
    { path: '/projects/:id', name: 'project-details', component: ProjectDetails, meta: { title: 'Project Details' } },
    { path: '/tasks', name: 'tasks', component: TaskBoard, meta: { title: 'Tasks' } },
    { path: '/team', name: 'team', component: TeamManagement, meta: { title: 'Team' } },
    { path: '/settings', name: 'settings', component: Settings, meta: { title: 'Settings' } },
  ],
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta?.title ? `Pumpkin PM · ${to.meta.title}` : 'Pumpkin PM'
})

export default router