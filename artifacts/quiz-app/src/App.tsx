import { useEffect, useRef } from "react";
import { ClerkProvider, SignIn, SignUp, useClerk } from "@clerk/react";
import { publishableKeyFromHost } from "@clerk/react/internal";
import { shadcn } from "@clerk/themes";
import { Switch, Route, useLocation, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider, useQueryClient } from "@tanstack/react-query";
import { AuthProvider } from "@/hooks/useAuth";
import IndexPage from "@/pages/IndexPage";
import AuthPage from "@/pages/AuthPage";
import AdminPage from "@/pages/AdminPage";
import RequestAccessPage from "@/pages/RequestAccessPage";
import FormulasPage from "@/pages/FormulasPage";
import FormulasSubjectPage from "@/pages/FormulasSubjectPage";
import TricksPage from "@/pages/TricksPage";
import TricksTopicPage from "@/pages/TricksTopicPage";
import FastPage from "@/pages/FastPage";
import FastCategoryPage from "@/pages/FastCategoryPage";
import NEDPage from "@/pages/NEDPage";
import NEDQuizPage from "@/pages/NEDQuizPage";

const queryClient = new QueryClient();

const clerkPubKey = publishableKeyFromHost(
  window.location.hostname,
  import.meta.env.VITE_CLERK_PUBLISHABLE_KEY,
);

const clerkProxyUrl = import.meta.env.VITE_CLERK_PROXY_URL;
const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");

function stripBase(path: string): string {
  return basePath && path.startsWith(basePath)
    ? path.slice(basePath.length) || "/"
    : path;
}

if (!clerkPubKey) {
  throw new Error("Missing VITE_CLERK_PUBLISHABLE_KEY");
}

const clerkAppearance = {
  theme: shadcn,
  cssLayerName: "clerk",
  options: {
    logoPlacement: "inside" as const,
    logoLinkUrl: basePath || "/",
    logoImageUrl: `${window.location.origin}${basePath}/scoreforge-logo.jpg`,
  },
  variables: {
    colorPrimary: "#D4AF37",
    colorForeground: "#EAE6DC",
    colorMutedForeground: "#7A7464",
    colorDanger: "oklch(0.65 0.22 25)",
    colorBackground: "#0D1120",
    colorInput: "#161C2E",
    colorInputForeground: "#EAE6DC",
    colorNeutral: "#2A2E3E",
    fontFamily: "Inter, sans-serif",
    borderRadius: "0.625rem",
  },
  elements: {
    rootBox: "w-full flex justify-center",
    cardBox: "rounded-2xl w-[440px] max-w-full overflow-hidden shadow-2xl border border-[#D4AF37]/15",
    card: "!shadow-none !border-0 !rounded-none",
    footer: "!shadow-none !border-0 !rounded-none",
    logoBox: "mb-2",
    logoImage: "h-12 w-12 rounded-xl object-cover",
    socialButtonsBlockButton: "border border-[#2A2E3E] bg-[#161C2E]",
    formButtonPrimary: "!bg-[#D4AF37] !text-[#0B0F19] font-bold hover:!opacity-90",
    formFieldInput: "border-[#2A2E3E] bg-[#161C2E]",
    footerAction: "bg-[#0D1120]",
    dividerLine: "bg-[#2A2E3E]",
    alert: "bg-red-950/40",
    otpCodeFieldInput: "border-[#2A2E3E]",
    formFieldRow: "gap-2",
    main: "gap-4",
  },
};

function SignInPage() {
  return (
    <div className="sf-star-bg flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <div className="text-center">
        <div className="sf-gold-gradient text-2xl font-black tracking-widest">SCORE FORGE</div>
        <div className="text-[9px] text-[#D4AF37]/40 tracking-[0.22em] uppercase mt-1">Aptitude Forged Through Insight.</div>
      </div>
      <SignIn routing="path" path={`${basePath}/sign-in`} signUpUrl={`${basePath}/sign-up`} />
    </div>
  );
}

function SignUpPage() {
  return (
    <div className="sf-star-bg flex min-h-screen flex-col items-center justify-center gap-6 px-4">
      <div className="text-center">
        <div className="sf-gold-gradient text-2xl font-black tracking-widest">SCORE FORGE</div>
        <div className="text-[9px] text-[#D4AF37]/40 tracking-[0.22em] uppercase mt-1">Aptitude Forged Through Insight.</div>
      </div>
      <SignUp routing="path" path={`${basePath}/sign-up`} signInUrl={`${basePath}/sign-in`} />
    </div>
  );
}

function ClerkQueryClientCacheInvalidator() {
  const { addListener } = useClerk();
  const qc = useQueryClient();
  const prevRef = useRef<string | null | undefined>(undefined);
  useEffect(() => {
    return addListener(({ user }) => {
      const id = user?.id ?? null;
      if (prevRef.current !== undefined && prevRef.current !== id) qc.clear();
      prevRef.current = id;
    });
  }, [addListener, qc]);
  return null;
}

function AppRouter() {
  const [, setLocation] = useLocation();
  return (
    <ClerkProvider
      publishableKey={clerkPubKey}
      proxyUrl={clerkProxyUrl}
      appearance={clerkAppearance}
      signInUrl={`${basePath}/sign-in`}
      signUpUrl={`${basePath}/sign-up`}
      routerPush={(to) => setLocation(stripBase(to))}
      routerReplace={(to) => setLocation(stripBase(to), { replace: true })}
    >
      <QueryClientProvider client={queryClient}>
        <ClerkQueryClientCacheInvalidator />
        <AuthProvider>
          <Switch>
            <Route path="/" component={IndexPage} />
            <Route path="/sign-in/*?" component={SignInPage} />
            <Route path="/sign-up/*?" component={SignUpPage} />
            <Route path="/auth" component={AuthPage} />
            <Route path="/admin" component={AdminPage} />
            <Route path="/request-access" component={RequestAccessPage} />
            <Route path="/formulas" component={FormulasPage} />
            <Route path="/formulas/:subject" component={FormulasSubjectPage} />
            <Route path="/tricks" component={TricksPage} />
            <Route path="/tricks/:topic" component={TricksTopicPage} />
            <Route path="/fast" component={FastPage} />
            <Route path="/fast/:category" component={FastCategoryPage} />
            <Route path="/ned" component={NEDPage} />
            <Route path="/ned/:subject" component={NEDQuizPage} />
            <Route>
              <div className="min-h-screen grid place-items-center">
                <div className="text-center">
                  <h1 className="text-4xl font-bold">404</h1>
                  <p className="mt-2 text-muted-foreground">Page not found</p>
                  <a href="/" className="mt-4 inline-block text-primary hover:underline">Go home</a>
                </div>
              </div>
            </Route>
          </Switch>
        </AuthProvider>
      </QueryClientProvider>
    </ClerkProvider>
  );
}

export default function App() {
  return (
    <WouterRouter base={basePath}>
      <AppRouter />
    </WouterRouter>
  );
}
