export const useAuth = () => {
  const store = useAuthStore()
  const { user, isLoggedIn, ready, loading, error } = storeToRefs(store)

  return {
    user,
    isLoggedIn,
    ready,
    loading,
    error,
    login: store.login,
    register: store.register,
    logout: store.logout,
    resetPassword: store.resetPassword,
  }
}
