// Simple chat-bubble-with-phone icon; uses currentColor, so it follows the button text color.
// Shared by the Contact button and the sticky WhatsApp bar.
function WhatsAppIcon({ className, size = 22 }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width={size} height={size} aria-hidden="true" focusable="false">
      <path
        d="M3.5 20.5l1.3-4.1A8.5 8.5 0 1 1 8 19.4z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        fill="currentColor"
        d="M9 7.5c.3-.3.8-.3 1 .1l.8 1.7c.1.3 0 .6-.2.8l-.5.5c.5 1.1 1.4 2 2.5 2.5l.5-.5c.2-.2.5-.3.8-.2l1.7.8c.4.2.4.7.1 1l-.7.7c-.6.6-1.5.7-2.3.3a9 9 0 0 1-4.6-4.6c-.4-.8-.3-1.7.3-2.3z"
      />
    </svg>
  )
}

export default WhatsAppIcon
