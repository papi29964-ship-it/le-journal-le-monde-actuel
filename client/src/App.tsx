import { Toaster } from "./components/ui/sonner";
import { TooltipProvider } from "./components/ui/tooltip";
import NotFound from "./pages/NotFound";
import Home from "./pages/Home";
import News from "./pages/NewsNew";
import SubmitSms from "./pages/SubmitSms";
import Article from "./pages/Article";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Charte from "./pages/Charte";
import Privacy from "./pages/Privacy";
import APropos from "./pages/APropos";
import Abonnement from "./pages/Abonnement";
import Newsletter from "./pages/Newsletter";
import Archives from "./pages/Archives";
import MentionsLegales from "./pages/MentionsLegales";
import FluxRss from "./pages/FluxRss";
import Confidentialite from "./pages/Confidentialite";
import CGV from "./pages/CGV";
import CookiesPage from "./pages/Cookies";
import Redaction from "./pages/Redaction";
import Categories from "@/pages/Categories";
import CategoryArticles from "@/pages/CategoryArticles";
import EditorIndex from "./pages/editor";
import EditorNew from "./pages/editor/new";
import AdminUsers from "./pages/AdminUsers";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

function Router() {
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/actualites"} component={News} />
      <Route path={"/article/:slug"} component={Article} />
      <Route path={"/contact"} component={Contact} />
      <Route path={"/about"} component={About} />
      <Route path={"/a-propos"} component={About} />
      <Route path={"/redaction"} component={Redaction} />
      <Route path={"/charte"} component={Charte} />
      <Route path={"/ethique"} component={Charte} />
      <Route path={"/privacy"} component={Privacy} />
      <Route path={"/confidentialite"} component={Confidentialite} />
      <Route path={"/mentions-legales"} component={MentionsLegales} />
      <Route path={"/abonnement"} component={Abonnement} />
      <Route path={"/newsletter"} component={Newsletter} />
      <Route path={"/archives"} component={Archives} />
      <Route path={"/flux-rss"} component={FluxRss} />
      <Route path={"/cgv"} component={CGV} />
      <Route path={"/cookies"} component={CookiesPage} />
      <Route path={"/categories"} component={Categories} />
      <Route path={"/categories/:slug"} component={CategoryArticles} />
      <Route path={'/editor'} component={EditorIndex} />
      <Route path={'/editor/new'} component={EditorNew} />
      <Route path={'/admin/users'} component={AdminUsers} />
      <Route path="/submit/sms" component={SubmitSms} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
