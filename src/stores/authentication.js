import { defineStore, acceptHMRUpdate } from 'pinia'

export const useAuthentication = defineStore('authentication', {
  state: () => ({
    user: null
  }),

})

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useAuthentication, import.meta.hot))
}
