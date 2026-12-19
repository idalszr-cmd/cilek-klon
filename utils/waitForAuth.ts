export const waitForAuth = (): Promise<void> => {
  const auth = useAuthStore()
  if (auth.ready) return Promise.resolve()

  return new Promise((resolve) => {
    const stop = watch(
      () => auth.ready,
      (ready) => {
        if (ready) {
          stop()
          resolve()
        }
      },
    )
  })
}
