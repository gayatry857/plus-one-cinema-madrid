// Two things a ticket can be saved as: a picture (for Photos) and a calendar entry.

// Draws the ticket as a picture and resolves to a PNG file.
export async function ticketImage({ title, when, cinema, address, seats, labels, qr }) {
  const W = 900
  const H = 1400
  const cv = document.createElement('canvas')
  cv.width = W
  cv.height = H
  const g = cv.getContext('2d')
  const img = new Image()
  img.src = qr
  await img.decode()
  try { await document.fonts.load('600 40px Manrope') } catch { /* system font will do */ }
  const font = (weight, size) => `${weight} ${size}px Manrope, system-ui, sans-serif`
  // shrink long text so it never runs off the ticket
  const text = (value, y, weight, size, colour) => {
    let s = size
    g.font = font(weight, s)
    while (g.measureText(value).width > W - 120 && s > 22) g.font = font(weight, --s)
    g.fillStyle = colour
    g.fillText(value, W / 2, y)
  }
  g.fillStyle = '#FFFFFF'
  g.fillRect(0, 0, W, H)
  g.fillStyle = '#6E1A31'
  g.fillRect(0, 0, W, 260)
  g.textAlign = 'center'
  text('PLUS ONE CINEMA', 90, 500, 30, '#F8CD4B')
  text(title, 185, 700, 62, '#FFFFFF')
  text(when, 360, 700, 48, '#2B0A12')
  text(cinema, 425, 500, 36, '#2B0A12')
  text(address, 475, 500, 28, '#6d6366')
  text(labels.seats, 565, 500, 28, '#6d6366')
  text(seats, 645, 700, 72, '#6E1A31')
  g.strokeStyle = '#2B0A12'
  g.setLineDash([14, 14])
  g.beginPath()
  g.moveTo(50, 700)
  g.lineTo(W - 50, 700)
  g.stroke()
  g.drawImage(img, (W - 560) / 2, 750, 560, 560)
  text(labels.door, 1360, 500, 28, '#6d6366')
  const blob = await new Promise((resolve) => cv.toBlob(resolve, 'image/png'))
  return new File([blob], 'plus-one-ticket.png', { type: 'image/png' })
}

// A calendar entry in the phone's local time, with a reminder an hour before.
export function calendarFile({ title, date, time, minutes, place, notes }) {
  const [y, m, d] = date.split('-').map(Number)
  const [h, min] = time.split(':').map(Number)
  const pad = (n) => String(n).padStart(2, '0')
  const stamp = (x) => `${x.getUTCFullYear()}${pad(x.getUTCMonth() + 1)}${pad(x.getUTCDate())}T${pad(x.getUTCHours())}${pad(x.getUTCMinutes())}00`
  const start = new Date(Date.UTC(y, m - 1, d, h, min))
  const end = new Date(start.getTime() + minutes * 60000)
  const safe = (s) => String(s).replace(/\\/g, '\\\\').replace(/\n/g, '\\n').replace(/([,;])/g, '\\$1')
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Plus One Cinema//EN', 'BEGIN:VEVENT',
    `UID:${stamp(start)}-${Math.random().toString(36).slice(2)}@plusonecinema`,
    `DTSTAMP:${stamp(new Date())}Z`,
    `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${safe(title)}`, `LOCATION:${safe(place)}`, `DESCRIPTION:${safe(notes)}`,
    'BEGIN:VALARM', 'TRIGGER:-PT1H', 'ACTION:DISPLAY', `DESCRIPTION:${safe(title)}`, 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR',
  ]
  return new File([lines.join('\r\n')], 'plus-one-ticket.ics', { type: 'text/calendar' })
}

export function download(file) {
  const url = URL.createObjectURL(file)
  const a = document.createElement('a')
  a.href = url
  a.download = file.name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}
