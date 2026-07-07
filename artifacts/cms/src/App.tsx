import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider, useAuth } from "@/lib/auth-context";
import Layout from "@/components/layout/Layout";
import Login from "@/pages/Login";
import Dashboard from "@/pages/Dashboard";
import Destinations from "@/pages/modules/Destinations";
import Countries from "@/pages/modules/Countries";
import Cities from "@/pages/modules/Cities";
import Resources from "@/pages/modules/Resources";
import Experiences from "@/pages/modules/Experiences";
import Accommodations from "@/pages/modules/Accommodations";
import UmrahHotels from "@/pages/modules/UmrahHotels";
import FaithJourney from "@/pages/modules/FaithJourney";
import Tours from "@/pages/modules/Tours";
import Packages from "@/pages/modules/Packages";

const queryClient = new QueryClient();

function AppRoutes() {
  const { authenticated } = useAuth();

  if (!authenticated) return <Login />;

  return (
    <Layout>
      <Switch>
        <Route path="/" component={Dashboard} />
        <Route path="/destinations" component={Destinations} />
        <Route path="/countries" component={Countries} />
        <Route path="/cities" component={Cities} />
        <Route path="/resources" component={Resources} />
        <Route path="/experiences" component={Experiences} />
        <Route path="/accommodations" component={Accommodations} />
        <Route path="/umrah-hotels" component={UmrahHotels} />
        <Route path="/faith-journey" component={FaithJourney} />
        <Route path="/tours" component={Tours} />
        <Route path="/packages" component={Packages} />
        <Route>
          <Redirect to="/" />
        </Route>
      </Switch>
    </Layout>
  );
}

export default function App() {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, "");
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <WouterRouter base={basePath}>
          <AppRoutes />
        </WouterRouter>
      </AuthProvider>
    </QueryClientProvider>
  );
}
