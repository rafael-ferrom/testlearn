import {expect, test} from 'vitest'
import {render, screen} from '@testing-library/react'
import Button from './Button'
import '@testing-library/jest-dom/vitest'

test('Buttons render', () => {
    render(<Button></Button>)

    const button = screen.getByRole('button')
    expect(button).toHaveTextContent('Click me')
})