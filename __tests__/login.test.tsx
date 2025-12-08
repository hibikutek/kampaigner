import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import LoginPage from '@/app/login/page'
import { resetMocks, mockSignInWithPassword, mockPush } from './utils/supabase-mock'

describe('LoginPage', () => {
    beforeEach(() => {
        resetMocks()
    })

    it('renders login form', () => {
        render(<LoginPage />)
        expect(screen.getByText('Welcome back')).toBeDefined()
        expect(screen.getByLabelText('Email address')).toBeDefined()
        expect(screen.getByLabelText('Password')).toBeDefined()
        expect(screen.getByRole('button', { name: /sign in/i })).toBeDefined()
    })

    it('handles successful login', async () => {
        mockSignInWithPassword.mockResolvedValueOnce({ error: null, data: { user: { id: '123' } } })

        render(<LoginPage />)

        fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'test@example.com' } })
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } })
        fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

        await waitFor(() => {
            expect(mockSignInWithPassword).toHaveBeenCalledWith({
                email: 'test@example.com',
                password: 'password123'
            })
            expect(mockPush).toHaveBeenCalledWith('/dashboard')
        })
    })

    it('handles login error', async () => {
        mockSignInWithPassword.mockResolvedValueOnce({ error: { message: 'Invalid credentials' }, data: { user: null } })

        render(<LoginPage />)

        fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'wrong@example.com' } })
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'wrongpass' } })
        fireEvent.click(screen.getByRole('button', { name: /sign in/i }))

        await waitFor(() => {
            expect(screen.getByText('Invalid credentials')).toBeDefined()
            expect(mockPush).not.toHaveBeenCalled()
        })
    })
})
