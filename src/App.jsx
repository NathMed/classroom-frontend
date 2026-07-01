import { Refine } from "@refinedev/core";
import { DevtoolsPanel, DevtoolsProvider } from "@refinedev/devtools";
import { RefineKbar, RefineKbarProvider } from "@refinedev/kbar";

import routerProvider, {
  DocumentTitleHandler,
  UnsavedChangesNotifier,
} from "@refinedev/react-router";
import { BrowserRouter, Route, Routes, Outlet } from "react-router";
import "./App.css";
import { Toaster } from "./components/refine-ui/notification/toaster";
import { useNotificationProvider } from "./components/refine-ui/notification/use-notification-provider";
import { ThemeProvider } from "./components/refine-ui/theme/theme-provider";
import { dataProvider } from "./providers/data";

import Dashboard from '@/pages/dashboard';
import SubjectList from '@/pages/subject/list'
import {Home, BookOpen} from "lucide-react";
import {Layout} from '@/components/refine-ui/layout/layout.tsx'
import SubjectCreate from "./pages/subject/create";

function App() {
  return (
    <BrowserRouter>
      <RefineKbarProvider>
        <ThemeProvider>
          <DevtoolsProvider>
            <Refine
              dataProvider={dataProvider}
              notificationProvider={useNotificationProvider()}
              routerProvider={routerProvider}
              options={{
                syncWithLocation: true,
                warnWhenUnsavedChanges: true,
                projectId: "JRHYuS-NSEfOY-CRP4k0",
              }}
              resources={[
                {
                  name: 'dashboard', 
                  list: '/', 
                  meta: { label: 'Home', icon: <Home /> }
                },
                {
                  name: 'subjects',
                  list: '/subjects',
                  create: '/subjects/create',
                  meta: { label: 'Subjects', icon: <BookOpen /> }
                }
              ]}
            >
              <Routes>
                  <Route element={
                    <Layout>
                      <Outlet />
                    </Layout>
                  }>

                    <Route path="/" element={<Dashboard />} />

                      <Route path="subjects">
                        <Route index element={<SubjectList />} />
                        <Route path="create" element={<SubjectCreate />} />
                      </Route>

                  </Route>

              </Routes>
              <Toaster />
              <RefineKbar />
              <UnsavedChangesNotifier />
              <DocumentTitleHandler />
            </Refine>
            <DevtoolsPanel />
          </DevtoolsProvider>
        </ThemeProvider>
      </RefineKbarProvider>
    </BrowserRouter>
  );
}

export default App;
