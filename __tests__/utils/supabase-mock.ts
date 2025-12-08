import { vi } from 'vitest'

export const mockPush = vi.fn()
export const mockRefresh = vi.fn()
export const mockSignInWithPassword = vi.fn()
export const mockSignUp = vi.fn()
export const mockSignOut = vi.fn()
export const mockGetUser = vi.fn()

// Mock next/navigation
vi.mock('next/navigation', () => ({
    useRouter: () => ({
        push: mockPush,
        refresh: mockRefresh,
    }),
}))

// Mock Supabase Client
vi.mock('@/lib/supabase/client', () => ({
    createClient: () => ({
        auth: {
            signInWithPassword: mockSignInWithPassword,
            signUp: mockSignUp,
            signOut: mockSignOut,
            getUser: mockGetUser,
        },
    }),
}))

export function resetMocks() {
    vi.clearAllMocks()

    // Default success responses
    mockSignInWithPassword.mockResolvedValue({ error: null, data: { user: { id: '123' } } })
    mockSignUp.mockResolvedValue({ error: null, data: { user: { id: 'new-user' } } })
    mockSignOut.mockResolvedValue({ error: null })
    mockGetUser.mockResolvedValue({ data: { user: null }, error: null })
}
