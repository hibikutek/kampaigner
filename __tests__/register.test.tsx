import { describe, it, expect, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import RegisterPage from '@/app/register/page'
import { resetMocks, mockSignUp, mockPush } from './utils/supabase-mock'

describe('RegisterPage', () => {
    beforeEach(() => {
        resetMocks()
    })

    it('renders registration form', () => {
        render(<RegisterPage />)
        expect(screen.getByText('Create an account')).toBeDefined()
        expect(screen.getByLabelText('Username')).toBeDefined()
        expect(screen.getByLabelText('Email address')).toBeDefined()
        expect(screen.getByLabelText('Password')).toBeDefined()
        expect(screen.getByRole('button', { name: /create account/i })).toBeDefined()
    })

    it('handles successful registration', async () => {
        mockSignUp.mockResolvedValueOnce({ error: null, data: { user: { id: 'new-user' } } })

        render(<RegisterPage />)

        fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'cool_gm' } })
        fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'new@example.com' } })
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'securePass123' } })
        fireEvent.click(screen.getByRole('button', { name: /create account/i }))

        await waitFor(() => {
            expect(mockSignUp).toHaveBeenCalledWith({
                email: 'new@example.com',
                password: 'securePass123',
                options: {
                    data: {
                        username: 'cool_gm'
                    }
                }
            })
            // Based on our implementation, it redirects to login with a message
            expect(mockPush).toHaveBeenCalledWith(expect.stringContaining('/login'))
        })
    })

    it('handles registration error', async () => {
        mockSignUp.mockResolvedValueOnce({ error: { message: 'Email already taken' }, data: { user: null } })

        render(<RegisterPage />)

        fireEvent.change(screen.getByLabelText('Username'), { target: { value: 'cool_gm' } })
        fireEvent.change(screen.getByLabelText('Email address'), { target: { value: 'taken@example.com' } })
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: 'password123' } })
        fireEvent.click(screen.getByRole('button', { name: /create account/i }))

        await waitFor(() => {
            expect(screen.getByText('Email already taken')).toBeDefined()
            expect(mockPush).not.toHaveBeenCalled()
        })
    })
})
