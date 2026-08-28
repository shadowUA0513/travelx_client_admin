import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type AuthState = {
  isAuthenticated: boolean
  profileName: string
  login: (profileName?: string) => void
  logout: () => void
}

const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      profileName: 'Admin',
      login: (profileName = 'Admin') =>
        set({
          isAuthenticated: true,
          profileName,
        }),
      logout: () =>
        set({
          isAuthenticated: false,
          profileName: 'Admin',
        }),
    }),
    {
      name: 'travelx-admin-auth',
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        profileName: state.profileName,
      }),
    },
  ),
)

export default useAuthStore
