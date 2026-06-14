import modules from "../config/modules.json"

const routes = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      { path: '', component: () => import('pages/IndexPage.vue') },
      { path: 'login', name: "login", component: () => import('pages/auth/LoginPage.vue') },
    ]
  },
   {
    path: modules.portalName ? `/${modules.portalName}`: "/admin",
    name: modules.portalName || "admin",
    component: () => import('layouts/PortalLayout.vue'),
    children: [
      { path: '', component: () => import('pages/portal/IndexPage.vue') },
    ]
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue')
  }
]
//modulos
if(modules.allowRegister){
  routes[0].children.push({ path: 'register', component: () => import('pages/auth/RegisterPage.vue') })
}
if(modules.passworRecover){
  routes[0].children.push({ path: 'recover', component: () => import('pages/auth/RecoverPasswordPage.vue') })
}

export default routes
