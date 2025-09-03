import { SignInGitHub, SignInGoogle } from "@/components/sign-in"
import { SignOut } from "@/components/sign-out"
import Socket from "@/components/socket"
import { auth } from "@/lib/auth"

export default async function Page() {
  const session = await auth()
  console.log('Session', session)
  return (session && session.user && session.user.id ? <><p>Welcome {session?.user.name}!</p><Socket /><SignOut /></> : <><SignInGoogle /><SignInGitHub /><Socket /></>)
}