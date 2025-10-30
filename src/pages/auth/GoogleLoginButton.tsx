import { useEffect } from 'react'
import { useAuth } from '@contexts/AuthContext'

declare global {
  interface Window { google: any }
}

export default function GoogleLoginButton() {
  const { googleLogin } = useAuth()

  useEffect(() => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID
    if (!window.google || !clientId) return
    window.google.accounts.id.initialize({
      client_id: clientId,
      callback: async (resp: any) => {
        await googleLogin(resp.credential)
        window.location.href = '/'
      }
    })
    window.google.accounts.id.renderButton(
      document.getElementById("googleBtn"),
      { theme: "outline", size: "large", shape: "pill", text: "signin_with" }
    )
  }, [])

  return <div id="googleBtn" className="flex justify-center"></div>
}
