import { expect, test } from 'vitest'
import { render, screen } from '@testing-library/react'

import Nav from '../app/ui/navigation/nav'
 
test('Nav', () => {
  render(<Nav />)
  expect(screen.getByText('Logout')).toBeDefined()
})