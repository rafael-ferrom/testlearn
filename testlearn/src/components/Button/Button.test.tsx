import {expect, test} from 'vitest'
import {render, screen} from '@testing-library/react'
import Button from './Button'
import '@testing-library/jest-dom/vitest'

test('Buttons render', () => {
    render(<Button disabled></Button>)

    const button = screen.getByRole('button')
    expect(button).toHaveTextContent('Click me')
})

test('Buttons render', () => {
    render(<Button disabled></Button>)

    const button = screen.getByRole('button')
    expect(button).toBeDisabled()
})