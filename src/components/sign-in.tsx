import { signIn } from "@/lib/auth"
 
function SignInOkta() {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("okta", { redirect: false })
      }}
    >
      <button type="submit">Signin with Okta</button>
    </form>
  )
}

function SignInGoogle() {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("google")
      }}
    >
      <button type="submit">Signin with Google</button>
    </form>
  )
} 

function SignInGitHub() {
  return (
    <form
      action={async () => {
        "use server"
        await signIn("github", { redirect: false })
      }}
    >
      <button type="submit">Signin with GitHub</button>
    </form>
  )
} 

export { SignInOkta, SignInGoogle, SignInGitHub }