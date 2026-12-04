import { cleanup, render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it } from 'vitest'
import App from './App.jsx'

afterEach(cleanup)

describe('shopping website', () => {
  it('displays all eight products with their names and prices', () => {
    render(<App />)

    const shop = screen.getByRole('region', { name: 'Find your new favorite' })

    expect(within(shop).getAllByRole('article')).toHaveLength(8)
    expect(
      within(shop).getByRole('heading', { name: 'Everyday Sneaker' }),
    ).toBeDefined()
    expect(within(shop).getByText('$68.00')).toBeDefined()
  })

  it('filters products by a case-insensitive name search', async () => {
    const user = userEvent.setup()
    render(<App />)

    const shop = screen.getByRole('region', { name: 'Find your new favorite' })
    const searchInput = screen.getByRole('searchbox', {
      name: 'Search products by name',
    })
    document.getElementById('shop').scrollIntoView = () => {}

    await user.type(searchInput, 'wAtCh')

    expect(within(shop).getAllByRole('article')).toHaveLength(1)
    expect(
      within(shop).getByRole('heading', { name: 'Sunday Watch' }),
    ).toBeDefined()
  })

  it('adds a product to the shopping bag', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(
      screen.getByRole('button', {
        name: 'Add Everyday Sneaker to your bag',
      }),
    )

    const cart = screen.getByRole('region', { name: 'Shopping bag' })
    expect(
      within(cart).getByRole('heading', { name: 'Everyday Sneaker' }),
    ).toBeDefined()
    expect(screen.getByLabelText('1 items in bag')).toBeDefined()
  })

  it('removes a product from the shopping bag', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(
      screen.getByRole('button', {
        name: 'Add Everyday Sneaker to your bag',
      }),
    )

    const cart = screen.getByRole('region', { name: 'Shopping bag' })
    await user.click(
      within(cart).getByRole('button', {
        name: 'Remove Everyday Sneaker from your bag',
      }),
    )

    expect(within(cart).getByText('Your bag is taking a little breather.')).toBeDefined()
    expect(screen.getByLabelText('0 items in bag')).toBeDefined()
  })

  it('calculates the subtotal using each product quantity', async () => {
    const user = userEvent.setup()
    render(<App />)

    const sneakerButton = screen.getByRole('button', {
      name: 'Add Everyday Sneaker to your bag',
    })
    await user.click(sneakerButton)
    await user.click(sneakerButton)
    await user.click(
      screen.getByRole('button', { name: 'Add Slow Morning Mug to your bag' }),
    )

    const cart = screen.getByRole('region', { name: 'Shopping bag' })
    expect(within(cart).getByText('$162.00')).toBeDefined()
  })
})
