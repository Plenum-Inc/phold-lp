const form = document.querySelector<HTMLFormElement>('#waitlist')!
const email = form.querySelector<HTMLInputElement>('input[type=email]')!
const subject = form.querySelector<HTMLInputElement>('input[name="_email.subject"]')!
const button = form.querySelector('button')!
const statusLabel = button.querySelector('[role=status]')!
const message = form.querySelector('.waitlist-message')!
const initialLabel = statusLabel.textContent

form.addEventListener('submit', async event => {
  event.preventDefault()
  if (button.disabled) return

  email.disabled = true
  button.disabled = true
  message.textContent = ''
  statusLabel.textContent = 'Signing up...'

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, _email: { subject: subject.value } }),
      keepalive: true,
    })
    if (!response.ok) throw new Error('Waitlist request failed')
    statusLabel.textContent = "You're signed up. Stay tuned!"
  } catch {
    email.disabled = false
    button.disabled = false
    statusLabel.textContent = initialLabel
    message.textContent = 'Signup failed. Please try again.'
  }
})
